const fs = require('fs');
const pdfParse = require('pdf-parse');
module.exports = {
  parseResume: async (filePath) => {
    const dataBuffer = fs.readFileSync(filePath);
    const data = await pdfParse(dataBuffer);

    // Very basic parsing logic
    const text = data.text;
    const skills = [];
    const experience = 'Unknown';
    const education = 'Unknown';

    // Example: extract skills using regex
    const skillMatches = text.match(/(Node\.js|React|MongoDB|AWS|Docker)/gi);
    if (skillMatches) skills.push(...skillMatches);

    return { skills, experience, education };
  }
};
