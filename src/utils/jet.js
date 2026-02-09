exports.generateToken = (user) => {
  return jwt.sign(payload, secret);
};
