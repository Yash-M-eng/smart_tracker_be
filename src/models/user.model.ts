import mongoose, {
   Schema,
   Document
} from "mongoose";

export interface IUser extends Document {

   name: string;

   email: string;

   password: string;

   isEmailVerified: boolean;

   emailVerificationToken?: string;

   emailVerificationExpires?: Date;

   createdAt: Date;
}

const userSchema = new Schema<IUser>(
   {
      name: {
         type: String,
         required: true
      },

      email: {
         type: String,
         required: true,
         unique: true
      },

      password: {
         type: String,
         required: true
      },

      isEmailVerified: {
         type: Boolean,
         default: false
      },

      emailVerificationToken: String,

      emailVerificationExpires: Date
   },
   {
      timestamps: true
   }
);

export default mongoose.model<IUser>(
   "User",
   userSchema
);