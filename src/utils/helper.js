module.exports = {
  formatDate: (date) => {
    return new Date(date).toISOString().split('T')[0];
  },

  calculateExperience: (startDate, endDate) => {
    const start = new Date(startDate);
    const end = endDate ? new Date(endDate) : new Date();
    let years = end.getFullYear() - start.getFullYear();
    let months = end.getMonth() - start.getMonth();
    if (months < 0) { years--; months += 12; }
    return { years, months };
  },

  generateMatchScore: (jobSkills, candidateSkills) => {
    const matched = candidateSkills.filter(skill => jobSkills.includes(skill));
    return Math.round((matched.length / jobSkills.length) * 100);
  }
};
