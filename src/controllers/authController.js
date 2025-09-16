const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/user');
const JobSeeker = require('../models/jobSeeker');
const Employer = require('../models/employer');

const JWT_SECRET = process.env.JWT_SECRET || 'secret';

exports.registerJobSeeker = (req, res) => {
  const { name, email, password, mobile, workStatus, experience } = req.body;

  User.findByEmail(email, (err, user) => {
    if (err) return res.status(500).json({ success: false, message: 'Server error', error: err.message });
    if (user) return res.status(409).json({ success: false, message: 'Email already exists' });

    bcrypt.hash(password, 10, (err, hashedPassword) => {
      if (err) return res.status(500).json({ success: false, message: 'Server error', error: err.message });

      User.createUser({ name, email, password: hashedPassword, mobile, role: 'jobseeker' }, (err, userId) => {
        if (err) return res.status(500).json({ success: false, message: 'Server error', error: err.message });

        JobSeeker.createProfile({
          user_id: userId,
          profile_headline: '',
          work_status: workStatus || '',
          experience_years: (experience && experience.years) || 0,
          experience_months: (experience && experience.months) || 0,
          current_location: '',
          expected_salary: 0,
          notice_period: ''
        }, (err) => {
          if (err) return res.status(500).json({ success: false, message: 'Server error', error: err.message });

          const token = jwt.sign({ id: userId, role: 'jobseeker' }, JWT_SECRET, { expiresIn: '7d' });
          res.json({ success: true, message: 'Registration successful', userId, token });
        });
      });
    });
  });
};

// Stub employer registration & login for completeness
exports.registerEmployer = (req, res) => {
  res.json({ success: true, message: 'Employer registration endpoint' });
};

exports.login = (req, res) => {
  res.json({ success: true, message: 'Login endpoint' });
};
