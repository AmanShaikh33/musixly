import jwt from "jsonwebtoken";

const generateToken = (user, res) => {
  const token = jwt.sign({ id: user._id }, process.env.JWT_SEC, {
    expiresIn: "15d",
  });

  res.cookie("token", token, {
    maxAge: 15 * 24 * 60 * 60 * 1000, // 15 days
    httpOnly: true,
    secure: true,
    sameSite: "strict",
  });
};

export default generateToken;
