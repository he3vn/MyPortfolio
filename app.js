const iconFiles = {
  'Re:Zero': 'imgs/icon-rezero.png',
  Figma: 'imgs/icon-figma.png',
  'VS Code': 'imgs/icon-vscode.png',
  'Hack Club': 'imgs/icon-hackclub.png',
  Arch: 'imgs/icon-arch.png',
  Magnific: 'imgs/icon-magnific.png',
  Framer: 'imgs/icon-framer.png',
  Meta: 'imgs/icon-meta.png',
  Adobe: 'imgs/icon-adobe.png'
};

const cards = [
  { name: 'Framer', num: 7 },
  { name: 'Magnific', num: 6 },
  { name: 'Arch', num: 5 },
  { name: 'Hack Club', num: 4 },
  { name: 'Adobe', num: 10 },
  { name: 'Meta', num: 9 },
  { name: 'Re:Zero', num: 1 },
  { name: 'Figma', num: 2 },
  { name: 'VS Code', num: 3 }
];

const backCanvas = document.getElementById('backCards');
const frontCanvas = document.getElementById('frontCards');
const backContext = backCanvas.getContext('2d');
const frontContext = frontCanvas.getContext('2d');
const personBox = document.getElementById('personWrap');
const heroTitle = document.getElementById('heroTitle');
const titleCanvas = document.getElementById('titleBlueCanvas');
const titleContext = titleCanvas.getContext('2d');
const coordsBox = document.getElementById('coords');
const cursorBox = document.getElementById('cursor');
const cursorLabel = document.getElementById('cursorTag');
const selectionBoxElement = document.getElementById('cursorSel');
const sizeLabel = document.getElementById('cursorDims');
const soundButton = document.getElementById('sound');
const soundText = document.getElementById('soundText');
const menuButton = document.getElementById('menuOpen');
const mobileMenu = document.getElementById('mobileMenu');
const focusList = document.getElementById('heroSub');
const focusFrame = document.getElementById('tfFrame');
const focusItems = focusList ? Array.from(focusList.querySelectorAll('.tf-item')) : [];

const maskImage = new Image();
maskImage.src = 'imgs/person-mask.png';

let cardImages = [];
let screenWidth = window.innerWidth;
let screenHeight = window.innerHeight;
let pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
let mouseOffsetX = 0;
let mouseOffsetY = 0;
let smoothOffsetX = 0;
let smoothOffsetY = 0;
let pointerX = screenWidth * 0.5;
let pointerY = screenHeight * 0.5;
let pointerActive = false;
let hoveredElement = null;
let hoveredCardIndex = -1;
let orbitAngle = 0.65;
let orbitSpeed = 0.42;
let lastFrameTime = performance.now();

const selectionBox = { x: 0, y: 0, width: 12, height: 12, visible: false };
//Ima start with the card logic...
cards.forEach((card) => {
  card.hoverAmount = 0;
  card.spinAmount = 0;
  card.depth = 0;
  card.inFront = false;
  card.bounds = null;
});

function createCardImage(name, num) {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size * 2;
  canvas.height = size * 2;
  const context = canvas.getContext('2d');
  context.scale(2, 2);

  function paintFace(iconImage) {
    context.clearRec(0, 0, size, size);
    context.fillStyle = '#ECECE8';
    context.fillRect(0, 0, sizee, size);
    context.strokeStyle = '#0000FF';
    context.lineWidth = 3;
    context.strokeRect(1.5, 1.5, size - 3, size - 3);

    const label = String(num + 1).padStart(2, '0');
