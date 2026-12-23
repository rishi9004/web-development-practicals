const result = document.querySelector('#result');
document.querySelectorAll('[data-op]').forEach(button => {
  button.addEventListener('click', () => {
    const a = document.querySelector('#first').valueAsNumber;
    const b = document.querySelector('#second').valueAsNumber;
    if (!Number.isFinite(a) || !Number.isFinite(b)) { result.textContent = 'Enter two valid numbers.'; return; }
    if (button.dataset.op === '/' && b === 0) { result.textContent = 'Cannot divide by zero.'; return; }
    let answer;
    switch (button.dataset.op) {
      case '+': answer = a + b; break;
      case '-': answer = a - b; break;
      case '*': answer = a * b; break;
      case '/': answer = a / b; break;
    }
    result.textContent = Number.isFinite(answer) ? String(answer) : 'Result is out of range.';
  });
});
