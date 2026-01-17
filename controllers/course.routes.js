const { render } = require("ejs");
const Course = require("../models/Course");
const Instructor = require("../models/Instructor");
const Review = require("../models/Review");

const router = require("express").Router();

router.get("/", async (req, res) => {
  try {
    const allCourses = await Course.find().populate("instructor");
    res.render("courses-all.ejs", { allCourses: allCourses });
  } catch (error) {
    console.log(error);
  }
});

router.get("/new", async (req, res) => {
  const allInstructors = await Instructor.find();
  res.render("course-new.ejs", { allInstructors: allInstructors });
});

router.post("/", async (req, res) => {
  const allCourses = await Course.create(req.body);
  res.redirect("/courses");
});

router.get("/:id", async (req, res) => {
  const foundCourse = await Course.findById(req.params.id).populate(
    "instructor",
  );
  res.render("course-details.ejs", { foundCourse: foundCourse });
});

router.get("/update/:id", async (req, res) => {
  const foundCourse = await Course.findById(req.params.id).populate(
    "instructor",
  );
  console.log(foundCourse.instructor._id);

  const allInstructors = await Instructor.find();
  res.render("course-update.ejs", {
    allInstructors: allInstructors,
    foundCourse: foundCourse,
  });
});

router.post("/update/:id", async (req, res) => {
  const updatedCourse = await Course.findByIdAndUpdate(req.params.id, req.body);
  res.redirect(`/courses/${req.params.id}`);
});

router.post("/delete/:id", async (req, res) => {
  const deletedCourse = await Course.findByIdAndDelete(req.params.id);
  res.redirect("/courses");
});

router.get("/:id/reviews", async (req, res) => {
  const foundCourse = await Course.findById(req.params.id).populate("reviews");
  res.render("course-reviews.ejs", { foundCourse: foundCourse });
});

router.post("/:id/reviews", async (req, res) => {
  try {
    const newReview = await Review.create(req.body);

    const updatedCourse = await Course.findByIdAndUpdate(req.params.id, {
      $push: { reviews: newReview._id },
    });
    res.redirect(`/courses/${req.params.id}/reviews`);
  } catch (error) {
    console.log(error);
  }
});

module.exports = router;
