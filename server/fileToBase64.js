const fs = require('fs');

const fileToBase64 = (filePath) => {
  const fileBuffer = fs.readFileSync(filePath);
  return fileBuffer.toString('base64');
};

module.exports = { fileToBase64 };
