const db = require('../config/database');

module.exports = {
  getCompanyById: (req, res) => {
    const companyId = req.params.companyId;
    const sql = `SELECT * FROM employers WHERE id = ?`;

    db.get(sql, [companyId], (err, row) => {
      if (err) return res.status(500).json({ success: false, message: 'Database error', error: err.message });
      if (!row) return res.status(404).json({ success: false, message: 'Company not found' });
      res.json({ success: true, company: row });
    });
  },

  addReview: (req, res) => {
    const seekerId = req.user.id;
    const companyId = req.params.companyId;
    const { rating, title, comment } = req.body;

    if (!rating || !title || !comment) {
      return res.status(400).json({ success: false, message: 'Rating, title, and comment are required' });
    }

    const sql = `
      INSERT INTO company_reviews (seeker_id, company_id, rating, title, comment, posted_on)
      VALUES (?, ?, ?, ?, ?, CURRENT_TIMESTAMP)
    `;

    db.run(sql, [seekerId, companyId, rating, title, comment], function (err) {
      if (err) return res.status(500).json({ success: false, message: 'Database error', error: err.message });
      res.json({ success: true, reviewId: this.lastID });
    });
  }
};
