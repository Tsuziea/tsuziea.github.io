(() => {
  const calculator = document.querySelector('[data-damage-calculator]');
  if (!calculator) return;

  const fields = calculator.querySelectorAll('input[data-stat]');
  const result = calculator.querySelector('[data-damage-result]');
  const statResults = calculator.querySelectorAll('[data-stat-result]');

  const number = (name) => {
    const input = calculator.querySelector(`[data-stat="${name}"]`);
    const value = Number.parseFloat(input.value);
    return Number.isFinite(value) ? value : 0;
  };

  const format = (value) => Number(value).toFixed(2);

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
  };

  fields.forEach((field) => field.addEventListener('input', calculate));
  calculate();
})();
