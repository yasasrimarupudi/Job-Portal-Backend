const db = require('../config/database');

exports.saveJob = (req, res) => {
  const userId = req.user.id;
  const jobId = req.params.jobId;

  const sql = `INSERT INTO saved_jobs (seeker_id, job_id) VALUES (?, ?)`;
  db.run(sql, [userId, jobId], function(err) {
    if (err) return res.status(500).json({ success: false, message: 'Database error', error: err.message });
    res.json({ success: true, message: 'Job saved successfully', savedJobId: this.lastID });
  });
};

exports.getSavedJobs = (req, res) => {
  const userId = req.user.id;
  const sql = `SELECT sj.*, j.title, j.location
               FROM saved_jobs sj
               JOIN jobs j ON sj.job_id = j.id
               WHERE sj.seeker_id = ?`;
  db.all(sql, [userId], (err, rows) => {
    if (err) return res.status(500).json({ success: false, message: 'Database error', error: err.message });
    res.json({ success: true, total: rows.length, savedJobs: rows });
  });
};

exports.removeSavedJob = (req, res) => {
  const userId = req.user.id;
  const jobId = req.params.jobId;

  const sql = `DELETE FROM saved_jobs WHERE seeker_id = ? AND job_id = ?`;
  db.run(sql, [userId, jobId], function(err) {
    if (err) return res.status(500).json({ success: false, message: 'Database error', error: err.message });
    res.json({ success: true, message: 'Saved job removed' });
  });
};
