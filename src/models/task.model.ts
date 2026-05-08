import mongoose, {
   Schema,
   Document,
   Types
} from "mongoose";

export interface ITask
   extends Document {

   user: Types.ObjectId;

   title: string;

   description?: string;

   dueDate?: Date;

   completed: boolean;
}

const taskSchema =
   new Schema<ITask>(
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

         dueDate: {

            type: Date
         },

         completed: {

            type: Boolean,

            default: false
         }
      },
      {
         timestamps: true
      }
   );

export default mongoose.model<ITask>(
   "Task",
   taskSchema
);