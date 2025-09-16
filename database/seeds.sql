-- Users
INSERT INTO users (name, email, password, mobile, role) VALUES 
('John Doe','john.doe@example.com','$2b$10$hashedpassword','+919876543210','jobseeker'),
('Sarah HR','hr@techcorp.com','$2b$10$hashedpassword','+919876543211','employer');

-- Job Seekers
INSERT INTO job_seekers (user_id, profile_headline, work_status, experience_years, experience_months, current_location, expected_salary, notice_period) VALUES
(1,'Senior Software Engineer with 5+ years experience','experienced',5,6,'Bangalore',2000000,'30 days');

-- Employers
INSERT INTO employers (user_id, company_name, recruiter_name, designation, website, verified) VALUES
(2,'Tech Corp Ltd','Sarah HR','HR Manager','www.techcorp.com',1);

-- Skills
INSERT INTO skills (name) VALUES
('Node.js'),('React'),('MongoDB'),('AWS'),('Docker');

-- Seeker Skills
INSERT INTO seeker_skills (seeker_id, skill_id, proficiency) VALUES
(1,1,'Expert'),
(1,2,'Advanced'),
(1,3,'Intermediate');

-- Jobs
INSERT INTO jobs (employer_id, title, description, location, experience_min, experience_max, salary_min, salary_max, job_type, openings) VALUES
(1,'Senior Software Engineer - Node.js','We are looking for a Senior Software Engineer...', 'Bangalore',5,8,1500000,2500000,'full-time',3);

-- Resumes
INSERT INTO resumes (seeker_id, file_name, file_path, is_primary) VALUES
(1,'John_Doe_Resume_2024.pdf','resumes/John_Doe_Resume_2024.pdf',1);

-- Applications
INSERT INTO applications (job_id, seeker_id, resume_id, cover_letter, status) VALUES
(1,1,1,'I am excited to apply for this position...','applied');

INSERT INTO experiences (user_id, company, title, years, months, description)
VALUES (1, 'Acme Corp', 'Software Engineer', 2, 6, 'Worked on backend APIs');
