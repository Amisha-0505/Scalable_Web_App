import User from "../models/user.js";
import bcrypt from "bcryptjs";

/**
 * Get profile (protected)
 */
export const getProfile = async (req, res) => {
  res.json({ user: req.user });
};

/**
 * Update profile (protected)
 * Accepts: firstName, lastName, avatar, email, password (optional)
 */
export const updateProfile = async (req, res) => {
  try {
    const updates = {};
    const { firstName, lastName, avatar, email, password, role } = req.body;

    if (firstName) updates.firstName = firstName;
    if (lastName) updates.lastName = lastName;
    if (avatar) updates.avatar = avatar;
    if (email) updates.email = email;
    if (role) updates.role = role;

    if (password) {
      const salt = await bcrypt.genSalt(10);
      updates.password = await bcrypt.hash(password, salt);
    }

    const user = await User.findByIdAndUpdate(req.user._id, updates, { new: true }).select("-password");
    res.json({ user });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Unable to update profile" });
  }
};
