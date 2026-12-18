const calculatorForm = document.getElementById('calculatorForm');
const resultBox = document.getElementById('result');

calculatorForm.addEventListener('submit', function (event) {
  event.preventDefault();

  const firstValue = document.getElementById('firstNumber').value;
  const secondValue = document.getElementById('secondNumber').value;
  const operator = document.getElementById('operator').value;

  if (firstValue.trim() === '' || secondValue.trim() === '') {
    showResult('لطفاً هر دو عدد را وارد کنید.', true);
    return;
  }

  const firstNumber = Number(firstValue);
  const secondNumber = Number(secondValue);
  let answer;

  switch (operator) {
    case '+':
      answer = firstNumber + secondNumber;
      break;
    case '-':
      answer = firstNumber - secondNumber;
      break;
    case '*':
      answer = firstNumber * secondNumber;
      break;
    case '/':
      if (secondNumber === 0) {
        showResult('تقسیم بر صفر امکان‌پذیر نیست.', true);
        return;
      }
      answer = firstNumber / secondNumber;
      break;
    default:
      showResult('عملگر انتخاب‌شده معتبر نیست.', true);
      return;
  }

  showResult(`نتیجه: ${answer}`);
});

function showResult(message, isError = false) {
  resultBox.textContent = message;
  resultBox.classList.toggle('error', isError);
}

calculatorForm.addEventListener('reset', function () {
  resultBox.textContent = 'نتیجه محاسبه اینجا نمایش داده می‌شود.';
  resultBox.classList.remove('error');
});
