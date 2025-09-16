const db = require("../config/database");

exports.createApplication = (application, callback) => {
  const { job_id, seeker_id, resume_id, cover_letter, status } = application;
  const query = `INSERT INTO applications (job_id, seeker_id, resume_id, cover_letter, status) VALUES (?, ?, ?, ?, ?)`;
  db.run(query, [job_id, seeker_id, resume_id, cover_letter, status || 'applied'], function (err) {
    callback(err, this?.lastID);
  });
};

exports.getApplicationsBySeekerId = (seeker_id, callback) => {
  db.all(`SELECT * FROM applications WHERE seeker_id = ?`, [seeker_id], callback);
};

exports.getApplicationsByJobId = (job_id, callback) => {
  db.all(`SELECT * FROM applications WHERE job_id = ?`, [job_id], callback);
};
