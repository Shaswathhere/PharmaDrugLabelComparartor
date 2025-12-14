const express = require('express');
const multer = require('multer');
const fs = require('fs');
const { fileToBase64 } = require('./fileToBase64');
const { analyzeLabels } = require('./geminiService');

const router = express.Router();
const upload = multer({ dest: 'uploads/' });

router.post(
  '/compare',
  upload.fields([
    { name: 'labelA', maxCount: 1 },
    { name: 'labelB', maxCount: 1 }
  ]),
  async (req, res) => {
    try {
      const fileAPath = req.files.labelA[0].path;
      const fileBPath = req.files.labelB[0].path;

      const fileABase64 = fileToBase64(fileAPath);
      const fileBBase64 = fileToBase64(fileBPath);

      const result = await analyzeLabels(fileABase64, fileBBase64);

      // cleanup
      fs.unlinkSync(fileAPath);
      fs.unlinkSync(fileBPath);

      res.json(result);
    } catch (err) {
      console.error(err);
      res.status(500).json({
        error: 'Label comparison failed',
        message: err.message
      });
    }
  }
);

module.exports = router;
