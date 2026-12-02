const quizForm = document.getElementById('quiz-form');
quizForm.addEventListener('submit', function(event) {
  event.preventDefault();
  const answers = {q1:'a', q2:'b', q3:'b', q4:'a', q5:'b'};
  let score = 0;
  for (const [question, answer] of Object.entries(answers)) {
    const selected = quizForm.querySelector('input[name="' + question + '"]:checked');
    if (selected && selected.value === answer) score++;
  }
  const answered = Object.keys(answers).filter(q => quizForm.querySelector('input[name="' + q + '"]:checked')).length;
  const result = document.getElementById('quiz-result');
  if (answered < 5) {
    result.textContent = 'Please answer all 5 questions. You have answered ' + answered + ' of 5.';
  } else {
    result.textContent = 'Your score: ' + score + ' out of 5. ' + (score === 5 ? 'Excellent work!' : 'Good effort! Read the guide and try again.');
  }
});
document.getElementById('reset-quiz').addEventListener('click', () => {
  document.getElementById('quiz-result').textContent = '';
});
document.getElementById('feedback-form').addEventListener('submit', function(event) {
  event.preventDefault();
  document.getElementById('feedback-result').textContent =
    'Thank you, ' + document.getElementById('name').value.trim() +
    '! Your demo feedback has been noted on this screen only. It has not been sent or saved online.';
  this.reset();
});
