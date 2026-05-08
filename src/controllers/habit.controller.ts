// src/controllers/habit.controller.ts

import {
   Request,
   Response
} from "express";

import {

   createHabitSchema,

   updateHabitSchema,

   toggleHabitSchema

} from "../validations/habit.validation";

import {

   createHabitService,

   getHabitsService,

   updateHabitService,

   deleteHabitService,

   toggleHabitCompletionService

} from "../services/habit.service";

export const createHabitController =
   async (
      req: Request,
      res: Response
   ) => {

      try {

         const validatedData =
            createHabitSchema.parse(
               req.body
            );

         const habit =
            await createHabitService(

               req.user!._id.toString(),

               validatedData
            );

         return res.status(201).json({

            success: true,

            habit
         });

      } catch (error: any) {

         return res.status(400).json({

            success: false,

            message:
               error.message
         });
      }
   };

export const getHabitsController =
   async (
      req: Request,
      res: Response
   ) => {

      try {

         const page =
            Number(
               req.query.page
            ) || 1;

         const limit =
            Number(
               req.query.limit
            ) || 10;

         const response =
            await getHabitsService(

               req.user!._id.toString(),

               page,

               limit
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

export const updateHabitController =
   async (
      req: Request<
         { id: string }
      >,
      res: Response
   ) => {

      try {

         const validatedData =
            updateHabitSchema.parse(
               req.body
            );

         const habit =
            await updateHabitService(

               req.params.id,

               req.user!._id.toString(),

               validatedData
            );

         return res.status(200).json({

            success: true,

            habit
         });

      } catch (error: any) {

         return res.status(400).json({

            success: false,

            message:
               error.message
         });
      }
   };

export const deleteHabitController =
   async (
      req: Request<
         { id: string }
      >,
      res: Response
   ) => {

      try {

         const response =
            await deleteHabitService(

               req.params.id,

               req.user!._id.toString()
            );

         return res.status(200).json({

            success: true,

            ...response
         });

      } catch (error: any) {

         return res.status(400).json({

            success: false,

            message:
               error.message
         });
      }
   };

export const toggleHabitCompletionController =
   async (
      req: Request<
         { id: string }
      >,
      res: Response
   ) => {

      try {

         const validatedData =
            toggleHabitSchema.parse(
               req.body
            );

         const habit =
            await toggleHabitCompletionService(

               req.params.id,

               req.user!._id.toString(),

               validatedData.completed
            );

         return res.status(200).json({

            success: true,

            habit
         });

      } catch (error: any) {

         return res.status(400).json({

            success: false,

            message:
               error.message
         });
      }
   };