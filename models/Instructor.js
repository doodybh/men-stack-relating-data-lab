const mongoose = require("mongoose");

const instructorSchema = mongoose.Schema({
    name:{
        type: String,
        required: true
    },
    email:{
        type: String,
        required: true,
        unique: true
    },
    yearsOfExperience: Number
});

const Instructor = mongoose.model("Instructor", instructorSchema);

module.exports = Instructor