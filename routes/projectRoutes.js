// ======================= routes/projectRoutes.js =======================
const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const upload = require("../middleware/upload");
const { deleteProject } = require("../controllers/projectController");    
const {
  getProjects,
  getSingleProject,
  createProject,
  updateProject,
} = require("../controllers/projectController");

router.get("/", getProjects);
router.get("/:id", getSingleProject);
router.post("/", auth, upload.array("images", 4), createProject);
router.patch("/:id", auth, upload.array("images", 4), updateProject);
router.delete("/:id", auth, deleteProject);                  

module.exports = router;
