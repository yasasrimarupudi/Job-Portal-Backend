const db = require("../config/database");

exports.addSkill = (name, callback) => {
  db.run(`INSERT INTO skills (name) VALUES (?)`, [name], function (err) {
    callback(err, this?.lastID);
  });
};

exports.getAllSkills = (callback) => {
  db.all(`SELECT * FROM skills`, [], callback);
};

exports.addSeekerSkill = (seeker_id, skill_id, proficiency, callback) => {
  db.run(`INSERT INTO seeker_skills (seeker_id, skill_id, proficiency) VALUES (?, ?, ?)`, [seeker_id, skill_id, proficiency], function (err) {
    callback(err);
  });
};

exports.getSkillsBySeekerId = (seeker_id, callback) => {
  const query = `SELECT s.name, ss.proficiency FROM seeker_skills ss JOIN skills s ON ss.skill_id = s.id WHERE ss.seeker_id = ?`;
  db.all(query, [seeker_id], callback);
};
