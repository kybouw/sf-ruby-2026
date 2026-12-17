const PALETTE = {
  K: '#000000', W: '#ffffff', R: '#e8262d', r: '#8f0d16', P: '#ff8a80',
  G: '#f7c800', g: '#b98a00', Y: '#fff0a0', B: '#1f5eff', b: '#0b2f9c',
  S: '#f3bd8f', s: '#b5623f', H: '#5b3217', C: '#e8262d', c: '#8f0d16',
  L: '#b9c3d3', D: '#66718a', N: '#3ddc6b', n: '#16793a', T: '#9a5b2c',
};

const PERSON_BODY = [
  '.KHSSSSSSHK.',
  '.KSSKSSKSSK.',
  '.KSSSSSSSSK.',
  '..KSSssSSK..',
  '...KKKKKK...',
  '..KCCCCCCK..',
  '.KCCCCCCCCK.',
  'KSKCCCCCCKSK',
  'KSKCCccCCKSK',
  '.KKCCCCCCKK.',
  '..KBBKKBBK..',
  '..KBBKKBBK..',
  '..KKKKKKKK..',
];

const SPRITES = {
  ruby: [
    '..KKKKKKKKK..',
    '.KPWPRPRrRrK.',
    'KPWPRPPPRrRrK',
    'KrrrrrrrrrrrK',
    '.KRPPRRRrrrK.',
    '..KRPRRRrrK..',
    '...KRPRrrK...',
    '....KRRrK....',
    '.....KrK.....',
    '......K......',
  ],
  person: ['...KKKKKK...', '..KHHHHHHK..', '.KHHHHHHHHK.', ...PERSON_BODY],
  miner: ['...KKKKKK...', '..KGGWWGGK..', '.KGGGWWGGGK.', 'KKKKKKKKKKKK', ...PERSON_BODY],
  robot: [
    '......KK......',
    '......KK......',
    '..KKKKKKKKKK..',
    '.KLLLLLLLLLLK.',
    '.KLKKKKKKKKLK.',
    'KKLKNKKKKNKLKK',
    'KDLKNKKKKNKLDK',
    'KKLKKKKKKKKLKK',
    '.KLLLLLLLLLLK.',
    '..KKKKKKKKKK..',
    '..KLLLRRLLLK..',
    '.KKLLLRRLLLKK.',
    '.KDKLLLLLLKDK.',
    '..KKKKKKKKKK..',
    '..KDDK..KDDK..',
    '..KKKK..KKKK..',
  ],
  pickaxe: [
    '...KKKKKK....',
    '..KLLLLLLKK..',
    '...KKKLTTLLK.',
    '.....KTTKLLK.',
    '....KTTK.KLLK',
    '...KTTK..KLLK',
    '..KTTK....KLK',
    '.KTTK.....KK.',
    'KTTK.........',
    'KKK..........',
  ],
  ufo: [
    '.......KKKKKK.......',
    '.....KKWWBBBBKK.....',
    '....KWWBBBBBBBBK....',
    '..KKKKKKKKKKKKKKKK..',
    '.KLLLLLLLLLLLLLLLLK.',
    'KLGGLLLGGLLLGGLLLGGK',
    '.KDDDDDDDDDDDDDDDDK.',
    '...KKKKKKKKKKKKKK...',
  ],
  bug: [
    '.K...KK...K.',
    '..KKRRRRKK..',
    'KKRRRRRRRRKK',
    '.KRWKRRWKRK.',
    'KKRRRRRRRRKK',
    '.KRrRRRRrRK.',
    'KKrrrrrrrrKK',
    '..KKKKKKKK..',
  ],
  cart: [
    'KKKKKKKKKKKKKKKK',
    'KDDDDDDDDDDDDDDK',
    '.KLLLLLLLLLLLLK.',
    '.KDLLLLLLLLLLDK.',
    '..KDDDDDDDDDDK..',
    '..KKKKKKKKKKKK..',
    '..KLLK....KLLK..',
    '..KDDK....KDDK..',
    '...KK......KK...',
  ],
  check: [
    '.......KK',
    '......KNK',
    '.....KNNK',
    'KK..KNNK.',
    'KNKKNNK..',
    'KNNNNK...',
    '.KNNK....',
    '..KK.....',
  ],
  cross: [
    'KK.....KK',
    'KRK...KRK',
    '.KRK.KRK.',
    '..KRKRK..',
    '...KRK...',
    '..KRKRK..',
    '.KRK.KRK.',
    'KRK...KRK',
    'KK.....KK',
  ],
  heart: [
    '..KK...KK..',
    '.KRRK.KRRK.',
    'KRWRRKRRRRK',
    'KRRRRRRRRrK',
    'KRRRRRRRRrK',
    '.KRRRRRRrK.',
    '..KRRRRrK..',
    '...KRRrK...',
    '....KrK....',
    '.....K.....',
  ],
  shield: [
    'KKKKKKKKKKK',
    'KBBBBWBBBBK',
    'KBBBBWBBBBK',
    'KBWWWWWWWBK',
    'KBBBBWBBBBK',
    'KBBBBWBBBBK',
    'KbBBBWBBBbK',
    '.KbBBWBBbK.',
    '..KbBBBbK..',
    '...KbBbK...',
    '....KbK....',
    '.....K.....',
  ],
  gear: [
    '....KKKK....',
    '..KKKLLKKK..',
    '.KLLLLLLLLK.',
    '.KLLKKKKLLK.',
    'KKLKK..KKLKK',
    'KLLK....KLLK',
    'KLLK....KLLK',
    'KKLKK..KKLKK',
    '.KLLKKKKLLK.',
    '.KLLLLLLLLK.',
    '..KKKLLKKK..',
    '....KKKK....',
  ],
  blocks: [
    '...KKKKKK...',
    '...KGGGGK...',
    '...KGGGGK...',
    '...KGGGgK...',
    'KKKKKKKKKKKK',
    'KRRRRKKBBBBK',
    'KRRRRKKBBBBK',
    'KRRRrKKBBBbK',
    'KKKKKKKKKKKK',
  ],
  copy: [
    'KKKKKKKK....',
    'KWWWWWWK....',
    'KWDDDWWKKKKK',
    'KWWWKWWWWWWK',
    'KWDDKWDDDDWK',
    'KWWWKWWWWWWK',
    'KWWWKWDDDDWK',
    'KKKKKWWWWWWK',
    '....KWDDDDWK',
    '....KWWWWWWK',
    '....KKKKKKKK',
  ],
  door: [
    'KKKKKKKKKKKK',
    'KYYYYYKTTTTK',
    'KYYYYYKTTTTK',
    'KYYYYYKTTTTK',
    'KYYYYYKTTTTK',
    'KYYYYYKGTTTK',
    'KYYYYYKTTTTK',
    'KYYYYYKTTTTK',
    'KYYYYYKTTTTK',
    'KYYYYYKTTTTK',
    'KKKKKKKKKKKK',
  ],
  coin: [
    '...KKKK...',
    '.KKGGGGKK.',
    '.KGYYGGGK.',
    'KGYGGGGGgK',
    'KGYGGGGGgK',
    'KGGGGGGGgK',
    'KGGGGGGGgK',
    '.KGGGGGgK.',
    '.KKggggKK.',
    '...KKKK...',
  ],
  flag: [
    'KK.......',
    'KLKKKKK..',
    'KLRRRRKK.',
    'KLRRRRRRK',
    'KLRRRRKK.',
    'KLKKKKK..',
    'KLK......',
    'KLK......',
    'KLK......',
    'KLK......',
    'KLK......',
    'KKK......',
  ],
  rock: [
    '....KKKKKKK.....',
    '..KKLLLLLDDKK...',
    '..KLLRRLLLDDDK..',
    '.KLLLRrLLLLDDDK.',
    'KLLLLLLLRRLLDDDK',
    'KLLRRLLLRrLLDDDK',
    'KLLRrLLLLLLDDDDK',
    'KDDLLLLRRLDDDDDK',
    'KKKKKKKKKKKKKKKK',
  ],
};

function drawSprite(name, swaps = {}) {
  const rows = SPRITES[name];
  const canvas = document.createElement('canvas');
  canvas.width = rows[0].length;
  canvas.height = rows.length;
  const ctx = canvas.getContext('2d');
  rows.forEach((row, y) => {
    [...row].forEach((key, x) => {
      if (key === '.') return;
      ctx.fillStyle = swaps[key] || PALETTE[key];
      ctx.fillRect(x, y, 1, 1);
    });
  });
  return canvas;
}

// <i data-sprite="robot" data-px="6" data-swap="C:#1f5eff"></i>
function mountSprites(root) {
  root.querySelectorAll('[data-sprite]').forEach((el) => {
    const swaps = Object.fromEntries((el.dataset.swap || '').split(',').filter(Boolean).map((s) => s.split(':')));
    const canvas = drawSprite(el.dataset.sprite, swaps);
    const px = Number(el.dataset.px || 6);
    canvas.style.width = `${canvas.width * px}px`;
    canvas.style.height = `${canvas.height * px}px`;
    el.classList.add('sprite');
    el.append(canvas);
  });
}
