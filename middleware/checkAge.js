const checkAge = (req, res, next) => {
  const age = parseInt(req.query.age);
  if (isNaN(age) || age < 18) {
    return res.status(403).send("Not allowed");
  }
  next();  
};

module.exports = checkAge;
