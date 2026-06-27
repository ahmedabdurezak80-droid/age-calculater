const ageInput = document.getElementById('myInput');
const submitButton = document.getElementById('myBtn');
const resultParagraph = document.getElementById('result');

submitButton.addEventListener('click', function() {
  const birthday = parseInt(ageInput.value);
  const currentYear = new Date().getFullYear();
  const age = currentYear - birthday;
  resultParagraph.textContent = `your age is: ${age}`;
});