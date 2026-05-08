import { Request, Response }
   from "express";

import {
   signupSchema,
   loginSchema
} from "../validations/auth.validation";

import {

   signupService,

   verifyEmailService,

   loginService,

   logoutService,

   deleteAccountService

} from "../services/auth.service";



export const signupController =
   async (
      req: Request,
      res: Response
   ) => {

      try {
console.log("1 --->>> signupController req.body", req.body);
         const validatedData =
            signupSchema.parse(req.body);
console.log("2 --->>> signupController validatedData", validatedData);
         const response =
            await signupService(
               validatedData.name,
               validatedData.email,
               validatedData.password
            );
console.log("3 --->>> signupController response", response);
         return res.status(201).json(
            response
         );

      } catch (error: any) {

         return res.status(400).json({

            success: false,

            message:
               error.message ||
               "Signup failed"
         });
      }
   };

export const verifyEmailController =
   async (
      req: Request<{ token: string }>,
      res: Response
   ) => {

      try {

         const { token } = req.params;

         const response =
            await verifyEmailService(
               token
            );

         return res.status(200).json({

            success: true,

            ...response
         });

      } catch (error: any) {

         return res.status(400).json({

            success: false,

            message:
               error.message ||
               "Email verification failed"
         });
      }
   };


export const loginController =
   async (
      req: Request,
      res: Response
   ) => {

      try {

         const validatedData =
            loginSchema.parse(
               req.body
            );

         const response =
            await loginService(

               validatedData.email,

               validatedData.password
            );

         return res.status(200).json({

            success: true,

            ...response
         });

      } catch (error: any) {

         return res.status(400).json({

            success: false,

            message:
               error.message ||
               "Login failed"
         });
      }
   };


export const logoutController =
   async (
      req: Request,
      res: Response
   ) => {

      try {

         const response =
            await logoutService();

         return res.status(200).json({

            success: true,

            ...response
         });

      } catch (error: any) {

         return res.status(500).json({

            success: false,

            message:
               error.message
         });
      }
   };


export const deleteAccountController =
   async (
      req: Request,
      res: Response
   ) => {

      try {

         const response =
            await deleteAccountService(

               req.user!._id.toString()
            );

         return res.status(200).json({

            success: true,

            ...response
         });

      } catch (error: any) {

         return res.status(500).json({

            success: false,

            message:
               error.message
         });
      }
   };