const Job = require('../models/job');

exports.createJob = (req, res) => {
  const employerId = req.user.id;
  const jobData = { employer_id: employerId, ...req.body };

  Job.createJob(jobData, (err, jobId) => {
    if (err) return res.status(500).json({ success: false, message: 'Failed to create job' });
    res.json({ success: true, message: 'Job posted successfully', jobId });
  });
};

exports.getJobDetails = (req, res) => {
  const jobId = req.params.jobId;
  Job.getJobById(jobId, (err, job) => {
    if (err) return res.status(500).json({ success: false, message: 'Failed to fetch job' });
    res.json({ success: true, job });
  });
};

exports.searchJobs = (req, res) => {
  const filters = req.query;
  Job.searchJobs(filters, (err, jobs) => {
    if (err) return res.status(500).json({ success: false, message: 'Job search failed' });
    res.json({ success: true, totalJobs: jobs.length, jobs });
  });
};
