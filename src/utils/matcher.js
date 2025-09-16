module.exports = {
  calculateMatchScore: (job, candidate) => {
    let score = 0;

    // Skill match
    const jobSkills = job.skills || [];
    const candidateSkills = candidate.skills || [];
    const matchedSkills = candidateSkills.filter(s => jobSkills.includes(s));
    score += matchedSkills.length * 5;

    // Experience match
    const exp = candidate.experienceYears || 0;
    if (exp >= job.experienceMin && exp <= job.experienceMax) score += 10;

    // Location match
    if (job.location.includes(candidate.currentLocation)) score += 5;

    return Math.min(score, 100);
  }
};
