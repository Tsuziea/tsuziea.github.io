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
      const value = number(output.dataset.statResult);
      output.textContent = `${format(value / 100)}×`;
    });

    const strength = number('strength');
    const critDamage = number('crit-damage');
    const critChance = Math.max(number('crit-chance'), 0) / 100;
    const critDamageMultiplier = critDamage / 100;
    const damage = critChance < 1
      ? (1 + strength / 100) * (1 + critChance * critDamageMultiplier)
      : (1 + strength / 100)
        * (1 + critDamageMultiplier)
        * Math.min(1.5, 1 + 0.5 * (critChance - 1));

    result.textContent = `${format(damage)}×`;
  };

  fields.forEach((field) => field.addEventListener('input', calculate));
  calculate();
})();
