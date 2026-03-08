const validateCollegeEmail = (email) => {
  const domain = process.env.ALLOWED_EMAIL_DOMAIN || 'bvrit.ac.in';
  return email.toLowerCase().endsWith(`@${domain}`);
};

module.exports = validateCollegeEmail;
