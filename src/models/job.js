const db = require("../config/database");

exports.createJob = (job, callback) => {
  const { employer_id, title, description, location, experience_min, experience_max, salary_min, salary_max, job_type, openings } = job;
  const query = `INSERT INTO jobs (employer_id, title, description, location, experience_min, experience_max, salary_min, salary_max, job_type, openings) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;
  db.run(query, [employer_id, title, description, location, experience_min, experience_max, salary_min, salary_max, job_type, openings], function (err) {
    callback(err, this?.lastID);
  });
};

exports.getJobById = (id, callback) => {
  db.get(`SELECT * FROM jobs WHERE id = ?`, [id], callback);
};

exports.searchJobs = (filters, callback) => {
  let query = `SELECT * FROM jobs WHERE 1=1`;
  const params = [];

  if (filters.keywords) {
    query += ` AND title LIKE ?`;
    params.push(`%${filters.keywords}%`);
  }
  if (filters.location) {
    query += ` AND location LIKE ?`;
    params.push(`%${filters.location}%`);
  }

  db.all(query, params, callback);
};
