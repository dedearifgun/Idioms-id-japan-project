require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const connectDB = require('../config/db');
const User = require('../models/userModel');
const Category = require('../models/categoryModel');
const Idiom = require('../models/idiomModel');
const QuizQuestion = require('../models/quizModel');

const seed = async () => {
  try {
    await connectDB();

    console.log('Clearing existing data...');
    await Promise.all([
      User.deleteMany({}),
      Category.deleteMany({}),
      Idiom.deleteMany({}),
      QuizQuestion.deleteMany({}),
    ]);

    const adminEmail = process.env.ADMIN_EMAIL || 'admin@example.com';
    const adminPassword = process.env.ADMIN_PASSWORD || 'admin123';
    const adminHash = await bcrypt.hash(adminPassword, 10);
    const adminUser = await User.create({
      name: 'admin',
      email: adminEmail.toLowerCase(),
      passwordHash: adminHash,
      role: 'admin',
    });
    console.log('Admin user created:', adminUser.email);

    const categoriesData = [
      { name: 'General', description: 'Common expressions', color: '#4F46E5', icon: 'book' },
      { name: 'Animals', description: 'Animal-related idioms', color: '#16A34A', icon: 'paw' },
      { name: 'Food', description: 'Food-related idioms', color: '#EA580C', icon: 'utensils' },
      { name: 'Weather', description: 'Weather and nature', color: '#0EA5E9', icon: 'cloud' },
      { name: 'Business', description: 'Work and business', color: '#9333EA', icon: 'briefcase' },
    ];
    const categories = await Category.insertMany(categoriesData);
    const categoryMap = Object.fromEntries(categories.map(c => [c.name, c]));
    console.log(`Inserted ${categories.length} categories.`);

    const idiomsData = [
      {
        title: 'Break the ice',
        meaning: 'To initiate conversation in a social setting',
        examples: ['I told a joke to break the ice at the meeting.'],
        category: categoryMap['General']._id,
        difficulty: 'easy',
        popularity: 85,
        tags: ['social', 'conversation'],
      },
      {
        title: 'Let the cat out of the bag',
        meaning: 'To reveal a secret carelessly',
        examples: ['He let the cat out of the bag about the surprise party.'],
        category: categoryMap['Animals']._id,
        difficulty: 'medium',
        popularity: 78,
        tags: ['secret', 'animals'],
      },
      {
        title: 'Bring home the bacon',
        meaning: 'To earn money to support a family',
        examples: ['She brings home the bacon while he studies.'],
        category: categoryMap['Food']._id,
        difficulty: 'medium',
        popularity: 70,
        tags: ['income', 'work'],
      },
      {
        title: 'Under the weather',
        meaning: 'Feeling ill or unwell',
        examples: ['I am feeling a bit under the weather today.'],
        category: categoryMap['Weather']._id,
        difficulty: 'easy',
        popularity: 90,
        tags: ['health', 'weather'],
      },
      {
        title: 'Back to the drawing board',
        meaning: 'To start again after a failure',
        examples: ['The proposal was rejected; back to the drawing board.'],
        category: categoryMap['Business']._id,
        difficulty: 'medium',
        popularity: 65,
        tags: ['work', 'retry'],
      },
    ];
    const idioms = await Idiom.insertMany(idiomsData);
    const idiomMap = Object.fromEntries(idioms.map(i => [i.title, i]));
    console.log(`Inserted ${idioms.length} idioms.`);

    const quizzesData = [
      {
        question: "What does 'break the ice' mean?",
        options: [
          'To begin conversation in a social situation',
          'To stop talking abruptly',
          'To insult someone',
        ],
        correctIndex: 0,
        explanation: 'It refers to easing social tension and getting conversation started.',
        difficulty: 'easy',
        category: categoryMap['General']._id,
        idiom: idiomMap['Break the ice']._id,
      },
      {
        question: "What is 'under the weather'?",
        options: ['Feeling sad', 'Feeling ill', 'Feeling excited'],
        correctIndex: 1,
        explanation: 'It means to feel sick or unwell.',
        difficulty: 'easy',
        category: categoryMap['Weather']._id,
        idiom: idiomMap['Under the weather']._id,
      },
    ];
    const quizzes = await QuizQuestion.insertMany(quizzesData);
    console.log(`Inserted ${quizzes.length} quiz questions.`);

    console.log('Seeding completed successfully.');
    await mongoose.connection.close();
    process.exit(0);
  } catch (err) {
    console.error('Seeding failed:', err);
    process.exit(1);
  }
};

seed();