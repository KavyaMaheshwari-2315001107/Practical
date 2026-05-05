const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

let users = [];
let refreshTokens = [];

exports.register = async (req, res) => {
  const { name, email, password, role } = req.body;

  const hash = await bcrypt.hash(password, 10);

  users.push({
    id: users.length + 1,
    name,
    email,
    passwordHash: hash,
    role: role || "user",
    createdAt: new Date()
  });

  res.json({ msg: "Registered" });
};

exports.login = async (req, res) => {
  const { email, password } = req.body;

  const user = users.find(u => u.email === email);
  if (!user) return res.status(400).json({ msg: "User not found" });

  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) return res.status(400).json({ msg: "Wrong password" });

  const token = jwt.sign(
    { id: user.id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "15m" }
  );

  const refresh = jwt.sign(
    { id: user.id },
    process.env.REFRESH_SECRET
  );

  refreshTokens.push(refresh);

  res.json({ token, refresh });
};

exports.refresh = (req, res) => {
  const { token } = req.body;

  if (!refreshTokens.includes(token))
    return res.status(403).json({ msg: "Invalid refresh token" });

  const data = jwt.verify(token, process.env.REFRESH_SECRET);

  const newToken = jwt.sign(
    { id: data.id },
    process.env.JWT_SECRET,
    { expiresIn: "15m" }
  );

  res.json({ token: newToken });
};