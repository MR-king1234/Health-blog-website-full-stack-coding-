require('dotenv').config();
const mongoose = require('mongoose');
const Post = require('../server/models/Post');

async function seed() {
    await mongoose.connect(process.env.MONGODB_URI);
    

    await Post.insertMany([
            {
            title: '5 Simple Habits for Better Sleep',
            image: '/img/group-healthcare-workers-greeting-financial-advisor-meeting-office-focus-is-young-doctor.jpg',
            description: 'Small changes to your evening routine.',
            body: 'Full article text goes here...'
            },
            {
            title: 'A Beginner\'s Guide to Balanced Eating',
            image: '/img/group-healthcare-workers-greeting-financial-advisor-meeting-office-focus-is-young-doctor.jpg',
            description: 'What a balanced plate looks like.',
            body: 'Full article text goes here...'
            }
    ])
     await mongoose.disconnect();
}

seed()