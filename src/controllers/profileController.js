const JobSeeker = require('../models/jobSeeker');
const Resume = require('../models/resume');
const Skill = require('../models/skill');
const db = require('../config/database'); // Make sure you have this database module

// Get profile
exports.getProfile = (req, res) => {
  const userId = req.user.id;

  JobSeeker.getProfileByUserId(userId, (err, profile) => {
    if (err) return res.status(500).json({ success: false, message: 'Failed to fetch profile' });

    Skill.getSkillsBySeekerId(profile.id, (err, skills) => {
      profile.skills = skills;
      res.json({ success: true, profile });
    });
  });
};

// Update profile
exports.updateProfile = (req, res) => {
  res.json({ success: true, message: 'Profile updated' });
};

// Upload resume
exports.uploadResume = (req, res) => {
  const userId = req.user.id;
  const { resumeFile, resumeName, isPrimary } = req.body;

  const filePath = `resumes/${resumeName}`;

  Resume.addResume({ seeker_id: userId, file_name: resumeName, file_path: filePath, is_primary: isPrimary }, (err, resumeId) => {
    if (err) return res.status(500).json({ success: false, message: 'Failed to upload resume' });
    res.json({ success: true, message: 'Resume uploaded successfully', resumeId, parsedData: {} });
  });
};

// Add experience
exports.addExperience = (req, res) => {
  const userId = req.user.id;
  const { company, title, years, months, description } = req.body;

  if (!company || !title) {
    return res.status(400).json({ success: false, message: 'Company and title are required' });
  }

  const sql = `INSERT INTO experiences (user_id, company, title, years, months, description)
               VALUES (?, ?, ?, ?, ?, ?)`;

  db.run(sql, [userId, company, title, years || 0, months || 0, description || ''], function (err) {
    if (err) return res.status(500).json({ success: false, message: 'Database error', error: err.message });
    res.json({ success: true, experienceId: this.lastID });
  });
};

// Get experience by ID
exports.getExperienceById = (req, res) => {
  const experienceId = req.params.id;

  const sql = `SELECT * FROM experiences WHERE id = ?`;
  db.get(sql, [experienceId], (err, row) => {
    if (err) return res.status(500).json({ success: false, message: 'Database error', error: err.message });
    if (!row) return res.status(404).json({ success: false, message: 'Experience not found' });
    res.json({ success: true, experience: row });
  });
};

// Delete experience by ID
exports.deleteExperienceById = (req, res) => {
  const experienceId = req.params.id;

  const sql = `DELETE FROM experiences WHERE id = ?`;
  db.run(sql, [experienceId], function (err) {
    if (err) return res.status(500).json({ success: false, message: 'Database error', error: err.message });
    if (this.changes === 0) return res.status(404).json({ success: false, message: 'Experience not found' });
    res.json({ success: true, message: 'Experience deleted successfully' });
  });
};
