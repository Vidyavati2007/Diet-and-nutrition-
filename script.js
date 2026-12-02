const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');
menuBtn.addEventListener('click', () => navLinks.classList.toggle('show'));
navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => navLinks.classList.remove('show')));

const questions = [
  { q: 'Which nutrient helps the body grow and repair tissues?', a: ['Protein', 'Water', 'Fiber'], correct: 0, note: 'Protein supports growth and tissue repair.' },
  { q: 'Which of these is a good source of calcium?', a: ['Soft drink', 'Curd', 'Candy'], correct: 1, note: 'Curd is a calcium-rich food.' },
  { q: 'Which foods are good sources of dietary fiber?', a: ['Only sweets', 'Fruits, vegetables and whole grains', 'Sugary drinks'], correct: 1, note: 'Fruits, vegetables, beans and whole grains provide fiber.' },
  { q: 'Why does the body need water?', a: ['To support body functions', 'To replace every meal', 'Only when exercising'], correct: 0, note: 'Water supports many everyday functions, including temperature regulation.' }
];
let current = 0;
let answered = false;
const questionEl = document.getElementById('question');
const answersEl = document.getElementById('answers');
const feedbackEl = document.getElementById('feedback');
const countEl = document.getElementById('quizCount');
const nextBtn = document.getElementById('nextBtn');

function showQuestion() {
  answered = false;
  const item = questions[current];
  questionEl.textContent = item.q;
  answersEl.innerHTML = '';
  item.a.forEach((answer, index) => {
    const button = document.createElement('button');
    button.className = 'answer';
    button.textContent = answer;
    button.addEventListener('click', () => chooseAnswer(index));
    answersEl.appendChild(button);
  });
  feedbackEl.textContent = '';
  countEl.textContent = `Question ${current + 1} of ${questions.length}`;
  nextBtn.textContent = current === questions.length - 1 ? 'Restart quiz' : 'Next question';
}
function chooseAnswer(index) {
  if (answered) return;
  answered = true;
  const item = questions[current];
  [...answersEl.children].forEach((button, i) => {
    button.disabled = true;
    if (i === item.correct) button.classList.add('selected');
  });
  feedbackEl.textContent = index === item.correct ? `Correct! ${item.note}` : `Good try! ${item.note}`;
}
nextBtn.addEventListener('click', () => {
  current = (current + 1) % questions.length;
  showQuestion();
});
showQuestion();
