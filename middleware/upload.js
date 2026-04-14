// ======================= middleware/upload.js =======================
const multer = require("multer");
const { CloudinaryStorage } = require("multer-storage-cloudinary");
const cloudinary = require("../config/cloudinary");

// Cloudinary Storage Config
const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: async (req, file) => {
    let resourceType = "image";

    console.log("📦 Incoming file:", file.originalname);
    console.log("📄 MIME type:", file.mimetype);

    // detect video files
    if (file.mimetype.startsWith("video")) {
      resourceType = "video";
    }

    console.log("🎯 Resource Type:", resourceType);

    const publicId = `${Date.now()}-${file.originalname.split(".")[0]}`;

    console.log("☁️ Uploading to Cloudinary...");
    console.log("📁 Folder: projects");
    console.log("🆔 Public ID:", publicId);

    return {
      folder: "projects",
      resource_type: resourceType,
      public_id: publicId,
    };
  },
});

// File Filter
const fileFilter = (req, file, cb) => {
  const allowedTypes = [
    "image/jpeg",
    "image/png",
    "image/webp",
    "video/mp4",
  ];

  if (allowedTypes.includes(file.mimetype)) {
    console.log("✅ File accepted:", file.originalname);
    cb(null, true);
  } else {
    console.log("❌ File rejected:", file.originalname);
    cb(new Error("Unsupported file type"), false);
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 20 * 1024 * 1024, // 20MB
  },
});

// Global middleware wrapper (optional debug)
const uploadWithLogs = (req, res, next) => {
  console.log("🚀 Upload middleware triggered");

  upload.array("images", 4)(req, res, function (err) {
    if (err) {
      console.error("❌ Upload Error:", err.message);
      return res.status(400).json({ error: err.message });
    }

    if (req.files) {
      console.log("✅ Files uploaded successfully:");
      req.files.forEach((file, i) => {
        console.log(`📸 File ${i + 1}:`);
        console.log("   URL:", file.path);
        console.log("   Public ID:", file.filename);
      });
    }

    next();
  });
};

module.exports = upload;