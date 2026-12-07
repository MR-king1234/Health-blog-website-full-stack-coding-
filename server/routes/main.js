const express = require('express');
const router = express.Router();
const Post = require('../models/post');
const User = require('../models/User'); 




router.get('', (req, res) => {
    const local = {
        title: "best healthcare blog",
        description: "The world best healthcare blog website"
    };

    try{
        res.render('index', {local});
    }catch(error) {
        console.log(error)
    };
});

router.get('/About', (req, res) => {
    res.render('About');
});

router.get('/Blog', async (req, res) => {
    const local = {
            title: "Blog",
            description: "Guides and tips for healthier everyday living."
        };

    try{
        const posts = await Post.find().sort({ createdAt: -1 });
        res.render('Blog', { local, posts });
    }catch(error){
        console.log(error);
        res.status(500).send('Error: ' + error.message);
    }
    
});

router.get('/contact', (req, res) => {
    res.render('contact');
});



router.get('/post/:id', async (req, res) => {

    try{
        
        const post =  await Post.findById(req.params.id);

        if(!post) {
            return res.status(404).render('404');
        }
        const local = {
            title: post.title,
            description: post.description
        }

        res.render('post', { local, post })
    }catch(error){
        console.log(error)
        return res.status(404).render('404');
    }
})



router.get('/login', async (req, res) => {

    const local = {
        title: "admin login here",
        description: "this is the login page for admin."
    }

    res.render('Admin/login', { local, error: null })

})

// 2. Check the username and password when the form is submitted
router.post('/login', async (req, res) => {

    const username = req.body.username;
    const password = req.body.password;

    const user = await User.findOne({ username });
    
    if( user && password == user.password ) {
        req.session.userId = user._id;
        res.redirect('Admin/dashboard');
    } else {
        res.render('Admin/login', { local: { title: 'Admin login'}, error: 'wrong username or password' })
    }
});

// dashboard route 

router.get('/Admin/dashboard', async (req, res) => {
    const posts = await Post.find().sort({ createdAt: -1 });
    res.render('Admin/dashboard', { local: { title: 'Dashboard' }, posts });
});

// edit post route

router.get('/Admin/edit-post/:id', async (req, res) => {
    const post = await Post.findById(req.params.id);

    res.render('Admin/edit-post', {
        local: { title: 'edit post'},
        action: '/Admin/edit-post/${post._id}',
        post
    })
})

// REDIRECT USER AFTER AM DONE SAVING EDIT 
router.post('/Admin/edit-post/:id', async (req, res) => {
    await Post.findByIdAndUpdate(req.params.id, req.body);
    res.redirect('/Admin/dashboard');
});

// route for the add new post

router.get('/Admin/add-post', async (req, res) => {
    res.render('Admin/add-post', {local: { title: 'add post'}});
})
 
// the post route that saves the new post added from admin

router.post('/Admin/add-post', async (req, res) => {
    await Post.create({
        title: req.body.title,
        image: req.body.image,
        description: req.body.description,
        body: req.body.body
    });
    res.redirect('/Admin/dashboard');
});


// delete post functionality

router.post('/Admin/delete-post/:id', async (req, res) => {
    await Post.findByIdAndDelete(req.params.id);
    res.redirect('/Admin/dashboard');
})

module.exports = router;