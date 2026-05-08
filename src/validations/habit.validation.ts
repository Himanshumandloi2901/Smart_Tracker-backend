import { z } from "zod";

export const createHabitSchema =
   z.object({

      title: z
         .string()
         .min(1),

      description:
         z.string().optional(),

      frequency:
         z.enum([
            "daily",
            "weekly",
            "monthly"
         ])
   });

export const updateHabitSchema =
   z.object({

      title:
         z.string().optional(),

      description:
         z.string().optional(),

      frequency:
         z.enum([
            "daily",
            "weekly",
            "monthly"
         ]).optional()
   });

export const toggleHabitSchema =
   z.object({

      completed:
         z.boolean()
   });