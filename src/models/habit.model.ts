import mongoose, {
   Schema,
   Document,
   Types
} from "mongoose";

export interface IHabitCompletion {

   date: string;

   completed: boolean;
}

export interface IHabit
   extends Document {

   user: Types.ObjectId;

   title: string;

   description?: string;

   frequency:
      "daily" |
      "weekly" |
      "monthly";

   currentStreak: number;

   bestStreak: number;

   completions:
      IHabitCompletion[];
}

const completionSchema =
   new Schema<IHabitCompletion>(
      {

         date: {

            type: String,

            required: true
         },

         completed: {

            type: Boolean,

            default: false
         }
      },
      {
         _id: false
      }
   );

const habitSchema =
   new Schema<IHabit>(
      {

         user: {

            type:
               Schema.Types.ObjectId,

            ref: "User",

            required: true
         },

         title: {

            type: String,

            required: true,

            trim: true
         },

         description: {

            type: String,

            default: ""
         },

         frequency: {

            type: String,

            enum: [
               "daily",
               "weekly",
               "monthly"
            ],

            default: "daily"
         },

         currentStreak: {

            type: Number,

            default: 0
         },

         bestStreak: {

            type: Number,

            default: 0
         },

         completions: [

            completionSchema
         ]
      },
      {
         timestamps: true
      }
   );

export default mongoose.model<IHabit>(
   "Habit",
   habitSchema
);