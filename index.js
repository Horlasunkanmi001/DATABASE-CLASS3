const express = require('express')
const app = express()
const port = 5500;
const mongoose = require('mongoose');
const userModel = require('./models/user.model');
const dbURL = 'mongodb+srv://yusufabdulgafar18_db_user:hayobami7@second-class.rpvjwkn.mongodb.net/?appName=Second-Class'

app.set('view engine', 'ejs')
app.use(express.urlencoded({ extended: true}))
app.use(express.json())

app.get('/form', (req, res) => {
    res.render('form')
})

app.post('/submit', (req, res) => {
    // console.log(req.body);
    const { firstName, lastName, email, password } = req.body;

    const newStudent = new userModel(req.body)

    newStudent.save().then((result) => {
        console.log(result);
    }).catch((err) => {
        console.log(err);
    })
    res.render('submit')
})

mongoose.connect(dbURL, {dbName: 'users'}).then(()=>{
    console.log('Mpngodb connected');
}).catch((err) => {
    console.log(err);
})

app.listen(port, () => {
    console.log('Server is running on 5500');
})