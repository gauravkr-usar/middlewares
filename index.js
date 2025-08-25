const express = require('express');
const app = express();

const { adminAuth } = require('./middleWares/adminAuth');
const { userAuth } = require('./middleWares/userAuth');

app.use(express.json());

// Admin route
app.get('/admin', adminAuth, (req, res) => {
    res.send("✅ Admin route accessed successfully");
});

// User route
app.get('/user', userAuth, (req, res) => {
    res.send("✅ User route accessed successfully");
});

app.listen(3000, () => console.log('🚀 Server is running on port 3000'));
