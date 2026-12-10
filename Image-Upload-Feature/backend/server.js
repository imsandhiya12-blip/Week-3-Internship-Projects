
const express = require("express");
const multer = require("multer");
const cors = require("cors");
const path = require("path");

const app = express();

app.use(cors());
app.use(express.json());

// Make uploaded images accessible
app.use("/uploads", express.static("uploads"));

// Create upload folder storage settings
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "uploads/");
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});

const upload = multer({ storage });

// Image upload API
app.post("/api/upload", upload.single("image"), (req, res) => {
    if (!req.file) {
        return res.status(400).json({ message: "Please select an image" });
    }

    res.json({
        message: "Image uploaded successfully",
        imageUrl: `http://localhost:5005/uploads/${req.file.filename}`
    });
});

app.get("/", (req, res) => {
    res.send("Image Upload API is Running!");
});

app.listen(5005, () => {
    console.log("Server running on http://localhost:5005");
});
