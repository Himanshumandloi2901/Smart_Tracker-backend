// src/services/task.service.ts

import Task from "../models/task.model";

export const createTaskService =
   async (
      userId: string,
      data: {
         title: string;
         description?: string;
         dueDate?: Date;
      }
   ) => {

      const task =
         await Task.create({

            user: userId,

            title: data.title,

            description:
               data.description,

            dueDate:
               data.dueDate
         });

      return task;
   };

export const getTasksService =
   async (

      userId: string,

      page: number = 1,

      limit: number = 10

   ) => {

      const skip =
         (page - 1) * limit;

      const tasks =
         await Task.find({

            user: userId

         })

            .sort({
               createdAt: -1
            })

            .skip(skip)

            .limit(limit);

      const total =
         await Task.countDocuments({

            user: userId
         });

      return {

         tasks,

         pagination: {

            total,

            page,

            limit,

            totalPages:
               Math.ceil(
                  total / limit
               )
         }
      };
   };

export const updateTaskService =
   async (

      taskId: string,

      userId: string,

      data: any

   ) => {

      const task =
         await Task.findOne({

            _id: taskId,

            user: userId
         });

      if (!task) {

         throw new Error(
            "Task not found"
         );
      }

      Object.assign(
         task,
         data
      );

      await task.save();

      return task;
   };

export const deleteTaskService =
   async (
      taskId: string,
      userId: string
   ) => {

      const task =
         await Task.findOne({

            _id: taskId,

            user: userId
         });

      if (!task) {

         throw new Error(
            "Task not found"
         );
      }

      await task.deleteOne();

      return {

         message:
            "Task deleted successfully"
      };
   };