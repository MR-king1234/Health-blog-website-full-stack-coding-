require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./server/models/user');

async function seedAdmin() {
    await mongoose.connect(process.env.MONGODB_URI);

    await User.insertMany([
        {
            username: 'adminemail',
            password: 'PASSWORD'
        }
    ])

    console.log('admin added')
    await mongoose.disconnect();
}

seedAdmin();