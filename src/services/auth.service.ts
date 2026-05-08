import bcrypt from "bcryptjs";

import User from "../models/user.model";

import { generateVerificationToken }
   from "../utils/generateVerificationToken";

import { hashToken }
   from "../utils/hashToken";

import { sendVerificationEmail }
   from "./email.service";

import { generateJwt }
   from "../utils/generateJwt";

import Task
from "../models/task.model";

import Habit
from "../models/habit.model";


import { env }
   from "../config/env";

export const signupService = async (
   name: string,
   email: string,
   password: string
) => {
console.log("1 --->>> signupService name", name, "email", email, "password", password);
   const existingUser =
      await User.findOne({ email });
console.log("2 --->>> signupService existingUser", existingUser);
   if (existingUser) {
      throw new Error(
         "User already exists"
      );
   }
console.log("3 --->>> signupService password", password);
   const hashedPassword =
      await bcrypt.hash(password, 10);
   const rawToken =
      generateVerificationToken();
   console.log("4 --->>> signupService rawToken", rawToken);
   const hashedToken =
      hashToken(rawToken);
   const expiresAt = new Date(
      Date.now() +
      Number(
         env.EMAIL_VERIFY_TOKEN_TTL_MINUTES
      ) *
      60 *
      1000
   );

   const user = await User.create({

      name,

      email,

      password: hashedPassword,

      emailVerificationToken:
         hashedToken,

      emailVerificationExpires:
         expiresAt
   });
console.log("8 --->>> signupService user", user);
   try {
      await sendVerificationEmail(
         user.email,
         rawToken
      );
   } catch (err: any) {
      // In development we don't want SMTP issues to block signup.
      // if (env.NODE_ENV === "development") {
      //    return {
      //       message:
      //          "Signup successful. Email sending failed in development; use the returned token to verify.",
      //       verificationToken: rawToken
      //    };
      // }

      throw new Error(
         err?.message ||
            "Could not send verification email"
      );
   }

   return {
      message:
         "Signup successful. Please verify email."
   };
};



export const verifyEmailService =
   async (token: string) => {

      const hashedToken =
         hashToken(token);

      const user = await User.findOne({

         emailVerificationToken:
            hashedToken,

         emailVerificationExpires:
            {
               $gt: new Date()
            }
      });

      if (!user) {

         throw new Error(
            "Invalid or expired token"
         );
      }

      user.isEmailVerified = true;

      user.emailVerificationToken =
         undefined;

      user.emailVerificationExpires =
         undefined;

      await user.save();

      return {
         message:
            "Email verified successfully"
      };
   };


export const loginService =
   async (
      email: string,
      password: string
   ) => {

      const user =
         await User.findOne({ email });

      if (!user) {

         throw new Error(
            "Invalid email or password"
         );
      }

      if (!user.isEmailVerified) {

         throw new Error(
            "Please verify your email first"
         );
      }

      const isPasswordMatched =
         await bcrypt.compare(
            password,
            user.password
         );

      if (!isPasswordMatched) {

         throw new Error(
            "Invalid email or password"
         );
      }

      const token =
         generateJwt(
            user._id.toString()
         );

      return {

         message:
            "Login successful",

         token,

         user: {

            id: user._id,

            name: user.name,

            email: user.email
         }
      };
   };

export const logoutService =
   async () => {

      return {

         message:
            "Logout successful"
      };
   };

export const deleteAccountService =
   async (
      userId: string
   ) => {

      const user =
         await User.findById(
            userId
         );

      if (!user) {

         throw new Error(
            "User not found"
         );
      }

      await Task.deleteMany({

         user: userId
      });

      await Habit.deleteMany({

         user: userId
      });

      await User.findByIdAndDelete(
         userId
      );

      return {

         message:
            "Account deleted successfully"
      };
   };