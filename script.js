'use strict';

let secretNumber = Math.trunc(Math.random() * 20) + 1;
let score = 20;
let highScore = 0;
const displayMessage = function (message) {
  document.querySelector('.message').textContent = message;
};
const displayNumber = function (number) {
  document.querySelector('.number').textContent = number;
};
const displayScore = function (score) {
  document.querySelector('.score').textContent = score;
};

document.querySelector('.check').addEventListener('click', function () {
  const guess = Number(document.querySelector('.guess').value);
  console.log(guess, typeof guess);
  // Если поле пустое
  if (!guess) {
    displayMessage('⛔️ Введи число!');
    // Если число угадано
  } else if (guess === secretNumber) {
    displayMessage('🎇 Угадал!');
    displayNumber(secretNumber);
    document.querySelector('.number').style.width = '150px';
    const body = document.querySelector('body');
    body.style.background = '#6bf88aff';
    body.style.position = 'relative';

    const emojis = ['⭐', '🌟', '🎯', '💚', '✨', '🥳'];
    for (let i = 0; i < 15; i++) {
      const star = document.createElement('div');
      star.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      star.style.cssText = `
        position: fixed;
        font-size: ${20 + Math.random() * 20}px;
        left: ${Math.random() * 100}vw;
        top: -50px;
        animation: starFall ${1 + Math.random() * 2}s linear forwards;
        z-index: 1000;
    `;
      body.appendChild(star);
      setTimeout(() => star.remove(), 3000);
    }
    if (score > highScore) {
      highScore = score;
      document.querySelector('.highscore').textContent = 20 - highScore;
    }
    // Если число не угадано
  } else if (guess !== secretNumber) {
    if (score > 1) {
      displayMessage(
        guess > secretNumber ? ' 🔼  Многовато!' : ' 🔽  Маловато!'
      );

      score--;
      displayScore(score);
    } else {
      displayMessage(' 😭 Не угадал!');
      displayScore(0);
    }
  }
});

// Again - обновление,очистка полей,новая игра

document.querySelector('.again').addEventListener('click', function () {
  secretNumber = Math.trunc(Math.random() * 20) + 1;
  score = 20;
  document.querySelector('.guess').value = '';
  displayMessage('👀 Угадай число...');
  displayScore(score);
  document.querySelector('.number').style.width = '80px';
  displayNumber('?');
  document.querySelector('body').style.background =
    'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
});
