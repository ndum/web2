/**
 * Figures of part 0, start. Writes one SVG per language into site/src/assets/figures/<lang>/.
 *
 *   node figures/start.mjs
 */
import { arrow, badge, figure, fitted, heading, save, tile, WIDTH } from './diagram.mjs';

const TEXT = {
  de: {
    title: 'Der Kurs im Überblick',
    desc:
      'Eine Reihe von Karten zeigt die Reihenfolge des Moduls von links nach rechts. Auf die Teile 0 bis 7 ' +
      'folgen die Prüfung und das Projekt, das Teil 8 freiwillig im Selbststudium begleitet. Darunter stehen die ' +
      'Namen der Teile.',
    exam: 'Prüfung',
    project: ['Projekt', 'Teil 8 freiwillig'],
    parts: [
      'Start',
      'JavaScript für SPAs',
      'SPA-Grundlagen',
      'Einstieg in Vue',
      'Komponenten',
      'Reaktivität und Composables',
      'Routing',
      'Zustand und Daten',
    ],
  },
  en: {
    title: 'The course at a glance',
    desc:
      'A row of cards shows the order of the module from left to right. Parts 0 to 7 come first, followed by ' +
      'the exam and the project, which part 8 accompanies as optional self-study. The names of the parts are ' +
      'listed below.',
    exam: 'Exam',
    project: ['Project', 'part 8 optional'],
    parts: [
      'Getting started',
      'JavaScript for SPAs',
      'SPA basics',
      'Getting started with Vue',
      'Components',
      'Reactivity and composables',
      'Routing',
      'State and data',
    ],
  },
};

// The course pages name no lessons, the teacher sets the timing in class, so the cards only keep
// the order and leave the room to the labels
const TOP = 20;
const CARD_H = 48;
const PART_W = 40;
const PART_STEP = 48;

function courseMap(lang) {
  const t = TEXT[lang];
  const id = `p0c1-map-${lang}`;
  const body = [];
  t.parts.forEach((_, index) => body.push(tile(16 + index * PART_STEP, TOP, PART_W, CARD_H, String(index))));
  const examX = 16 + t.parts.length * PART_STEP + 4;
  body.push(tile(examX, TOP, 96, CARD_H, t.exam, '', { accent: true }));
  body.push(tile(examX + 108, TOP, WIDTH - 16 - (examX + 108), CARD_H, ...t.project));

  // The names of the parts in two columns, each with the number of its card
  const rows = 4;
  t.parts.forEach((name, index) => {
    const x = 16 + Math.floor(index / rows) * 332;
    const y = TOP + CARD_H + 36 + (index % rows) * 26;
    body.push(badge(x + 10, y - 4, String(index)), heading(x + 28, y, name));
  });
  const height = TOP + CARD_H + 36 + (rows - 1) * 26 + 22;
  return figure({ id, width: WIDTH, height, title: t.title, desc: t.desc, body });
}

const ASSISTANTS = {
  de: {
    title: 'Drei Arten von Assistenten',
    desc:
      'Drei Karten stehen nebeneinander. Im Chat liest du eine Antwort und übernimmst selbst, was du ' +
      'brauchst. Vorschläge im Editor ergänzen den Code beim Tippen und die Tabulatortaste übernimmt sie. ' +
      'Ein Agent liest und ändert Dateien und führt Befehle aus. Ein Pfeil unter den Karten zeigt, dass du ' +
      'mehr prüfen musst, je mehr ein Assistent selbst tut.',
    kinds: [
      ['Chat', ['antwortet in einem Fenster', 'du übernimmst selbst']],
      ['Vorschläge im Editor', ['ergänzen den Code beim Tippen', 'die Tabulatortaste übernimmt']],
      ['Agent', ['liest und ändert Dateien', 'führt Befehle aus']],
    ],
    check: 'Je mehr ein Assistent selbst tut, desto mehr musst du prüfen',
  },
  en: {
    title: 'Three kinds of assistants',
    desc:
      'Three cards stand side by side. In a chat you read an answer and copy what you need yourself. ' +
      'Inline suggestions complete the code as you type, and the Tab key accepts them. An agent reads ' +
      'and edits files and runs commands. An arrow below the cards shows that the more an assistant does on ' +
      'its own, the more you have to check.',
    kinds: [
      ['Chat', ['answers in a window', 'you copy what you need']],
      ['Inline suggestions', ['complete code as you type', 'the Tab key accepts them']],
      ['Agent', ['reads and edits files', 'runs commands']],
    ],
    check: 'The more an assistant does on its own, the more you have to check',
  },
};

// The cards grow in what the assistant does by itself, so the arrow under them carries the one
// rule of the chapter: the more it does, the more you read and test afterwards
const KIND_W = 200;
const KIND_GAP = 24;
const ICONS = ['doc', 'cursor', 'cog'];

function assistants(lang) {
  const t = ASSISTANTS[lang];
  const id = `p0c3-assistants-${lang}`;
  const body = [];
  t.kinds.forEach(([name, lines], index) => {
    const x = 16 + index * (KIND_W + KIND_GAP);
    body.push(tile(x, TOP, KIND_W, CARD_H, name, '', { icon: ICONS[index], accent: index === 2 }));
    lines.forEach((text, row) => body.push(fitted(x + 4, TOP + CARD_H + 26 + row * 18, text, KIND_W - 8)));
  });
  const arrowY = TOP + CARD_H + 26 + 18 + 30;
  body.push(arrow(id, [[16, arrowY], [WIDTH - 20, arrowY]], { accent: true }));
  body.push(fitted(WIDTH / 2, arrowY + 24, t.check, WIDTH - 40, 'middle'));
  return figure({ id, width: WIDTH, height: arrowY + 38, title: t.title, desc: t.desc, body });
}

for (const lang of Object.keys(TEXT)) {
  save(lang, 'p0c1-course-map', courseMap(lang));
  save(lang, 'p0c3-assistants', assistants(lang));
}
