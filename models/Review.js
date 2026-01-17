const mongoose = require('mongoose');

const reviewSchema = mongoose.Schema({
    studentName: {
        type: String,
        required: true
    },
    rating:{
        type: Number,
        min: 1,
        max: 5
    },
    comment: String
});

const Review = mongoose.model("Review", reviewSchema);

module.exports = Review;