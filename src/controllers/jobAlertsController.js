const db = require('../config/database');

exports.createJobAlert = (req, res) => {
  const userId = req.user.id;
  const { keywords, location, frequency } = req.body;

  const sql = `INSERT INTO job_alerts (seeker_id, keywords, location, frequency) VALUES (?, ?, ?, ?)`;
  db.run(sql, [userId, keywords, location, frequency], function(err) {
    if (err) return res.status(500).json({ success: false, message: 'Database error', error: err.message });
    res.json({ success: true, message: 'Job alert created', alertId: this.lastID });
  });
};

exports.getJobAlerts = (req, res) => {
  const userId = req.user.id;
  const sql = `SELECT * FROM job_alerts WHERE seeker_id = ?`;
  db.all(sql, [userId], (err, rows) => {
    if (err) return res.status(500).json({ success: false, message: 'Database error', error: err.message });
    res.json({ success: true, total: rows.length, alerts: rows });
  });
};
