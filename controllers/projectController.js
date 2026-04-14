const Project = require("../models/Project");

// ================= GET ALL =================
const getProjects = async (req, res) => {
  try {
    const projects = await Project.find().sort({ createdAt: -1 });
    res.json(projects);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch projects" });
  }
};

// ================= GET SINGLE =================
const getSingleProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    res.json(project);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch project" });
  }
};

// ================= CREATE =================
const createProject = async (req, res) => {
  try {
    const {
      title,
      description,
      shortDescription,
      category,
      year,
      tech,
      liveLink,
      longDescription,
      result,
    } = req.body;

    const images = req.files
      ? req.files.map((file) => ({
          url: file.path,          // ✅ cloudinary url
          public_id: file.filename, // ✅ cloudinary id
        }))
      : [];

    const project = new Project({
      title,
      description,
      shortDescription,
      category,
      year,
      images,
      tech: tech ? JSON.parse(tech) : [],
      liveLink,
      longDescription,
      result,
    });

    await project.save();

    res.status(201).json(project);
  } catch (error) {
    console.error("Error creating project:", error);
    res.status(500).json({
      message: "Failed to create project",
      error: error.message,
    });
  }
};

// ================= UPDATE =================
const updateProject = async (req, res) => {
  try {
    const {
      title,
      description,
      shortDescription,
      category,
      year,
      tech,
      liveLink,
      longDescription,
      result,
    } = req.body;

    const project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    // Basic fields
    project.title = title ?? project.title;
    project.description = description ?? project.description;
    project.shortDescription =
      shortDescription ?? project.shortDescription;
    project.category = category ?? project.category;
    project.year = year ?? project.year;
    project.liveLink = liveLink ?? project.liveLink;
    project.longDescription =
      longDescription ?? project.longDescription;
    project.result = result ?? project.result;

    if (tech !== undefined) {
      project.tech = tech ? JSON.parse(tech) : [];
    }

    // ================= IMAGE UPDATE =================
    if (req.body.existingImages) {
      let existingImages = JSON.parse(req.body.existingImages);

      if (req.files && req.files.length > 0) {
        const fileIndexes = Array.isArray(req.body.imageIndexes)
          ? req.body.imageIndexes.map(Number)
          : req.body.imageIndexes !== undefined
          ? [Number(req.body.imageIndexes)]
          : [];

        req.files.forEach((file, idx) => {
          const newImage = {
            url: file.path,
            public_id: file.filename,
          };

          const position = fileIndexes[idx];

          if (
            !Number.isNaN(position) &&
            position >= 0 &&
            position < existingImages.length
          ) {
            existingImages[position] = newImage;
          } else {
            existingImages.push(newImage);
          }
        });
      }

      project.images = existingImages.filter(Boolean);
    } else if (req.files && req.files.length > 0) {
      project.images = req.files.map((file) => ({
        url: file.path,
        public_id: file.filename,
      }));
    }

    const updatedProject = await project.save();
    res.json(updatedProject);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to update project" });
  }
};

// ================= DELETE =================
const deleteProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    await project.deleteOne();

    res.json({ message: "Project deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to delete project" });
  }
};

module.exports = {
  getProjects,
  getSingleProject,
  createProject,
  updateProject,
  deleteProject,
};