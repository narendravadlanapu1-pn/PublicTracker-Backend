const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Models
const Users = require("./models/Users");
const Mla = require("./models/Mla");
const MlaDetails = require("./models/MlaDetails");
const Feedback = require("./models/Feedback");
const multer = require("multer");
const path = require("path");

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});
const upload = multer({ storage });

// MongoDB Connection
mongoose
  .connect("mongodb+srv://vadlanapunarendra9_db_user:cXfMSLg2v771DnMv@mladashboard.jru2xjv.mongodb.net/MlaDashBoard")
  .then(() => console.log("✅ MongoDB Connected Successfully"))
  .catch((err) => console.log("❌ MongoDB Connection Error:", err));


// ===============================
// REGISTER API
// ===============================
app.post("/register", async (req, res) => {
  try {
    const { username, password, confirmPassword } = req.body;

    if (!username || !password || !confirmPassword) {
      return res.status(400).json({ message: "All fields are required" });
    }

    if (password !== confirmPassword) {
      return res.status(400).json({ message: "Passwords do not match" });
    }

    const existingUser = await Users.findOne({ username });

    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const newUser = new Users({ username, password });
    await newUser.save();

    res.status(200).json({ message: "Registration successful" });

  } catch (error) {
    console.error("Register Error:", error);
    res.status(500).json({ message: "Server error" });
  }
});


// ===============================
// LOGIN API
// ===============================
app.post("/login", async (req, res) => {
  try {
    const { username, password } = req.body;

    const user = await Users.findOne({ username });

    if (!user || user.password !== password) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    res.status(200).json({
      message: "Login successful",
      token: "dummy-token-12345"
    });

  } catch (error) {
    console.log("Login Error:", error);
    res.status(500).json({ message: "Server error" });
  }
});


// ===============================
// ADD MLA API
// ===============================
app.post("/mlas", async (req, res) => {
  try {
    const mla = new Mla(req.body);
    await mla.save();
    res.status(201).json({ message: "MLA added successfully", mla });
  } catch (error) {
    console.log("MLA Add Error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

app.get("/mlas", async (req, res) => {
  try {
    const mlas = await Mla.find();
    res.status(200).json(mlas);
  } catch (error) {
    console.log("MLA Fetch Error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

app.get("/mlas/:id", async (req, res) => {
  try {
    const mla = await Mla.findById(req.params.id);
    if (!mla) {
      return res.status(404).json({ message: "MLA not found" });
    }
    res.json(mla);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});
app.get("/mlas/:id/details", async (req, res) => {
  try {
    const details = await MlaDetails.findOne({ mlaId: req.params.id }).populate("mlaId");

    if (!details) {
      return res.status(404).json({ message: "MLA details not found" });
    }

    res.json(details);

  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});


app.post("/mladetails", async (req, res) => {
  try {
    const details = new MlaDetails(req.body);
    await details.save();
    res.status(201).json({ message: "MLA details added successfully", details });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});




app.post("/feedback", upload.single("image"), async (req, res) => {
  try {
    const { name, village, email, mla, project, message } = req.body;
    let imageUrl = null;
    if (req.file) {
      imageUrl = `http://localhost:5000/uploads/${req.file.filename}`;
    }

    const newFeedback = new Feedback({
      name,
      village,
      email,
      mla,
      project,
      message,
      imageUrl,
    });

    await newFeedback.save();
    res.status(201).json({ message: "Feedback submitted successfully", feedback: newFeedback });
  } catch (err) {
    console.error("Feedback Error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

app.get("/feedback", async (req, res) => {
  try {
    const feedbackList = await Feedback.find().sort({ date: -1 });
    res.status(200).json(feedbackList);
  } catch (err) {
    console.error("Fetch Feedback Error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// Serve uploaded images
app.use("/uploads", express.static("uploads"));


app.listen(5000, () => {
  console.log("🚀 Server running at http://localhost:5000");
});
