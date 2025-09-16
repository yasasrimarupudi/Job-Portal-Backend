const db = require('../config/database');

exports.findByEmail = (email, callback) => {
  const query = 'SELECT * FROM users WHERE email = ?';
  db.get(query, [email], callback);
};

exports.createUser = (user, callback) => {
  const { name, email, password, mobile, role } = user;
  const query = 'INSERT INTO users (name, email, password, mobile, role) VALUES (?, ?, ?, ?, ?)';
  db.run(query, [name, email, password, mobile, role], function(err) {
    callback(err, this?.lastID);
  });
};
