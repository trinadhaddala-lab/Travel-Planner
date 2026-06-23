document.addEventListener('DOMContentLoaded', () => {
  const calcBtn = document.getElementById('calc-btn');
  const resultDiv = document.getElementById('calc-result');
  const totalBudgetSpan = document.getElementById('total-budget');

  if (calcBtn) {
    calcBtn.addEventListener('click', () => {
      const region = document.getElementById('region').value;
      const days = parseInt(document.getElementById('days').value) || 1;
      const style = document.getElementById('style').value;

      let baseCostPerDay = 50;

      // Region multiplier
      if (region === 'europe') baseCostPerDay += 50;
      if (region === 'americas') baseCostPerDay += 30;

      // Style multiplier
      if (style === 'standard') baseCostPerDay *= 1.5;
      if (style === 'luxury') baseCostPerDay *= 3;

      const total = baseCostPerDay * days;
      
      totalBudgetSpan.innerText = total.toLocaleString();
      resultDiv.style.display = 'block';
    });
  }
});
