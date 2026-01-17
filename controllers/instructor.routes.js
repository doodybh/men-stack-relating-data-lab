const router = require("express").Router();

const Instructor = require("../models/Instructor");

router.get("/new", (req, res) => res.render("instructor-new.ejs"));

router.post("/", async (req, res) => {
  const createdInstructor = await Instructor.create(req.body);
  res.redirect("/instructors");
});

router.get("/", async (req, res) => {
  const allInstructors = await Instructor.find();
  res.render("instructors-all.ejs", { allInstructors: allInstructors });
});

router.get("/:id", async (req, res) => {
  try {
    const foundInstructor = await Instructor.findById(req.params.id);
    res.render("instructor-details.ejs", { foundInstructor: foundInstructor });
  } catch (error) {
    console.log(error);
  }
});

router.get("/update/:id", async (req, res) => {
  const foundInstructor = await Instructor.findById(req.params.id);
  res.render("instructor-update.ejs", { foundInstructor: foundInstructor });
});

router.post("/update/:id", async (req, res) => {
  const updatedInstructor = await Instructor.findByIdAndUpdate(req.params.id, req.body);
  res.redirect(`/instructors/${req.params.id}`);
});

router.post("/delete/:id", async (req,res) => {
  const deletedInstructor = await Instructor.findByIdAndDelete(req.params.id);
  res.redirect("/instructors")
})
module.exports = router;
