const Application = require('../models/application');

exports.applyJob = (req, res) => {
  const seekerId = req.user.id;
  const jobId = req.params.jobId;
  const { resumeId, coverLetter } = req.body;

  Application.createApplication({ job_id: jobId, seeker_id: seekerId, resume_id: resumeId, cover_letter: coverLetter }, (err, applicationId) => {
    if (err) return res.status(500).json({ success: false, message: 'Failed to apply' });
    res.json({ success: true, message: 'Application submitted successfully', applicationId });
  });
};

exports.getMyApplications = (req, res) => {
  const seekerId = req.user.id;

  Application.getApplicationsBySeekerId(seekerId, (err, applications) => {
    if (err) return res.status(500).json({ success: false, message: 'Failed to fetch applications' });
    res.json({ success: true, applications });
  });
};
