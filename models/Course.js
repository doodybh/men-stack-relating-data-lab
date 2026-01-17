const mongoose = require("mongoose");
const Review = require("./Review");

const courseSchema = mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: String,
  price: Number,
  instructor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Instructor",
  },
  reviews: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Review",
    },
  ],
});

const Course = mongoose.model("Course", courseSchema);

module.exports = Course;
