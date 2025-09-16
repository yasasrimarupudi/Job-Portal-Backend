const db = require("../config/database");

exports.addResume = (resume, callback) => {
  const { seeker_id, file_name, file_path, is_primary } = resume;
  const query = `INSERT INTO resumes (seeker_id, file_name, file_path, is_primary) VALUES (?, ?, ?, ?)`;
  db.run(query, [seeker_id, file_name, file_path, is_primary || 0], function (err) {
    callback(err, this?.lastID);
  });
};

exports.getResumesBySeekerId = (seeker_id, callback) => {
  db.all(`SELECT * FROM resumes WHERE seeker_id = ?`, [seeker_id], callback);
};

exports.getPrimaryResume = (seeker_id, callback) => {
  db.get(`SELECT * FROM resumes WHERE seeker_id = ? AND is_primary = 1`, [seeker_id], callback);
};
