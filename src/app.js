const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const dotenv = require('dotenv');

const authRoutes = require('./routes/authRoutes');
const profileRoutes = require('./routes/profileRoutes');
const jobRoutes = require('./routes/jobRoutes');
const applicationRoutes = require('./routes/applicationRoutes');
const savedJobsRoutes = require('./routes/savedJobsRoutes');
const jobAlertsRoutes = require('./routes/jobAlertsRoutes');
const employerRoutes = require('./routes/employerRoutes');
const messageRoutes = require('./routes/messageRoutes');
const companyRoutes = require('./routes/companyRoutes');
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));
app.use('/api', companyRoutes);

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/profile', profileRoutes);
app.use('/api/jobs', jobRoutes);
app.use('/api/applications', applicationRoutes);
app.use('/api/saved-jobs', savedJobsRoutes);
app.use('/api/job-alerts', jobAlertsRoutes);
app.use('/api/employer', employerRoutes);
app.use('/api', messageRoutes);
app.get('/', (req, res) => {
  res.json({ message: 'Job Portal API is running' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
