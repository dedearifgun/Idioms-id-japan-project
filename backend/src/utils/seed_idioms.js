require('dotenv').config();
const mongoose = require('mongoose');

const connectDB = require('../config/db');
const Category = require('../models/categoryModel');
const Idiom = require('../models/idiomModel');

async function ensureCategories() {
  const defaults = [
    { name: 'General', description: 'Common expressions', color: '#4F46E5', icon: 'book' },
    { name: 'Animals', description: 'Animal-related idioms', color: '#16A34A', icon: 'paw' },
    { name: 'Food', description: 'Food-related idioms', color: '#EA580C', icon: 'utensils' },
    { name: 'Weather', description: 'Weather and nature', color: '#0EA5E9', icon: 'cloud' },
    { name: 'Business', description: 'Work and business', color: '#9333EA', icon: 'briefcase' },
  ];
  const existing = await Category.find().lean();
  if (existing.length === 0) {
    await Category.insertMany(defaults);
  }
  const cats = await Category.find().lean();
  return Object.fromEntries(cats.map(c => [c.name, c]));
}

async function upsertIdioms(categoryMap) {
  const data = [
    {
      title: 'Break the ice',
      meaning: 'To initiate conversation or make a situation less awkward.',
      examples: [
        'She told a funny story to break the ice at the meeting.',
        'The host played a quick game to break the ice.',
        'I asked about weekend plans to break the ice with the new team.',
        'A compliment can help break the ice in small talk.'
      ],
      category: categoryMap['General']?._id,
      difficulty: 'easy',
      popularity: 85,
      tags: ['social', 'conversation']
    },
    {
      title: 'Once in a blue moon',
      meaning: 'Something that happens very rarely.',
      examples: [
        'We go out for a fancy dinner once in a blue moon.',
        'He visits his hometown once in a blue moon.',
        'That old train passes through here once in a blue moon.',
        'She buys designer shoes once in a blue moon.'
      ],
      category: categoryMap['General']?._id,
      difficulty: 'easy',
      popularity: 72,
      tags: ['rarity']
    },
    {
      title: 'Hit the nail on the head',
      meaning: 'To describe exactly what is causing a situation or problem.',
      examples: [
        'Your analysis really hit the nail on the head.',
        'When she said we need clearer goals, she hit the nail on the head.',
        'His comment about communication gaps hit the nail on the head.',
        'The report hits the nail on the head about our budget issues.'
      ],
      category: categoryMap['Business']?._id || categoryMap['General']?._id,
      difficulty: 'medium',
      popularity: 68,
      tags: ['accuracy']
    },
    {
      title: 'Cost an arm and a leg',
      meaning: 'To be very expensive.',
      examples: [
        'That new smartphone costs an arm and a leg.',
        'The concert tickets cost an arm and a leg this year.',
        'Repairs for the vintage car cost an arm and a leg.',
        'Eating at that restaurant would cost an arm and a leg.'
      ],
      category: categoryMap['Business']?._id || categoryMap['General']?._id,
      difficulty: 'medium',
      popularity: 74,
      tags: ['money','expense']
    },
    {
      title: 'Bite the bullet',
      meaning: 'To face a difficult or unpleasant situation bravely.',
      examples: [
        'I decided to bite the bullet and ask for feedback.',
        'He bit the bullet and paid the overdue fees.',
        'We’ll bite the bullet and rewrite the module from scratch.',
        'She bit the bullet and told her manager the truth.'
      ],
      category: categoryMap['General']?._id,
      difficulty: 'medium',
      popularity: 69,
      tags: ['courage']
    },
    {
      title: 'Let the cat out of the bag',
      meaning: 'To reveal a secret, often unintentionally.',
      examples: [
        'He let the cat out of the bag about the surprise party.',
        'Don’t let the cat out of the bag before the announcement.',
        'She accidentally let the cat out of the bag in the meeting.',
        'The memo let the cat out of the bag too early.'
      ],
      category: categoryMap['Animals']?._id,
      difficulty: 'medium',
      popularity: 78,
      tags: ['secret','animals']
    },
    {
      title: 'Under the weather',
      meaning: 'Feeling ill or unwell.',
      examples: [
        'I’m feeling under the weather today, so I’ll rest.',
        'She looked under the weather during the lecture.',
        'He’s under the weather and working from home.',
        'We canceled the trip because we were under the weather.'
      ],
      category: categoryMap['Weather']?._id,
      difficulty: 'easy',
      popularity: 90,
      tags: ['health','weather']
    },
    {
      title: 'Cut corners',
      meaning: 'To save time or money in a way that hurts quality.',
      examples: [
        'Don’t cut corners on security tests.',
        'The builder cut corners and the wall cracked.',
        'We can’t cut corners with client data.',
        'They cut corners and shipped with missing features.'
      ],
      category: categoryMap['Business']?._id,
      difficulty: 'medium',
      popularity: 64,
      tags: ['quality','shortcuts']
    },
    {
      title: 'Back to square one',
      meaning: 'To start again from the beginning after a failure.',
      examples: [
        'The proposal was rejected, so we’re back to square one.',
        'A bug forced us back to square one on the feature.',
        'After the negotiation fell through, we went back to square one.',
        'We’re back to square one with the design approach.'
      ],
      category: categoryMap['Business']?._id,
      difficulty: 'medium',
      popularity: 61,
      tags: ['restart']
    },
    // (Removed 'Down in the mouth' to keep dataset at 15 items)
    {
      title: 'Bring home the bacon',
      meaning: 'To earn money to support the family.',
      examples: [
        'She brings home the bacon while he studies.',
        'He worked overtime to bring home the bacon.',
        'They sell crafts to bring home the bacon.',
        'Freelancing helps her bring home the bacon.'
      ],
      category: categoryMap['Food']?._id,
      difficulty: 'medium',
      popularity: 70,
      tags: ['income','work']
    },
    {
      title: 'Spill the beans',
      meaning: 'To reveal secret information.',
      examples: [
        'She spilled the beans about the contest results.',
        'Don’t spill the beans before the meeting.',
        'He nearly spilled the beans during the interview.',
        'The email accidentally spilled the beans.'
      ],
      category: categoryMap['General']?._id,
      difficulty: 'easy',
      popularity: 67,
      tags: ['secret']
    },
    {
      title: 'Beat around the bush',
      meaning: 'To avoid talking about the main point.',
      examples: [
        'Stop beating around the bush and answer the question.',
        'He beat around the bush in his presentation.',
        'Don’t beat around the bush when giving feedback.',
        'She tends to beat around the bush in meetings.'
      ],
      category: categoryMap['Business']?._id,
      difficulty: 'medium',
      popularity: 63,
      tags: ['communication']
    },
    {
      title: 'Break a leg',
      meaning: 'A way to wish someone good luck, especially before a performance.',
      examples: [
        'Break a leg on your first day!',
        'The director told the cast to break a leg.',
        'Break a leg at the demo tomorrow.',
        'She told him to break a leg before the exam.'
      ],
      category: categoryMap['General']?._id,
      difficulty: 'easy',
      popularity: 76,
      tags: ['luck']
    },
    {
      title: 'Hit the sack',
      meaning: 'To go to bed or sleep.',
      examples: [
        'I’m exhausted, time to hit the sack.',
        'He hit the sack early last night.',
        'We should hit the sack before the long drive.',
        'She hit the sack after finishing the report.'
      ],
      category: categoryMap['General']?._id,
      difficulty: 'easy',
      popularity: 60,
      tags: ['sleep']
    },
    {
      title: 'Piece of cake',
      meaning: 'Something very easy to do.',
      examples: [
        'Fixing that bug was a piece of cake.',
        'The test turned out to be a piece of cake.',
        'Setting up the tool is a piece of cake.',
        'Finding the file was a piece of cake.'
      ],
      category: categoryMap['Food']?._id,
      difficulty: 'easy',
      popularity: 82,
      tags: ['easy']
    }
  ];

  let inserted = 0;
  let updated = 0;
  for (const item of data) {
    const doc = await Idiom.findOneAndUpdate(
      { title: item.title },
      { $set: item },
      { new: true, upsert: true }
    );
    if (doc.createdAt && doc.updatedAt && doc.createdAt.getTime() === doc.updatedAt.getTime()) inserted += 1;
    else updated += 1;
  }
  return { inserted, updated, total: data.length };
}

async function main() {
  try {
    await connectDB();
    const categoryMap = await ensureCategories();
  const result = await upsertIdioms(categoryMap);
    console.log(`Idioms upserted. Inserted: ${result.inserted}, Updated: ${result.updated}, Total: ${result.total}`);
    // Cleanup any extras left from previous seeding runs to keep total at 15
    const removed = await Idiom.deleteMany({ title: { $in: ['Down in the mouth', 'Back to the drawing board'] } });
    if (removed.deletedCount) {
      console.log(`Cleaned up ${removed.deletedCount} extra idiom(s).`);
    }
    await mongoose.connection.close();
    process.exit(0);
  } catch (err) {
    console.error('Seeding idioms failed:', err);
    process.exit(1);
  }
}

main();