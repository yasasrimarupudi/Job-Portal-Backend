-- Users Table
CREATE TABLE users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT,
  email TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL,
  mobile TEXT,
  role TEXT CHECK(role IN ('jobseeker','employer','admin')) NOT NULL
);

-- Job Seekers Table
CREATE TABLE job_seekers (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL,
  profile_headline TEXT,
  work_status TEXT,
  experience_years INTEGER,
  experience_months INTEGER,
  current_location TEXT,
  expected_salary INTEGER,
  notice_period TEXT,
  FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE
);
CREATE TABLE experiences (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL,
  company TEXT NOT NULL,
  title TEXT NOT NULL,
  years INTEGER DEFAULT 0,
  months INTEGER DEFAULT 0,
  description TEXT,
  FOREIGN KEY (user_id) REFERENCES job_seekers(id) ON DELETE CASCADE
);

-- Employers Table
CREATE TABLE employers (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL,
  company_name TEXT,
  recruiter_name TEXT,
  designation TEXT,
  website TEXT,
  verified INTEGER DEFAULT 0,
  FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Jobs Table
CREATE TABLE jobs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  employer_id INTEGER NOT NULL,
  title TEXT,
  description TEXT,
  location TEXT,
  experience_min INTEGER,
  experience_max INTEGER,
  salary_min INTEGER,
  salary_max INTEGER,
  job_type TEXT,
  openings INTEGER,
  posted_on DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY(employer_id) REFERENCES employers(id)
);

-- Applications Table
CREATE TABLE applications (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  job_id INTEGER NOT NULL,
  seeker_id INTEGER NOT NULL,
  resume_id INTEGER,
  cover_letter TEXT,
  status TEXT DEFAULT 'applied',
  applied_on DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY(job_id) REFERENCES jobs(id),
  FOREIGN KEY(seeker_id) REFERENCES job_seekers(id)
);

-- Resumes Table
CREATE TABLE resumes (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  seeker_id INTEGER NOT NULL,
  file_name TEXT,
  file_path TEXT,
  is_primary INTEGER DEFAULT 0,
  uploaded_on DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY(seeker_id) REFERENCES job_seekers(id)
);

-- Skills Table
CREATE TABLE skills (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT UNIQUE
);

-- Job Seeker Skills Table
CREATE TABLE seeker_skills (
  seeker_id INTEGER,
  skill_id INTEGER,
  proficiency TEXT,
  FOREIGN KEY(seeker_id) REFERENCES job_seekers(id),
  FOREIGN KEY(skill_id) REFERENCES skills(id),
  PRIMARY KEY(seeker_id, skill_id)
);

-- Saved Jobs Table
CREATE TABLE saved_jobs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  seeker_id INTEGER NOT NULL,
  job_id INTEGER NOT NULL,
  saved_on DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY(seeker_id) REFERENCES job_seekers(id) ON DELETE CASCADE,
  FOREIGN KEY(job_id) REFERENCES jobs(id) ON DELETE CASCADE
);

-- Job Alerts Table
CREATE TABLE job_alerts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  seeker_id INTEGER NOT NULL,
  keywords TEXT,
  location TEXT,
  frequency TEXT CHECK(frequency IN ('daily','weekly','monthly')) DEFAULT 'weekly',
  created_on DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY(seeker_id) REFERENCES job_seekers(id) ON DELETE CASCADE
);
CREATE TABLE messages (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  sender_id INTEGER NOT NULL,
  receiver_id INTEGER NOT NULL,
  message TEXT NOT NULL,
  sent_on DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY(sender_id) REFERENCES users(id),
  FOREIGN KEY(receiver_id) REFERENCES users(id)
);
CREATE TABLE company_reviews (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  seeker_id INTEGER NOT NULL,
  company_id INTEGER NOT NULL,
  rating INTEGER NOT NULL,
  title TEXT NOT NULL,
  comment TEXT NOT NULL,
  posted_on DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY(seeker_id) REFERENCES job_seekers(id),
  FOREIGN KEY(company_id) REFERENCES employers(id)
);
