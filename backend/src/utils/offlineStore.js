// Lightweight offline snapshot so public endpoints keep working when DB is down.
// The dataset mirrors the seed scripts (categories + 15 idioms) and derives
// published posts from idioms. Controllers will use these helpers when
// `global.DB_OFFLINE` is true or the DB connection is unavailable.

function makeId(name) {
  return `offline-${String(name).toLowerCase()}`;
}

const categories = [
  { _id: makeId('General'), name: 'General', description: 'Common expressions', color: '#4F46E5', icon: 'book' },
  { _id: makeId('Animals'), name: 'Animals', description: 'Animal-related idioms', color: '#16A34A', icon: 'paw' },
  { _id: makeId('Food'), name: 'Food', description: 'Food-related idioms', color: '#EA580C', icon: 'utensils' },
  { _id: makeId('Weather'), name: 'Weather', description: 'Weather and nature', color: '#0EA5E9', icon: 'cloud' },
  { _id: makeId('Business'), name: 'Business', description: 'Work and business', color: '#9333EA', icon: 'briefcase' },
];

const categoryMap = Object.fromEntries(categories.map((c) => [c.name, c]));

const idioms = [
  {
    _id: makeId('idiom-break-the-ice'),
    title: 'Break the ice',
    meaning: 'To initiate conversation or make a situation less awkward.',
    examples: [
      'She told a funny story to break the ice at the meeting.',
      'The host played a quick game to break the ice.',
      'I asked about weekend plans to break the ice with the new team.',
      'A compliment can help break the ice in small talk.',
    ],
    category: categoryMap['General']._id,
    difficulty: 'easy',
    popularity: 85,
    tags: ['social', 'conversation'],
  },
  {
    _id: makeId('idiom-once-in-a-blue-moon'),
    title: 'Once in a blue moon',
    meaning: 'Something that happens very rarely.',
    examples: [
      'We go out for a fancy dinner once in a blue moon.',
      'He visits his hometown once in a blue moon.',
      'That old train passes through here once in a blue moon.',
      'She buys designer shoes once in a blue moon.',
    ],
    category: categoryMap['General']._id,
    difficulty: 'easy',
    popularity: 72,
    tags: ['rarity'],
  },
  {
    _id: makeId('idiom-hit-the-nail-on-the-head'),
    title: 'Hit the nail on the head',
    meaning: 'To describe exactly what is causing a situation or problem.',
    examples: [
      'Your analysis really hit the nail on the head.',
      'When she said we need clearer goals, she hit the nail on the head.',
      'His comment about communication gaps hit the nail on the head.',
      'The report hits the nail on the head about our budget issues.',
    ],
    category: categoryMap['Business']._id,
    difficulty: 'medium',
    popularity: 68,
    tags: ['accuracy'],
  },
  {
    _id: makeId('idiom-cost-an-arm-and-a-leg'),
    title: 'Cost an arm and a leg',
    meaning: 'To be very expensive.',
    examples: [
      'That new smartphone costs an arm and a leg.',
      'The concert tickets cost an arm and a leg this year.',
      'Repairs for the vintage car cost an arm and a leg.',
      'Eating at that restaurant would cost an arm and a leg.',
    ],
    category: categoryMap['Business']._id,
    difficulty: 'medium',
    popularity: 74,
    tags: ['money', 'expense'],
  },
  {
    _id: makeId('idiom-bite-the-bullet'),
    title: 'Bite the bullet',
    meaning: 'To face a difficult or unpleasant situation bravely.',
    examples: [
      'I decided to bite the bullet and ask for feedback.',
      'He bit the bullet and paid the overdue fees.',
      'We’ll bite the bullet and rewrite the module from scratch.',
      'She bit the bullet and told her manager the truth.',
    ],
    category: categoryMap['General']._id,
    difficulty: 'medium',
    popularity: 69,
    tags: ['courage'],
  },
  {
    _id: makeId('idiom-let-the-cat-out-of-the-bag'),
    title: 'Let the cat out of the bag',
    meaning: 'To reveal a secret, often unintentionally.',
    examples: [
      'He let the cat out of the bag about the surprise party.',
      'Don’t let the cat out of the bag before the announcement.',
      'She accidentally let the cat out of the bag in the meeting.',
      'The memo let the cat out of the bag too early.',
    ],
    category: categoryMap['Animals']._id,
    difficulty: 'medium',
    popularity: 78,
    tags: ['secret', 'animals'],
  },
  {
    _id: makeId('idiom-under-the-weather'),
    title: 'Under the weather',
    meaning: 'Feeling ill or unwell.',
    examples: [
      'I’m feeling under the weather today, so I’ll rest.',
      'She looked under the weather during the lecture.',
      'He’s under the weather and working from home.',
      'We canceled the trip because we were under the weather.',
    ],
    category: categoryMap['Weather']._id,
    difficulty: 'easy',
    popularity: 90,
    tags: ['health', 'weather'],
  },
  {
    _id: makeId('idiom-cut-corners'),
    title: 'Cut corners',
    meaning: 'To save time or money in a way that hurts quality.',
    examples: [
      'Don’t cut corners on security tests.',
      'The builder cut corners and the wall cracked.',
      'We can’t cut corners with client data.',
      'They cut corners and shipped with missing features.',
    ],
    category: categoryMap['Business']._id,
    difficulty: 'medium',
    popularity: 64,
    tags: ['quality', 'shortcuts'],
  },
  {
    _id: makeId('idiom-back-to-square-one'),
    title: 'Back to square one',
    meaning: 'To start again from the beginning after a failure.',
    examples: [
      'The proposal was rejected, so we’re back to square one.',
      'A bug forced us back to square one on the feature.',
      'After the negotiation fell through, we went back to square one.',
      'We’re back to square one with the design approach.',
    ],
    category: categoryMap['Business']._id,
    difficulty: 'medium',
    popularity: 61,
    tags: ['restart'],
  },
  {
    _id: makeId('idiom-bring-home-the-bacon'),
    title: 'Bring home the bacon',
    meaning: 'To earn money to support the family.',
    examples: [
      'She brings home the bacon while he studies.',
      'He worked overtime to bring home the bacon.',
      'They sell crafts to bring home the bacon.',
      'Freelancing helps her bring home the bacon.',
    ],
    category: categoryMap['Food']._id,
    difficulty: 'medium',
    popularity: 70,
    tags: ['income', 'work'],
  },
  {
    _id: makeId('idiom-spill-the-beans'),
    title: 'Spill the beans',
    meaning: 'To reveal secret information.',
    examples: [
      'She spilled the beans about the contest results.',
      'Don’t spill the beans before the meeting.',
      'He nearly spilled the beans during the interview.',
      'The email accidentally spilled the beans.',
    ],
    category: categoryMap['General']._id,
    difficulty: 'easy',
    popularity: 67,
    tags: ['secret'],
  },
  {
    _id: makeId('idiom-beat-around-the-bush'),
    title: 'Beat around the bush',
    meaning: 'To avoid talking about the main point.',
    examples: [
      'Stop beating around the bush and answer the question.',
      'He beat around the bush in his presentation.',
      'Don’t beat around the bush when giving feedback.',
      'She tends to beat around the bush in meetings.',
    ],
    category: categoryMap['Business']._id,
    difficulty: 'medium',
    popularity: 63,
    tags: ['communication'],
  },
  {
    _id: makeId('idiom-break-a-leg'),
    title: 'Break a leg',
    meaning: 'A way to wish someone good luck, especially before a performance.',
    examples: [
      'Break a leg on your first day!',
      'The director told the cast to break a leg.',
      'Break a leg at the demo tomorrow.',
      'She told him to break a leg before the exam.',
    ],
    category: categoryMap['General']._id,
    difficulty: 'easy',
    popularity: 76,
    tags: ['luck'],
  },
  {
    _id: makeId('idiom-hit-the-sack'),
    title: 'Hit the sack',
    meaning: 'To go to bed or sleep.',
    examples: [
      'I’m exhausted, time to hit the sack.',
      'He hit the sack early last night.',
      'We should hit the sack before the long drive.',
      'She hit the sack after finishing the report.',
    ],
    category: categoryMap['General']._id,
    difficulty: 'easy',
    popularity: 60,
    tags: ['sleep'],
  },
  {
    _id: makeId('idiom-piece-of-cake'),
    title: 'Piece of cake',
    meaning: 'Something very easy to do.',
    examples: [
      'Fixing that bug was a piece of cake.',
      'The test turned out to be a piece of cake.',
      'Setting up the tool is a piece of cake.',
      'Finding the file was a piece of cake.',
    ],
    category: categoryMap['Food']._id,
    difficulty: 'easy',
    popularity: 82,
    tags: ['easy'],
  },
];

function buildHtmlContent(i) {
  const title = i.title || i.phrase || 'Untitled';
  const meaning = i.meaning || '';
  const examples = Array.isArray(i.examples) ? i.examples : [];
  const listItems = examples.slice(0, 4).map((e) => `<li>${e}</li>`).join('');
  return (
    `<h2>${title}</h2>` +
    (meaning ? `<p><strong>Meaning</strong>: ${meaning}</p>` : '') +
    (listItems ? `<h3>Examples</h3><ul>${listItems}</ul>` : '')
  );
}

const posts = idioms.map((i, idx) => ({
  _id: makeId(`post-${i.title}`),
  title: i.title,
  content: buildHtmlContent(i),
  status: 'published',
  tags: Array.isArray(i.tags) ? i.tags : [],
  meanings: [i.meaning].filter(Boolean),
  examples: Array.isArray(i.examples) ? i.examples.slice(0, 4) : [],
  synonyms: [],
  authorName: 'Admin',
  publishedAt: new Date(2024, 0, 1 + idx).toISOString(),
  createdAt: new Date(2024, 0, 1 + idx).toISOString(),
}));

const homeSections = Array.from({ length: 6 }, (_, i) => ({
  order: i + 1,
  title: `Section ${i + 1}`,
  content: '',
  active: true,
}));

// Helpers
function getCategories() { return categories; }
function getCategoryById(id) { return categories.find((c) => c._id === id) || null; }
function getIdioms() { return idioms; }
function getPosts() { return posts; }
function getHomeSections() { return homeSections; }

function searchIdioms(q = '', params = {}) {
  const query = String(q || '').trim().toLowerCase();
  const { category, difficulty, sort = 'popularity' } = params || {};
  let out = idioms.filter((i) => {
    const matchTitle = (i.title || '').toLowerCase().includes(query);
    const matchPhrase = (i.phrase || '').toLowerCase().includes(query);
    const catOk = category ? i.category === category : true;
    const diffOk = difficulty ? String(i.difficulty).toLowerCase() === String(difficulty).toLowerCase() : true;
    return (matchTitle || matchPhrase) && catOk && diffOk;
  });
  const sorters = {
    popularity: (a, b) => (b.popularity || 0) - (a.popularity || 0),
    title: (a, b) => String(a.title).localeCompare(String(b.title)),
    difficulty: (a, b) => String(a.difficulty).localeCompare(String(b.difficulty)),
  };
  out = out.sort(sorters[sort] || sorters.popularity);
  return out;
}

module.exports = {
  getCategories,
  getCategoryById,
  getIdioms,
  getPosts,
  getHomeSections,
  searchIdioms,
};