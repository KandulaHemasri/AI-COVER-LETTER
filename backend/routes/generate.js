import express from "express";
import { generateCoverLetter } from "../utils/gemini.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const letter = await generateCoverLetter(req.body);
    res.json({ letter });
  } catch (err) {
    res.status(500).json({ error: "AI generation failed" });
  }
});

export default router;






// import express from "express";
// import multer from "multer";
// import { generateCoverLetter } from "../utils/gemini.js";
// import * as pdfParser from "../utils/pdf.js";

// const { parsePDF } = pdfParser;

// const router = express.Router();
// const upload = multer();

// router.post("/", upload.single("resume"), async (req, res) => {
//   try {
//     if (!req.file) {
//       return res.status(400).json({ error: "Resume file missing" });
//     }

//     const resumeText = await parsePDF(req.file.buffer);

//     const letter = await generateCoverLetter({
//       ...req.body,
//       resumeText
//     });

//     res.json({ letter });
//   } catch (error) {
//     console.error("Generate error:", error);
//     res.status(500).json({ error: "AI generation failed" });
//   }
// });

// export default router;

