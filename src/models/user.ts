import mongoose from "mongoose";

export interface IUser {
  username: string;
  email: string;
  password: string;
  createdAt?: Date;
}

const userSchema = new mongoose.Schema<IUser>({
  username: {
    type: String,
    required: true,
    unique: true,
    trim: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
  },
  password: {
    type: String,
    required: true,
    select: false,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const removeSensitiveInfo = (doc: any, ret: IUser & { __v?: number }) => {
  delete ret.password;
  delete ret.__v;
  return ret;
};

// safeguard to not return password field on queries
userSchema.set("toJSON", {
  transform: removeSensitiveInfo,
});

userSchema.set("toObject", {
  transform: removeSensitiveInfo,
});

const User = mongoose.model("User", userSchema);

export default User;
