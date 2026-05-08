import {
   Request,
   Response,
   NextFunction
} from "express";

import jwt from "jsonwebtoken";

import User from "../models/user.model";

import { env }
   from "../config/env";

interface JwtPayload {

   userId: string;
}

export const protect =
   async (
      req: Request,
      res: Response,
      next: NextFunction
   ) => {

      try {

         let token: string | undefined;

         if (

            req.headers.authorization &&

            req.headers.authorization.startsWith(
               "Bearer"
            )

         ) {

            token =
               req.headers.authorization.split(
                  " "
               )[1];
         }

         if (!token) {

            return res.status(401).json({

               success: false,

               message:
                  "Not authorized"
            });
         }

         const decoded =
            jwt.verify(

               token,

               env.JWT_SECRET

            ) as JwtPayload;

         const user =
            await User.findById(
               decoded.userId
            ).select("-password");

         if (!user) {

            return res.status(401).json({

               success: false,

               message:
                  "User not found"
            });
         }

         req.user = user;

         next();

      } catch (error) {

         return res.status(401).json({

            success: false,

            message:
               "Invalid token"
         });
      }
   };