// ================= DASHBOARD STATS =================
const Project = require("../models/Project");
const Service = require("../models/service");
const Contact = require("../models/contact");

exports.getDashboardStats = async (req, res) => {
  try {
    const totalProjects = await Project.countDocuments();
    const totalServices = await Service.countDocuments();
    const totalContacts = await Contact.countDocuments();

    res.json({
      totalProjects,
      totalServices,
      totalContacts,
    });
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch stats" });
  }
};