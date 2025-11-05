import express from "express";
import cors from "cors";
import multer from "multer";
import path from "path";
import fs from "fs";



const app = express();
app.use(cors());
app.use(express.json());

const upload = multer({ dest: "uploads/" });

import { execSync } from "child_process";

app.post("/upload", upload.single("video"), async (req, res) => {
  if (!req.file) return res.status(400).json({ message: "No file uploaded" });

  const inputPath = req.file.path;
  const baseName = path.basename(inputPath, path.extname(inputPath));
  const outputDir = path.dirname(inputPath); // same folder as uploaded file
  const outputTxtPath = path.join(outputDir, `${baseName}.txt`);
  console.log(outputTxtPath);
  console.log(outputDir)
   console.log(outputTxtPath);
  console.log(inputPath)
  try {
    // Ensure uploads folder exists
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }


 
    // Run Whisper (Python) locally to transcribe
    execSync(`whisper "${inputPath}" --model base --output_format txt`, {
      stdio: "inherit",
    });

    // // Read generated text file
    // const transcript = fs.readFileSync(inputPath, "utf-8");
    

    res.json({
      message: "✅ Transcription completed successfully!"
      
    });
    
  } catch (error) {
    console.error("❌ Transcription error:", error);
    res.status(500).json({ message: "Error transcribing video" });
  }
});





// Serve files in uploads folder (so you can access the audio by URL)
app.use("/uploads", express.static("uploads"));

// Start server
const PORT = 5000;
app.listen(PORT, () =>
  console.log(`✅ Server running on http://localhost:${PORT}`)
);
