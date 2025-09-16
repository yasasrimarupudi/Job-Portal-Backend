const db = require('../config/database');

module.exports = {
  createJob: (req, res) => {
    res.json({ success: true, message: 'Job created (dummy)' });
  },

  getPostedJobs: (req, res) => {
    res.json({ success: true, jobs: [] });
  },

  getJobApplications: (req, res) => {
    res.json({ success: true, applications: [] });
  },

  updateApplicationStatus: (req, res) => {
    res.json({ success: true, message: 'Application status updated' });
  },

  searchCandidates: (req, res) => {
    const { skills, experience } = req.query;

    if (!skills) return res.status(400).json({ success: false, message: 'Skills required' });

    const skillList = skills.split(',').map(s => s.trim());

    let sql = `
      SELECT js.id, u.name, js.profile_headline, js.experience_years, js.current_location
      FROM job_seekers js
      JOIN users u ON js.user_id = u.id
      LEFT JOIN seeker_skills ss ON js.id = ss.seeker_id
      LEFT JOIN skills s ON ss.skill_id = s.id
      WHERE s.name IN (${skillList.map(() => '?').join(',')})
    `;

    const params = [...skillList];

    if (experience) {
      sql += ` AND js.experience_years >= ?`;
      params.push(experience);
    }

    sql += ` GROUP BY js.id`;

    db.all(sql, params, (err, rows) => {
      if (err) return res.status(500).json({ success: false, message: 'Database error', error: err.message });
      res.json({ success: true, totalCandidates: rows.length, candidates: rows });
    });
  }
};
