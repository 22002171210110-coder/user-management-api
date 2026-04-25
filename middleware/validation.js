// Validation Middleware
const validateUser = (req, res, next) => {
  const { name, email, age } = req.body;
  
  // Validate name
  if (name && typeof name !== 'string') {
    return res.status(400).json({ error: 'Name must be a string' });
  }
  
  // Validate email format
  if (email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ error: 'Invalid email format' });
    }
  }
  
  // Validate age
  if (age && (typeof age !== 'number' || age < 0 || age > 150)) {
    return res.status(400).json({ error: 'Age must be a number between 0 and 150' });
  }
  
  next();
};

module.exports = validateUser;
