'use strict';
const entryBox = document.querySelector('#textBox');
const ctf = document.querySelector('#CelsiustoFahrenheit');
const ftc = document.querySelector('#FahrenheittoCelsius');
const resultBox = document.querySelector('.result');
const btn = document.querySelector('.butt');
btn.addEventListener('click', function (e) {
  e.preventDefault();
  if (ctf.checked) {
    resultBox.textContent = `${Math.trunc(entryBox.value * (9 / 5)) + 32} °F`;
  } else if (ftc.checked) {
    resultBox.textContent = `${Math.trunc(((entryBox.value - 32) * 5) / 9)} °C`;
  }
})
entryBox.addEventListener('focus', function () {
  this.value = '';
})