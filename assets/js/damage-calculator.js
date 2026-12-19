(() => {
  const calculator = document.querySelector('[data-damage-calculator]');
  if (!calculator) return;

  const fields = calculator.querySelectorAll('input[data-stat]');
  const result = calculator.querySelector('[data-damage-result]');
  const statResults = calculator.querySelectorAll('[data-stat-result]');
  const gainResults = calculator.querySelectorAll('[data-gain-result]');
  const cone = calculator.querySelector('[data-damage-cone]');

  const number = (name) => {
    const input = calculator.querySelector(`[data-stat="${name}"]`);
    const value = Number.parseFloat(input.value);
    return Number.isFinite(value) ? value : 0;
  };

  const format = (value) => Number(value).toFixed(2);

  const drawCone = (strength, critDamage, critChance) => {
    if (!cone || !window.Plotly || critChance < 100) return;

    const sm = 1 + strength / 100;
    const dm = 1 + critDamage / 100;
    const cm = Math.min(1.5, 1 + 0.5 * ((critChance - 100) / 100));

    // O, A, B and C are the tetrahedron vertices. Its volume is
    // sm * dm * cm / 6, so six times the volume equals Damage.
    const trace = {
      type: 'mesh3d',
      x: [0, sm, 0, 0],
      y: [0, 0, dm, 0],
      z: [0, 0, 0, cm],
      i: [0, 0, 0, 1],
      j: [1, 2, 3, 2],
      k: [2, 3, 1, 3],
      opacity: 0.72,
      color: '#d97706',
      flatshading: true,
      hovertemplate: 'STR Multi: %{x:.2f}×<br>CD Multi: %{y:.2f}×<br>CC Multi: %{z:.2f}×<extra></extra>'
    };

    Plotly.react(cone, [trace], {
      margin: { l: 0, r: 0, t: 20, b: 0 },
      title: { text: `Damage cone · ${format(sm * dm * cm)}×`, font: { size: 16 } },
      scene: {
        xaxis: { title: 'STR Multi' },
        yaxis: { title: 'CD Multi' },
        zaxis: { title: 'CC Multi' },
        aspectmode: 'data'
      },
      showlegend: false
    }, { responsive: true, displaylogo: false });
  };

  const calculate = () => {
    statResults.forEach((output) => {
      const stat = output.dataset.statResult;
      const value = number(stat);
      let multiplier;

      if (stat === 'crit-chance') {
        const critChance = Math.max(value, 0) / 100;
        if (critChance < 1) {
          output.textContent = 'N/A';
          return;
        }
        multiplier = Math.min(1.5, 1 + 0.5 * (critChance - 1));
      } else {
        multiplier = 1 + value / 100;
      }

      output.textContent = `${format(multiplier)}×`;
    });

    const strength = number('strength');
    const critDamage = number('crit-damage');
    const critChance = Math.max(number('crit-chance'), 0) / 100;
    const critDamageMultiplier = 1 + critDamage / 100;
    let critMultiplier;

    if (critChance < 1) {
      // Below 100% crit chance, weight critical and non-critical damage.
      critMultiplier = critChance * critDamageMultiplier + (1 - critChance);
    } else {
      // Above 100%, all hits are critical. Crit chance overflow adds up to
      // 1.5x, reaching the cap at 200% crit chance.
      const overflowMultiplier = Math.min(1.5, 1 + 0.5 * (critChance - 1));
      critMultiplier = critDamageMultiplier * overflowMultiplier;
    }

    const damage = (1 + strength / 100) * critMultiplier;

    result.textContent = `${format(damage)}×`;

    gainResults.forEach((output) => {
      output.textContent = 'N/A';
    });

    const strengthMultiplier = 1 + strength / 100;
    const critDamageMultiplier = 1 + critDamage / 100;
    let strengthGain;
    let critDamageGain;
    let critChanceGain;

    if (critChance < 1) {
      strengthGain = critMultiplier / 100;
      critDamageGain = strengthMultiplier * critChance / 100;
      critChanceGain = strengthMultiplier * (critDamageMultiplier - 1) * 0.002;
    } else {
      const overflowMultiplier = Math.min(1.5, 1 + 0.5 * (critChance - 1));
      strengthGain = critDamageMultiplier * overflowMultiplier / 100;
      critDamageGain = strengthMultiplier * overflowMultiplier / 100;
      critChanceGain = strengthMultiplier * critDamageMultiplier * 0.001;
    }

    calculator.querySelector('[data-gain-result="strength"]').textContent = `${format(strengthGain)}×`;
    calculator.querySelector('[data-gain-result="crit-damage"]').textContent = `${format(critDamageGain)}×`;
    calculator.querySelector('[data-gain-result="crit-chance"]').textContent = `${format(critChanceGain)}×`;

    drawCone(strength, critDamage, number('crit-chance'));
  };

  fields.forEach((field) => field.addEventListener('input', calculate));
  calculate();
})();
