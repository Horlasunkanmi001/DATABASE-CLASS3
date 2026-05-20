const mongoose = require('mongoose')


const userSchema = mongoose.Schema({
    firstname: { type: String, require: true, trim: true},
    lastname: { type: String, require: true, trim: true},
    email: { type: String, require: true, unique: true, trim: true},
    password: { type: String, require: true},
});

const userModel = mongoose.model('students', userSchema);

module.exports = userModel;