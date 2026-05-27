import express from "express";
import {
  createUser,
  logoutUser,
  viewAllUsersByAdmin,
  allStaff,
} from "../controllers/userController.js";
import passport from "passport";
import {
  isAuthenticated,
  isAdmin,
  isManager,
} from "../middlewares/roleBasedAccess.js";
import { isTeamManager } from "../controllers/teamControllers.js";

const userRouter = express.Router();

userRouter.route("/").post(createUser);

userRouter.post("/login", (req, res, next) => {
  passport.authenticate("local", (err, user, info) => {
    if (err) {
      return res.status(500).json({ message: err.message });
    }
    if (!user) {
      return res
        .status(401)
        .json({ message: info?.message || "User not found" });
    }

    req.logIn(user, (err) => {
      if (err) {
        return res.status(500).json({ message: err.message });
      }

      return res.status(200).json({
        message: "Login successful",
        user: {
          _id: user._id,
          name: user.name,
          image: user.image,
          email: user.email,
          role: user.role,
          phoneNo: user.phoneNo,
          createdAt: user.createdAt,
          updatedAt: user.updatedAt,
        },
      });
    });
  })(req, res, next);
});

userRouter.route("/logout").post(logoutUser);

userRouter
  .route("/admin/users")
  .get(isAuthenticated, isAdmin, viewAllUsersByAdmin);

userRouter.route("/manager/allStaff").get(isAuthenticated, isManager, allStaff);

export default userRouter;
