import { User } from "./userModel.js";
import { hashPassword, confirmPassword } from "./password.js";
import passport from "passport";
const createUser = async (req, res, next) => {
  try {
    const { name, email, password, phoneNo, role } = req.body;
    // json obj become data--->obj nmaed data nd its key,val pairs can be accessed by .
    if (!name) return res.status(400).json({ error: "Please enter Name" });
    if (!email) return res.status(400).json({ error: "Please enter Emial" });
    if (!role) return res.status(400).json({ error: "Please enter Role" });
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
      // res.redirect("/");
      return res.status(201).json({ data: user });
    });
  } catch (error) {
    return res.status(500).send(error.message);
  }
};

const logoutUser = (req, res, next) => {
  req.logout((err) => {
    if (err) return next(err);
  });
};

const getAllUsers = async (req, res, next) => {
  try {
    const allUsers = await User.find({}).select("-password");
    if (!allUsers) {
      res.status(404).json({ message: "No Users In DB" });
    }
    return res.status(200).send(allUsers);
  } catch (error) {
    next(error);
  }
};

const getUser = async (req, res, next) => {
  try {
    const user = await User.findOne({ _id: req.user._id }).select("-password");
    return res.status(200).send(user);
  } catch (error) {
    next(error);
  }
};

const updateUserByAdmin = async (req, res, next) => {
  try {
    const { name, email, phoneNo } = req.body;
    const { id } = req.params;

    const user = await User.findByIdAndUpdate(id, {
      name: name,
      email: email,
      phoneNo: phoneNo,
    });

    if (!user) {
      return res.status(404).json({ error: "Use Not Found!" });
    }
    return res.status(200).json({ user: user });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

const deleteUserByAdmin = async (req, res, next) => {
  try {
    const { id } = req.params;
    const user = await User.findByIdAndDelete({ _id: id });
    if (!user) {
      return res.status(404).json({ error: "User Not Found!" });
    }
    return res.status(200).json({ message: `User By UserId:${id} Deleted` });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

const updateUser = async (req, res, next) => {
  try {
    const { name, email, phoneNo } = req.body;
    const file = req.file;
    const { id } = req?.params;
    console.log(id);
    const user = await User.findById({ _id: req.user._id });

    console.log(user);

    if (!user) {
      return res.status(404);
    }
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: error?.message || "Error occured while updating the profile",
    });
  }
};

const deleteUser = async (req, res, next) => {
  try {
    const id = req?.params?.id;
    const userToDelete = await User.findOneAndDelete({ _id: req.user._id });

    req.logout((err) => {
      if (err) return next(err);
    });

    return res.status(200).json({ message: `User  is deleted` });
  } catch (error) {
    next(error);
  }
};

export {
  createUser,
  logoutUser,
  getUser,
  updateUserByAdmin,
  deleteUserByAdmin,
  getAllUsers,
  updateUser,
  deleteUser,
};
