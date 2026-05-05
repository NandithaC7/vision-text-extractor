const express = require("express");
const multer = require("multer");
const Tesseract = require("tesseract.js");

const app = express();
const upload = multer({ dest: "uploads/" });

const cors = require("cors");
app.use(cors());

app.post("/extract-text", upload.single("image"), async (req, res) => {
  try {
    const result = await Tesseract.recognize(
      req.file.path,
      "eng",
      { logger: m => console.log(m) }
    );

    res.json({
      text: result.data.text
    });

  } catch (err) {
    res.status(500).json({ error: "OCR failed" });
  }
});

app.listen(3000, () => console.log("Server running"));