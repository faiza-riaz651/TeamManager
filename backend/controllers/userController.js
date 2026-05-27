import Team from "../models/teamModel.js";
import { User } from "../models/userModel.js";
import { hashPassword, confirmPassword } from "../utils/password.js";
import passport from "passport";
const createUser = async (req, res, next) => {
  try {
    const { name, email, role, password, phoneNo } = req.body;
    // json obj become data--->obj nmaed data nd its key,val pairs can be accessed by .
    if (!name) return res.status(400).json({ error: "Please enter Name" });
    if (!email) return res.status(400).json({ error: "Please enter Emial" });
    if (!role) return res.status(400).json({ error: "Please enter role" });
    if (!password)
      return res.status(400).json({ error: "Please enter Password" });
    if (!phoneNo)
      return res.status(400).json({ error: "Please enter phoneNo" });

    const hashedPass = await hashPassword(password);

    const user = await User.create({
      name,
      email,
      password: hashedPass,
      phoneNo,
      role,
    });

    req.login(user, function (err) {
      if (err) {
        return next(err);
      }

      return res.status(201).json({ data: user });
    });
  } catch (error) {
    return res.status(500).send(error.message);
  }
};

const logoutUser = (req, res, next) => {
  req.logout((err) => {
    if (err) return next(err);

    req.session.destroy((err) => {
      if (err) return next(err);

      res.clearCookie("connect.sid");

      return res.status(200).json({
        message: "Logout successful",
      });
    });
  });
};

const viewAllUsersByAdmin = async (req, res, next) => {
  try {
    const allUsers = await User.find({});
    if (allUsers.length === 0) {
      return res.status(404).json({ message: "No Users in DB" });
    }
    const users = allUsers?.filter((user) => user?.role !== "Admin");
    return res.status(200).send(users);
  } catch (error) {
    next(error);
  }
};

const allStaff = async (req, res, next) => {
  try {
    const allStaff = await User.find({ role: "Technical Staff" });
    if (allStaff.length === 0) {
      return res.status(200).json({ message: "No Team Members" });
    }
    return res.status(200).send(allStaff);
  } catch (error) {
    next(error);
  }
};

export { createUser, logoutUser, viewAllUsersByAdmin, allStaff };
