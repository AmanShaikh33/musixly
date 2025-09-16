import TryCatch from "../utils/TryCatch.js";
import { User } from "../models/UserModel.js";

export const myProfile = TryCatch(async (req, res) => {
  const user = await User.findById(req.user._id).select("-password");

  res.json(user);
});
