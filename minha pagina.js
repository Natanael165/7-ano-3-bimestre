<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>Divisão Ilustrada para Crianças | 5042 ÷ 3</title>
<style>
:root {
  --ink: #0b0b0c;
  --bg1: #ff6b6b;
  --bg2: #845ef7;
  --bg3: #22c55e;
  --accent: #ffd43b;
  --white: #fff;
  --soft-blue: #a5d8ff;
  --soft-pink: #ffdeeb;
  --soft-green: #d3f9d8;
  --soft-purple: #e5dbff;
  --soft-yellow: #fff9db;
  --blue-box: #c8e0f1;
  --green-box: #d3f9d8;
  --pink-box: #ffdeeb;
  --orange-box: #ffd4a5;
}
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}
body {
  background: #000;
  display: grid;
  place-items: center;
  min-height: 100vh;
  font-family: 'Comic Sans MS', 'Chilanka', cursive, sans-serif;
  line-height: 1.6;
}
.frame {
  position: relative;
  width: min(100vw, 177.78vh);
  height: calc(min(100vw, 177.78vh) * 9/16);
  aspect-ratio: 16/9;
  overflow: hidden;
  border-radius: 28px;
  box-shadow: 0 30px 80px rgba(0,0,0,.45);
  background: linear-gradient(135deg, var(--bg1), var(--bg2), var(--bg3));
  animation: hue 30s linear infinite;
}
@keyframes hue {
  from { filter: hue-rotate(0); }
  to { filter: hue-rotate(360deg); }
}
.glow {
  position: absolute;
  inset: -20%;
  background: radial-gradient(circle at 20% 30%, rgba(255,255,255,.15) 0 20%, transparent 21%),
              radial-gradient(circle at 80% 60%, rgba(255,255,255,.12) 0 18%, transparent 19%),
              radial-gradient(circle at 50% 90%, rgba(255,255,255,.1) 0 15%, transparent 16%);
  filter: blur(8px);
  pointer-events: none;
}
.ground {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 18%;
  background: radial-gradient(ellipse at center, rgba(0,0,0,.15), rgba(0,0,0,.35));
}
.stickman {
  position: absolute;
  bottom: 16%;
  left: 6%;
  width: 140px;
  height: 280px;
  transform-origin: 50% 100%;
  z-index: 10;
}
.head {
  position: absolute;
  left: 50%;
  top: 0;
  width: 70px;
  height: 70px;
  transform: translateX(-50%);
  background: var(--white);
  border: 5px solid #111;
  border-radius: 50%;
  box-shadow: 0 8px 0 #111;
}
.eye {
  position: absolute;
  top: 28px;
  width: 8px;
  height: 8px;
  background: #111;
  border-radius: 50%;
}
.eye.l { left: 20px; }
.eye.r { right: 20px; }
.smile {
  position: absolute;
  left: 50%;
  bottom: 14px;
  width: 30px;
  height: 15px;
  transform: translateX(-50%);
  border: 4px solid #111;
  border-top: none;
  border-radius: 0 0 50px 50px;
}
.torso {
  position: absolute;
  left: 50%;
  top: 72px;
  width: 8px;
  height: 90px;
  transform: translateX(-50%);
  background: linear-gradient(180deg, #111 0 20%, var(--accent) 20% 80%, #111 80% 100%);
  border-radius: 6px;
  box-shadow: inset 0 0 0 3px #111;
}
.arm {
  position: absolute;
  top: 90px;
  width: 80px;
  height: 8px;
  background: linear-gradient(90deg, #111 0 8%, #60a5fa 8% 92%, #111 92% 100%);
  border-radius: 6px;
  transform-origin: 5px 50%;
  box-shadow: 0 5px 0 #111;
}
.arm.l {
  left: calc(50% - 5px);
  transform: rotate(22deg);
}
.arm.r {
  left: calc(50% - 5px);
  transform-origin: 75px 50%;
  transform: translateX(-75px) rotate(12deg);
  animation: write 1.8s ease-in-out infinite;
}
@keyframes write {
  0% { transform: translateX(-75px) rotate(6deg); }
  50% { transform: translateX(-75px) rotate(24deg); }
  100% { transform: translateX(-75px) rotate(6deg); }
}
.leg {
  position: absolute;
  top: 162px;
  width: 10px;
  height: 90px;
  background: linear-gradient(180deg, #111 0 10%, #34d399 10% 90%, #111 90% 100%);
  border-radius: 7px;
  transform-origin: 50% 0;
  box-shadow: 0 5px 0 #111;
}
.leg.l {
  left: calc(50% - 20px);
  animation: stepL 2s ease-in-out infinite;
}
.leg.r {
  left: calc(50% + 10px);
  animation: stepR 2s ease-in-out infinite;
}
@keyframes stepL {
  0%, 100% { transform: rotate(6deg); }
  50% { transform: rotate(-16deg); }
}
@keyframes stepR {
  0%, 100% { transform: rotate(-6deg); }
  50% { transform: rotate(16deg); }
}
.pencil {
  position: absolute;
  right: -6px;
  top: 2px;
  width: 55px;
  height: 8px;
  border-radius: 5px;
  background: linear-gradient(90deg, #111 0 6%, #f472b6 6% 85%, #111 85% 100%);
  box-shadow: 0 0 12px rgba(244,114,182,.8), 0 5px 0 #111;
}
.pencil::after {
  content: "";
  position: absolute;
  right: -8px;
  top: -2px;
  border-left: 8px solid #111;
  border-top: 6px solid transparent;
  border-bottom: 6px solid transparent;
}
.board {
  position: absolute;
  left: 22%;
  right: 4%;
  top: 8%;
  bottom: 16%;
  background: rgba(255,255,255,.98);
  border: 5px solid #111;
  border-radius: 22px;
  box-shadow: 0 8px 0 #111;
  padding: 15px 18px;
  display: flex;
  flex-direction: column;
}
.board h1 {
  margin: 0 0 10px 0;
  font-size: 26px;
  line-height: 1.2;
  text-align: center;
  color: #1a1a1a;
}
.badge {
  display: inline-block;
  padding: 5px 10px;
  border: 3px solid #111;
  border-radius: 999px;
  background: #facc15;
  box-shadow: 0 4px 0 #111;
  font-weight: 900;
  font-size: 22px;
}
.content {
  display: flex;
  flex: 1;
  gap: 15px;
}
.calculation {
  flex: 1;
  position: relative;
}
.exp {
  flex: 1;
  border: 3px dashed #111;
  border-radius: 16px;
  padding: 12px;
  background: var(--soft-pink);
  box-shadow: 0 4px 0 #111;
  display: flex;
  flex-direction: column;
}
.exp h3 {
  margin: 0 0 8px 0;
  font-size: 18px;
  text-align: center;
  color: #5f3dc4;
}
.exp-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  font-size: 17px;
}
.step {
  margin: 8px 0;
  padding: 8px 10px;
  background: rgba(255,255,255,0.7);
  border-radius: 10px;
  border: 2px solid #bac8ff;
}
.step b {
  color: #d6336c;
}
.hl {
  background: #a7f3d0 !important;
  animation: pulse 1.5s infinite;
  padding: 2px 5px;
  border-radius: 5px;
}
@keyframes pulse {
  0% { transform: scale(1); }
  50% { transform: scale(1.05); }
  100% { transform: scale(1); }
}
.hl2 {
  background: #fecaca !important;
  animation: pulse 1.5s infinite;
  padding: 2px 5px;
  border-radius: 5px;
}
.caption {
  position: absolute;
  left: 50%;
  bottom: 6%;
  transform: translateX(-50%);
  padding: 10px 18px;
  background: rgba(255,255,255,.98);
  border: 5px solid #111;
  border-radius: 20px;
  box-shadow: 0 8px 0 #111;
  font-weight: 900;
  font-size: clamp(16px, 2.5vw, 24px);
  line-height: 1.2;
  text-align: center;
  animation: pop 1200ms ease both;
  max-width: 90%;
}
@keyframes pop {
  0% { transform: translateX(-50%) scale(.6); opacity: 0; }
  60% { transform: translateX(-50%) scale(1.05); opacity: 1; }
  100% { transform: translateX(-50%) scale(1); }
}
.progress {
  position: absolute;
  top: 10px;
  left: 10px;
  right: 10px;
  height: 12px;
  border-radius: 999px;
  background: rgba(255,255,255,.25);
  backdrop-filter: blur(4px);
  border: 2px solid #111;
  box-shadow: 0 5px 0 #111;
  overflow: hidden;
}
.progress > div {
  height: 100%;
  width: 0%;
  background: repeating-linear-gradient(90deg, #22d3ee 0 14px, #f472b6 14px 28px, #a78bfa 28px 42px, #facc15 42px 56px);
  transition: width 1s ease;
}
.confetti {
  position: absolute;
  width: 10px;
  height: 10px;
  border-radius: 2px;
  will-change: transform, opacity;
}
@keyframes burst {
  to { transform: translate(var(--dx), var(--dy)) rotate(var(--rot)); opacity: 0; }
}
.overlay {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  background: rgba(0,0,0,.7);
  color: #fff;
  text-align: center;
  padding: 20px;
  z-index: 20;
}
.overlay-content {
  background: rgba(59, 7, 100, 0.9);
  padding: 25px;
  border-radius: 20px;
  border: 4px solid #ffd43b;
  max-width: 80%;
}
.overlay h2 {
  margin: 0 0 12px 0;
  font-size: 26px;
  color: #ffd43b;
}
.overlay p {
  margin: 0 0 20px 0;
  font-size: 18px;
}
.overlay button {
  font-weight: 900;
  font-size: 20px;
  padding: 12px 18px;
  border-radius: 14px;
  border: 4px solid #fff;
  background: #22c55e;
  color: #fff;
  cursor: pointer;
  box-shadow: 0 6px 0 #fff;
  transition: all 0.2s;
}
.overlay button:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 0 #fff;
}
.overlay button:active {
  transform: translateY(2px);
  box-shadow: 0 3px 0 #fff;
}
.watermark {
  position: absolute;
  top: 8px;
  right: 10px;
  font-size: 11px;
  color: rgba(255,255,255,.9);
  text-shadow: 0 2px 4px rgba(0,0,0,.5);
  font-weight: 700;
}
.final-celebration {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background: rgba(0,0,0,0.85);
  z-index: 100;
  color: white;
  text-align: center;
  animation: fadeIn 1.2s ease;
}
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}
.celebration-text {
  font-size: 36px;
  margin-bottom: 20px;
  font-weight: 900;
  text-shadow: 0 3px 6px rgba(0,0,0,0.5);
  color: #ffd43b;
}
.celebration-subtext {
  font-size: 28px;
  font-weight: 700;
  color: #a5d8ff;
}
.visual-guide {
  display: flex;
  gap: 5px;
  margin: 10px 0;
  justify-content: center;
  align-items: center;
}
.guide-number {
  width: 35px;
  height: 35px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid #111;
  border-radius: 8px;
  font-weight: 800;
  background: var(--soft-green);
}
.guide-arrow {
  font-size: 20px;
  margin: 0 5px;
}
.remainder {
  font-weight: bold;
  color: #c92a2a;
  margin-left: 10px;
}
.comma {
  font-size: 28px;
  font-weight: 900;
  margin: 0 2px;
}
.division-table {
  display: flex;
  position: absolute;
  top: 15%;
  left: 5%;
  font-size: 2.2vw;
}
.division-left {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  font-family: 'Courier New', monospace;
  font-weight: 900;
  line-height: 1.2;
}
.division-right {
  display: flex;
  flex-direction: column;
  margin-left: 15px;
  font-family: 'Courier New', monospace;
  font-weight: 900;
  position: relative;
  margin-top: 1em; /* Ajuste para alinhar */
}
.division-right::before {
  content: '';
  position: absolute;
  top: -10%;
  bottom: 0;
  left: -8px;
  width: 2px;
  background: black;
  height: 110%;
}
.division-right::after {
  content: '';
  position: absolute;
  top: -10%;
  left: -8px;
  right: 0;
  height: 2px;
  background: black;
  width: 100%;
}
.divisor-num {
    color: #424242;
    margin-top: -1em;
}
.box {
  padding: 5px 10px;
  border: 2px solid #111;
  border-radius: 8px;
  font-weight: 900;
  text-align: center;
  margin-bottom: 5px;
}
.box.dividendo { background-color: var(--soft-green); }
.box.divisor { background-color: var(--soft-blue); }
.box.quociente { background-color: var(--soft-pink); }
.box.resto { background-color: var(--orange-box); }
.labels {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}
.dividendo-label {
  position: absolute;
  top: -20px;
  left: -10px;
}
.divisor-label {
  position: absolute;
  top: -20px;
  left: 130px;
}
.quociente-label {
  position: absolute;
  top: 90px;
  left: 140px;
}
.resto-label {
  position: absolute;
  bottom: 15px;
  left: -20px;
}
.long-division-container {
  display: grid;
  grid-template-columns: auto repeat(5, minmax(0, 1fr));
  gap: 0;
  font-family: 'Courier New', monospace;
  font-weight: 900;
  font-size: 2.2vw;
  justify-content: end;
  align-items: center;
  position: relative;
  margin-top: -1em;
}
.digit-row {
  display: contents;
}
.digit {
  text-align: center;
  white-space: pre;
  grid-column: span 1;
}
.operator {
  grid-column: 1;
  text-align: center;
  padding-right: 5px;
}
.line-grid {
  grid-column: 2 / span 5;
  height: 2px;
  background: #111;
  width: 100%;
}
.remainder-digit {
  color: #22c55e;
}
.arrow-grid {
  color: #438fdd;
  transform: rotate(90deg) scaleX(1.5);
  transition: all 0.8s ease;
  z-index: 5;
  text-align: center;
  font-size: 2.2vw;
}
.down-arrow {
    position: absolute;
    font-size: 2.2vw;
    color: #438fdd;
    transform: rotate(90deg) scaleX(1.5);
    transition: all 0.8s ease;
    z-index: 5;
    text-align: center;
}
.down-arrow.first {
    top: 2.5em;
    left: 2.5em;
}
.down-arrow.second {
    top: 5.5em;
    left: 4.5em;
}
.down-arrow.third {
    top: 8.5em;
    left: 6.5em;
}
.down-arrow.fourth {
    top: 11.5em;
    left: 8.5em;
}
.circle-top {
    position: absolute;
    top: -0.2em;
    left: 0.1em;
    width: 2.2vw;
    height: 2.2vw;
    border: 2px solid black;
    border-radius: 50%;
    transform: rotate(180deg);
}
.multiplication-list {
  position: absolute;
  top: 10%;
  right: 3%;
  font-family: 'Courier New', monospace;
  font-weight: 700;
  font-size: 1.5vw;
  line-height: 1.5;
}
.multiplication-list .hl {
  background: #ffd43b;
  padding: 0 5px;
  border-radius: 5px;
}
.circle {
  border: 2px solid #fe6767;
  border-radius: 10px;
  padding: 2px 5px;
  background: rgba(255,255,255,0.7);
  animation: pulse 1.5s infinite;
}
.visual-highlight {
  background-color: rgba(255, 215, 0, 0.3);
  border: 2px solid gold;
  padding: 4px;
  border-radius: 5px;
  transition: all 0.8s ease;
}
.instruction-text {
  font-size: 18px;
  margin: 10px 0;
  padding: 10px;
  background-color: #e3f2fd;
  border-radius: 8px;
  border-left: 5px solid #2196f3;
}
.like-emoji {
  font-size: 42px;
  margin: 15px 0;
  animation: bounce 1s infinite alternate;
}
@keyframes bounce {
  from { transform: scale(1); }
  to { transform: scale(1.2); }
}
.dividendo-numero, .resto-numero {
    font-size: 2.2vw;
    color: #1a1a1a;
    font-weight: 900;
    margin-right: 15px;
    letter-spacing: 10px;
}
.resto-valor {
    color: #ffd4a5;
    font-size: 2.2vw;
    font-weight: 900;
}
.subtracao-numero {
    color: #22c55e;
}
.quociente-numero {
    color: #e56720;
    font-size: 2.2vw;
}
</style>
</head>
<body>
<div class="frame" id="frame">
  <div class="glow"></div>
  <div class="watermark">Aula de Matemática Divertida</div>
  <div class="stickman" id="stick">
    <div class="head">
      <span class="eye l"></span>
      <span class="eye r"></span>
      <span class="smile"></span>
    </div>
    <div class="torso"></div>
    <div class="arm l"></div>
    <div class="arm r">
      <div class="pencil"></div>
    </div>
    <div class="leg l"></div>
    <div class="leg r"></div>
  </div>
  <div class="board" id="board">
    <h1>Divisão Ilustrada</h1>
    <div class="content">
      <div class="calculation" id="calculation">
        <div class="division-table">
            <div class="division-left">
                <span id="dividendo-num" class="dividendo-numero">5042</span>
                <div id="div-steps" class="long-division-container"></div>
            </div>
            <div class="division-right">
                <span id="divisor-num" class="divisor-num">3</span>
                <span id="quociente-num" class="quociente-numero"></span>
            </div>
            <div class="labels">
                <div class="box dividendo dividendo-label">dividendo</div>
                <div class="box divisor divisor-label">divisor</div>
                <div class="box quociente quociente-label">quociente</div>
                <div class="box resto resto-label">resto</div>
            </div>
        </div>
        <div class="multiplication-list" id="mult-list"></div>
      </div>
      <div class="exp" id="exp">
        <h3>Passo a Passo</h3>
        <div class="exp-content" id="exp-content">
          <p>Vamos aprender divisão juntos! Os números vão aparecer aqui.</p>
        </div>
      </div>
    </div>
  </div>
  <div class="caption" id="caption">Vamos aprender divisão de forma divertida!</div>
  <div class="progress"><div id="bar"></div></div>
  <div class="ground"></div>
  <div class="overlay" id="overlay">
    <div class="overlay-content">
      <h2>Vamos Aprender Divisão!</h2>
      <p>Toque no botão para começar uma aula divertida de divisão</p>
      <button id="start">Começar Aula ▶️</button>
    </div>
  </div>
</div>
<script>
const frame = document.getElementById('frame');
const stick = document.getElementById('stick');
const calculation = document.getElementById('calculation');
const expContent = document.getElementById('exp-content');
const caption = document.getElementById('caption');
const bar = document.getElementById('bar');
const overlay = document.getElementById('overlay');
const startBtn = document.getElementById('start');

const dividendoNum = document.getElementById('dividendo-num');
const divSteps = document.getElementById('div-steps');
const divisorNum = document.getElementById('divisor-num');
const quocienteNum = document.getElementById('quociente-num');
const multList = document.getElementById('mult-list');

function pose(n) {
  const x = 6 + (n % 2 === 0 ? 2 : -1);
  const s = 1 + (n % 4 === 0 ? 0.05 : 0);
  stick.style.left = x + '%';
  stick.style.transform = `scale(${s}) rotate(${(n % 2 ? -3 : 3)}deg)`;
}

function confettiBurst(cx, cy, count = 35) {
  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.className = 'confetti';
    const size = 6 + Math.random() * 10;
    p.style.width = p.style.height = size + 'px';
    p.style.left = cx + 'px';
    p.style.top = cy + 'px';
    p.style.background = `hsl(${Math.random() * 360}deg, 95%, 60%)`;
    const dx = (Math.random() * 2 - 1) * 260 + 'px';
    const dy = (-80 + Math.random() * 320) + 'px';
    const rot = (Math.random() * 720 - 360) + 'deg';
    p.style.setProperty('--dx', dx);
    p.style.setProperty('--dy', dy);
    p.style.setProperty('--rot', rot);
    const t = 900 + Math.random() * 800;
    p.style.animation = `burst ${t}ms ease-out forwards`;
    frame.appendChild(p);
    setTimeout(() => p.remove(), t + 80);
  }
}

function setCaption(html) {
  caption.innerHTML = html;
  caption.style.animation = 'none';
  caption.offsetHeight;
  caption.style.animation = '';
}

function speak(text) {
  if (!('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'pt-BR';
  u.rate = 1.0;
  u.pitch = 1.0;
  u.volume = 1.0;
  window.speechSynthesis.speak(u);
}

function el(tag, cls, html) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (html != null) e.innerHTML = html;
  return e;
}

function addStep(text) {
  const step = el('div', 'step', text);
  expContent.appendChild(step);
  while (expContent.children.length > 3) {
    expContent.removeChild(expContent.firstChild);
  }
}

function addDivisionRow(value, sign = null, offset = 0, isRemainder = false) {
  const container = document.getElementById('div-steps');
  const strValue = String(value);

  const totalCols = 5; // Inclui a coluna do operador
  
  // Adiciona o sinal de operação ou um espaço
  if (sign) {
    const operator = el('div', 'digit operator', sign);
    container.appendChild(operator);
  } else {
    const space = el('div', 'digit operator');
    container.appendChild(space);
  }
  
  // Adiciona os espaços de alinhamento
  for (let i = 0; i < offset; i++) {
    const space = el('div', 'digit', '&nbsp;');
    container.appendChild(space);
  }
  
  // Adiciona os dígitos
  for (const digit of strValue) {
    const digitEl = el('div', 'digit', digit);
    if (isRemainder) {
      digitEl.classList.add('remainder-digit');
    }
    container.appendChild(digitEl);
  }

  // Preenche o resto da linha com espaços
  const remainingSpaces = totalCols - 1 - offset - strValue.length;
  for (let i = 0; i < remainingSpaces; i++) {
    const space = el('div', 'digit', '&nbsp;');
    container.appendChild(space);
  }
}

function addDivisionLine(startCol, endCol) {
  const container = document.getElementById('div-steps');
  const line = el('div', 'line-grid');
  line.style.gridColumn = `${startCol + 1} / span ${endCol - startCol}`;
  container.appendChild(line);
}

function addArrow(colIndex, rowIndex) {
    const arrow = el('div', 'down-arrow');
    arrow.style.gridColumn = colIndex + 1;
    arrow.style.gridRow = rowIndex + 1;
    arrow.innerHTML = '↓';
    divSteps.appendChild(arrow);
}

const SCENE_DURATION = 12000;
let sceneIndex = -1;
let timer = null;

const scenes = [
  {
    cap: 'Vamos aprender a divisão de 5042 por 3!',
    voice: 'Olá! Vamos aprender a divisão longa. Hoje vamos dividir cinco mil e quarenta e dois por três. É muito divertido! Vamos começar. Acompanhe o passo a passo.',
    build() {
      dividendoNum.innerHTML = '5042';
      divisorNum.textContent = '3';
      quocienteNum.textContent = '';
      multList.innerHTML = `
        3×1=3<br>
        3×2=6<br>
        3×3=9<br>
        3×4=12<br>
        3×5=15<br>
        3×6=18<br>
        3×7=21<br>
        3×8=24<br>
        3×9=27<br>
        3×10=30
      `;
      divSteps.innerHTML = '';
      addStep('Vamos resolver <b>5042 ÷ 3</b> passo a passo!');
      addStep('Primeiro, vamos olhar para a tabuada do 3.');
    }
  },
  {
    cap: 'Começamos com o 5. Quantas vezes o 3 cabe no 5?',
    voice: 'Vamos começar pelo primeiro número, que é o cinco. Quantas vezes o três cabe dentro do cinco? Se olharmos na tabuada, três vezes um é três. Seis é muito grande, então a resposta é um. Escrevemos o um no quociente.',
    build() {
      dividendoNum.innerHTML = '<span class="hl visual-highlight">5</span>042';
      quocienteNum.innerHTML = '1';
      divSteps.innerHTML = '';
      addDivisionRow(3, '-', 0);
      multList.innerHTML = `
        <span class="hl visual-highlight">3×1=3</span><br>
        <span class="hl2">3×2=6</span><br>
        3×3=9<br>
        3×4=12<br>
        3×5=15<br>
        3×6=18<br>
        3×7=21<br>
        3×8=24<br>
        3×9=27<br>
        3×10=30
      `;
      addStep('Primeiro dígito: <b>5</b> ÷ 3');
      addStep('3 × 1 = 3 (cabe em 5)');
      addStep('Escrevemos <b>1</b> no quociente.');
    }
  },
  {
    cap: 'Subtraímos 5 - 3 = 2.',
    voice: 'Agora vamos multiplicar o um pelo três. Um vezes três é igual a três. Vamos escrever o três abaixo do cinco. Depois, subtraímos: cinco menos três é igual a dois. Escrevemos o dois na próxima linha.',
    build() {
      dividendoNum.innerHTML = '5042';
      quocienteNum.innerHTML = '1';
      divSteps.innerHTML = '';
      addDivisionRow(3, '-', 0);
      addDivisionLine(1, 2);
      addDivisionRow(2, null, 0, true);
      addStep('1 × 3 = <b>3</b>. Escrevemos 3 abaixo do 5.');
      addStep('5 - 3 = <b>2</b>. Sobra 2.');
      addStep('Este é o nosso resto parcial.');
    }
  },
  {
    cap: 'Abaixamos o 0. Agora temos 20.',
    voice: 'Agora vamos pegar o próximo número, que é o zero. Abaixamos o zero ao lado do dois. Juntos, o dois e o zero formam o número vinte. Agora vamos dividir vinte por três. ',
    build() {
      dividendoNum.innerHTML = '5<span class="hl visual-highlight">0</span>42';
      quocienteNum.innerHTML = '1';
      divSteps.innerHTML = '';
      addDivisionRow(3, '-', 0);
      addDivisionLine(1, 2);
      addDivisionRow(2, null, 0, true);
      addArrow(2, 2);
      addStep('Abaixamos o próximo dígito: <b>0</b>');
      addStep('Juntamos com o resto: 2 e 0, formando <b>20</b>');
      addStep('Agora vamos dividir 20 por 3.');
    }
  },
  {
    cap: 'Dividimos 20 por 3. O resultado é 6.',
    voice: 'Quantas vezes o três cabe dentro de vinte? Vamos olhar a tabuada. Três vezes seis é dezoito. Três vezes sete é vinte e um, que é maior que vinte. Então, o máximo que podemos usar é seis. Escrevemos o seis no quociente, ao lado do um.',
    build() {
      dividendoNum.innerHTML = '5042';
      quocienteNum.innerHTML = '16';
      divSteps.innerHTML = '';
      addDivisionRow(3, '-', 0);
      addDivisionLine(1, 2);
      addDivisionRow(20, null, 0, true);
      addDivisionRow(18, '-', 1);
      multList.innerHTML = `
        3×1=3<br>
        3×2=6<br>
        3×3=9<br>
        3×4=12<br>
        3×5=15<br>
        <span class="hl visual-highlight">3×6=18</span><br>
        <span class="hl2">3×7=21</span><br>
        3×8=24<br>
        3×9=27<br>
        3×10=30
      `;
      addStep('20 ÷ 3: vamos ver na tabuada');
      addStep('3 × 6 = 18 (cabe em 20)');
      addStep('3 × 7 = 21 (é maior que 20)');
      addStep('Então usamos <b>6</b>. Escrevemos 6 no quociente.');
    }
  },
  {
    cap: 'Subtraímos 20 - 18 = 2.',
    voice: 'Agora multiplicamos o seis pelo três. Seis vezes três é igual a dezoito. Escrevemos dezoito abaixo do vinte. Depois subtraímos: vinte menos dezoito é igual a dois. Escrevemos o dois na próxima linha.',
    build() {
      quocienteNum.innerHTML = '16';
      divSteps.innerHTML = '';
      addDivisionRow(3, '-', 0);
      addDivisionLine(1, 2);
      addDivisionRow(20, null, 0, true);
      addDivisionRow(18, '-', 1);
      addDivisionLine(2, 3);
      addDivisionRow(2, null, 1, true);
      addStep('6 × 3 = <b>18</b>. Escrevemos abaixo do 20.');
      addStep('20 - 18 = <b>2</b>. Sobra 2.');
      addStep('Este é o nosso novo resto.');
    }
  },
  {
    cap: 'Abaixamos o 4. Agora temos 24.',
    voice: 'Ainda temos mais um número! Vamos abaixar o próximo, que é o quatro. Colocamos o quatro ao lado do dois. Juntos, o dois e o quatro formam o número vinte e quatro. Agora vamos dividir vinte e quatro por três.',
    build() {
      dividendoNum.innerHTML = '50<span class="hl visual-highlight">4</span>2';
      quocienteNum.innerHTML = '16';
      divSteps.innerHTML = '';
      addDivisionRow(3, '-', 0);
      addDivisionLine(1, 2);
      addDivisionRow(20, null, 0, true);
      addDivisionRow(18, '-', 1);
      addDivisionLine(2, 3);
      addDivisionRow('24', null, 1, true);
      addArrow(3, 3);
      addStep('Abaixamos o próximo dígito: <b>4</b>');
      addStep('Juntamos com o resto: 2 e 4, formando <b>24</b>');
      addStep('Agora vamos dividir 24 por 3.');
    }
  },
  {
    cap: 'Dividimos 24 por 3. O resultado é 8.',
    voice: 'Quantas vezes o três cabe dentro de vinte e quatro? Vamos olhar na tabuada do três. Três vezes oito é exatamente vinte e quatro! Perfeito! Então a resposta é oito. Escrevemos o oito no quociente, ao lado do seis.',
    build() {
      quocienteNum.innerHTML = '168';
      divSteps.innerHTML = '';
      addDivisionRow(3, '-', 0);
      addDivisionLine(1, 2);
      addDivisionRow(20, null, 0, true);
      addDivisionRow(18, '-', 1);
      addDivisionLine(2, 3);
      addDivisionRow('24', null, 1, true);
      addDivisionRow(24, '-', 2);
      multList.innerHTML = `
        3×1=3<br>
        3×2=6<br>
        3×3=9<br>
        3×4=12<br>
        3×5=15<br>
        3×6=18<br>
        3×7=21<br>
        <span class="circle visual-highlight">3×8=24</span><br>
        3×9=27<br>
        3×10=30
      `;
      addStep('24 ÷ 3: vamos ver na tabuada');
      addStep('3 × 8 = <b>24</b> (exatamente!)');
      addStep('Escrevemos <b>8</b> no quociente.');
    }
  },
  {
    cap: 'Subtraímos 24 - 24 = 0.',
    voice: 'Agora subtraímos: vinte e quatro menos vinte e quatro é igual a zero. Escrevemos o zero e a linha. Não sobrou nada, mas ainda temos um número para abaixar.',
    build() {
      quocienteNum.innerHTML = '168';
      divSteps.innerHTML = '';
      addDivisionRow(3, '-', 0);
      addDivisionLine(1, 2);
      addDivisionRow(20, null, 0, true);
      addDivisionRow(18, '-', 1);
      addDivisionLine(2, 3);
      addDivisionRow('24', null, 1, true);
      addDivisionRow(24, '-', 2);
      addDivisionLine(3, 4);
      addDivisionRow(0, null, 2, true);
      addStep('8 × 3 = <b>24</b>. Escrevemos abaixo do 24.');
      addStep('24 - 24 = <b>0</b>. Não sobra nada!');
      addStep('Ainda temos um dígito para baixar.');
    }
  },
  {
    cap: 'Abaixamos o último 2. Agora o 2 é o resto.',
    voice: 'Abaixamos o último número, o dois. Como dois é menor que o divisor, que é o três, não podemos mais dividir. Isso significa que o dois é o nosso resto final. E a divisão termina aqui.',
    build() {
      dividendoNum.innerHTML = '504<span class="hl visual-highlight">2</span>';
      quocienteNum.innerHTML = '168';
      divSteps.innerHTML = '';
      addDivisionRow(3, '-', 0);
      addDivisionLine(1, 2);
      addDivisionRow(20, null, 0, true);
      addDivisionRow(18, '-', 1);
      addDivisionLine(2, 3);
      addDivisionRow('24', null, 1, true);
      addDivisionRow(24, '-', 2);
      addDivisionLine(3, 4);
      addDivisionRow(0, null, 2, true);
      addArrow(4, 4);
      addDivisionRow(2, null, 3, true);
      addStep('Abaixamos o último dígito: <b>2</b>');
      addStep('2 é menor que 3. A divisão termina.');
      addStep('O resto final é <b>2</b>.');
    }
  },
  {
    cap: 'Parabéns! Você aprendeu divisão! 🎉',
    voice: 'Muito bem! Você conseguiu! Cinco mil e quarenta e dois dividido por três é igual a mil seiscentos e oitenta, com resto de dois. Parabéns por aprender divisão! Você é muito inteligente!',
    build() {
      const finalScreen = el('div', 'final-celebration');
      finalScreen.innerHTML = `
        <span class="like-emoji">👍</span>
        <div class="celebration-text">Parabéns!</div>
        <div class="celebration-subtext">5042 ÷ 3 = 1680 <br> com resto <span class="resto-valor">2</span></div>
        <p class="instruction-text" style="font-size: 16px; margin-top: 20px;">Clique na tela para reiniciar.</p>
      `;
      frame.appendChild(finalScreen);
      setTimeout(() => {
        confettiBurst(frame.clientWidth / 2, frame.clientHeight / 2, 80);
        finalScreen.addEventListener('click', () => {
          finalScreen.remove();
          nextScene();
        }, { once: true });
      }, 500);
      quocienteNum.innerHTML = `<span style="background: var(--soft-green); padding: 5px; border-radius: 8px;">1680</span>`;
      divSteps.innerHTML = '';
      addStep('Parabéns!');
      addStep('Você resolveu a divisão!');
      addStep(`O resultado final é <b>1680</b>`);
      addStep(`E o resto é <b>2</b>.`);
    }
  }
];

function nextScene() {
  sceneIndex = (sceneIndex + 1) % scenes.length;
  const currentScene = scenes[sceneIndex];

  if (currentScene.setup) {
    currentScene.setup();
  }

  setCaption(currentScene.cap);
  speak(currentScene.voice);
  currentScene.build();
  bar.style.width = ((sceneIndex + 1) / scenes.length) * 100 + '%';

  if (sceneIndex < scenes.length - 1) {
    clearTimeout(timer);
    timer = setTimeout(nextScene, SCENE_DURATION);
  }
}

startBtn.addEventListener('click', () => {
  overlay.style.display = 'none';
  nextScene();
});
</script>
</body>
</html>