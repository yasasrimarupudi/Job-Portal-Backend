const db = require('../config/database');

exports.createProfile = (profile, callback) => {
  const { user_id, profile_headline, work_status, experience_years, experience_months, current_location, expected_salary, notice_period } = profile;
  const query = `INSERT INTO job_seekers 
    (user_id, profile_headline, work_status, experience_years, experience_months, current_location, expected_salary, notice_period) 
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)`;

  db.run(query, [user_id, profile_headline, work_status, experience_years, experience_months, current_location, expected_salary, notice_period], function(err) {
    if (err) console.error("DB insert error (job_seekers):", err);
    callback(err, this?.lastID);
  });
};

exports.getProfileByUserId = (user_id, callback) => {
  db.get('SELECT * FROM job_seekers WHERE user_id = ?', [user_id], callback);
};
