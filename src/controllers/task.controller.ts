// src/controllers/task.controller.ts

import {
   Request,
   Response
} from "express";

import {

   createTaskSchema,

   updateTaskSchema

} from "../validations/task.validation";

import {

   createTaskService,

   getTasksService,

   updateTaskService,

   deleteTaskService

} from "../services/task.service";

export const createTaskController =
   async (
      req: Request,
      res: Response
   ) => {

      try {

         const validatedData =
            createTaskSchema.parse(
               req.body
            );

         const task =
   await createTaskService(

      req.user!._id.toString(),

      {

         ...validatedData,

         dueDate:
            validatedData.dueDate
               ? new Date(
                    validatedData.dueDate
                 )
               : undefined
      }
   );

         return res.status(201).json({

            success: true,

            task
         });

      } catch (error: any) {

         return res.status(400).json({

            success: false,

            message:
               error.message
         });
      }
   };

export const getTasksController =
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
            await getTasksService(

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

export const updateTaskController =
   async (
      req: Request<
         { id: string }
      >,
      res: Response
   ) => {

      try {

         const validatedData =
            updateTaskSchema.parse(
               req.body
            );

         const task =
   await updateTaskService(

      req.params.id,

      req.user!._id.toString(),

      {

         ...validatedData,

         dueDate:
            validatedData.dueDate
               ? new Date(
                    validatedData.dueDate
                 )
               : undefined
      }
   );

         return res.status(200).json({

            success: true,

            task
         });

      } catch (error: any) {

         return res.status(400).json({

            success: false,

            message:
               error.message
         });
      }
   };

export const deleteTaskController =
   async (
      req: Request<
         { id: string }
      >,
      res: Response
   ) => {

      try {

         const response =
            await deleteTaskService(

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