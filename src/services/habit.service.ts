// src/services/habit.service.ts

import Habit
from "../models/habit.model";

import {
   calculateHabitStreaks
}
from "../utils/calculateHabitStreak";

export const createHabitService =
   async (
      userId: string,

      data: {

         title: string;

         description?: string;

         frequency:
            "daily" |
            "weekly" |
            "monthly";
      }
   ) => {

      const habit =
         await Habit.create({

            user: userId,

            title: data.title,

            description:
               data.description,

            frequency:
               data.frequency
         });

      return habit;
   };

export const getHabitsService =
   async (

      userId: string,

      page: number = 1,

      limit: number = 10

   ) => {

      const skip =
         (page - 1) * limit;

      const habits =
         await Habit.find({

            user: userId

         })

            .sort({
               createdAt: -1
            })

            .skip(skip)

            .limit(limit);

      const total =
         await Habit.countDocuments({

            user: userId
         });

      return {

         habits,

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

export const updateHabitService =
   async (

      habitId: string,

      userId: string,

      data: any

   ) => {

      const habit =
         await Habit.findOne({

            _id: habitId,

            user: userId
         });

      if (!habit) {

         throw new Error(
            "Habit not found"
         );
      }

      Object.assign(
         habit,
         data
      );

      await habit.save();

      return habit;
   };

export const deleteHabitService =
   async (
      habitId: string,
      userId: string
   ) => {

      const habit =
         await Habit.findOne({

            _id: habitId,

            user: userId
         });

      if (!habit) {

         throw new Error(
            "Habit not found"
         );
      }

      await habit.deleteOne();

      return {

         message:
            "Habit deleted successfully"
      };
   };

export const toggleHabitCompletionService =
   async (

      habitId: string,

      userId: string,

      completed: boolean

   ) => {

      const habit =
         await Habit.findOne({

            _id: habitId,

            user: userId
         });

      if (!habit) {

         throw new Error(
            "Habit not found"
         );
      }

      const today =
         new Date()
            .toISOString()
            .split("T")[0];

      const existingCompletion =
         habit.completions.find(

            (item) =>
               item.date === today
         );

      if (existingCompletion) {

         existingCompletion.completed =
            completed;

      } else {

         habit.completions.push({

            date: today,

            completed
         });
      }

      const {

         currentStreak,

         bestStreak

      } =
         calculateHabitStreaks(
            habit.completions
         );

      habit.currentStreak =
         currentStreak;

      habit.bestStreak =
         bestStreak;

      await habit.save();

      return habit;
   };