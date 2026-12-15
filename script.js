const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');
menuToggle.addEventListener('click', () => nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => nav.classList.remove('open')));
document.getElementById('year').textContent = new Date().getFullYear();

const quiz = [
  {q:'Which device connects different networks?', a:['Hub','Router','Keyboard'], correct:'Router', explain:'Correct! A router forwards data between different networks.'},
  {q:'Which protocol translates domain names into IP addresses?', a:['DNS','FTP','HTTP'], correct:'DNS', explain:'Correct! DNS helps find the IP address for a domain name.'},
  {q:'What does LAN stand for?', a:['Large Access Node','Local Area Network','Linked Active Network'], correct:'Local Area Network', explain:'Correct! A LAN connects devices in a limited area.'},
  {q:'Which protocol helps provide reliable data delivery?', a:['TCP','IP','DNS'], correct:'TCP', explain:'Correct! TCP provides reliable and ordered data delivery.'}
];
let current = 0;
let answered = false;
const question = document.getElementById('question');
const answers = document.getElementById('answers');
const feedback = document.getElementById('feedback');
const next = document.getElementById('nextQuestion');

function renderQuestion() {
  answered = false;
  question.textContent = quiz[current].q;
  feedback.textContent = 'Choose an answer to check it.';
  answers.innerHTML = '';
  quiz[current].a.forEach(choice => {
    const button = document.createElement('button');
    button.textContent = choice;
    button.dataset.answer = choice;
    button.addEventListener('click', () => checkAnswer(choice));
    answers.appendChild(button);
  });
  next.textContent = current === quiz.length - 1 ? 'Start Again ↻' : 'Next Question →';
}
function checkAnswer(choice) {
  if (answered) return;
  answered = true;
  const item = quiz[current];
  const correct = choice === item.correct;
  feedback.textContent = correct ? item.explain : `Not quite. The correct answer is ${item.correct}.`;
  feedback.style.color = correct ? '#16834b' : '#c04444';
  [...answers.children].forEach(button => {
    button.disabled = true;
    if (button.dataset.answer === item.correct) button.style.borderColor = '#16834b';
  });
}
next.addEventListener('click', () => {
  current = current === quiz.length - 1 ? 0 : current + 1;
  renderQuestion();
});
renderQuestion();
