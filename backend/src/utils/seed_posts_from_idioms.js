require('dotenv').config();
const mongoose = require('mongoose');

const connectDB = require('../config/db');
const Idiom = require('../models/idiomModel');
const Post = require('../models/postModel');
const User = require('../models/userModel');

async function getAdminUser() {
  // Pick any admin user to set as author if available
  const admin = await User.findOne({ role: 'admin' }).lean();
  return admin ? admin._id : undefined;
}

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

async function upsertPostsFromIdioms(authorId) {
  const idioms = await Idiom.find({}).lean();
  let inserted = 0;
  let updated = 0;
  for (const i of idioms) {
    const content = buildHtmlContent(i);
    const tags = Array.isArray(i.tags) ? i.tags : [];
    const doc = await Post.findOneAndUpdate(
      { title: i.title },
      {
        $set: {
          title: i.title,
          content,
          status: 'published',
          author: authorId,
          tags,
          publishedAt: new Date(),
        },
      },
      { new: true, upsert: true }
    );
    if (doc.createdAt && doc.updatedAt && doc.createdAt.getTime() === doc.updatedAt.getTime()) inserted += 1;
    else updated += 1;
  }
  return { inserted, updated, total: idioms.length };
}

async function main() {
  try {
    await connectDB();
    const authorId = await getAdminUser();
    const res = await upsertPostsFromIdioms(authorId);
    console.log(`Posts upserted from idioms. Inserted: ${res.inserted}, Updated: ${res.updated}, Total: ${res.total}`);
    await mongoose.connection.close();
    process.exit(0);
  } catch (err) {
    console.error('Seeding posts from idioms failed:', err);
    process.exit(1);
  }
}

main();