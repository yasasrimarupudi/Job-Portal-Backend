const db = require("../config/database");

exports.createEmployer = (employer, callback) => {
  const { user_id, company_name, recruiter_name, designation, website, verified } = employer;
  const query = `INSERT INTO employers (user_id, company_name, recruiter_name, designation, website, verified) VALUES (?, ?, ?, ?, ?, ?)`;
  db.run(query, [user_id, company_name, recruiter_name, designation, website, verified || 0], function (err) {
    callback(err, this?.lastID);
  });
};

exports.getEmployerByUserId = (user_id, callback) => {
  db.get(`SELECT * FROM employers WHERE user_id = ?`, [user_id], callback);
};
