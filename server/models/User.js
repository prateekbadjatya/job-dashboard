import dotenv from "dotenv";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
dotenv.config();
// const userSchema = new mongoose.Schema(
//   {
//     name: { type: String, required: true },
//     email: { type: String, required: true, unique: true },
//     passwordHash: { type: String, required: true },
//     role: {
//       type: String,
//       enum: ["applicant", "company"],
//       default: "applicant",
//     },
//   },
//   { timestamps: true }
// );

//https://mongoosejs.com/docs/schematypes.html#string-validators

const UserSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Please Provide name"],
    minlength: 3,
    maxlength: 50,
  },
  email: {
    type: String,
    required: [true, "Please Provide Email"],
    match: [
      /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
      "Please Provide valid email",
    ],
    unique: true,
  },
  password: {
    type: String,
    required: [true, "Please Provide password"],
    minlength: 5,
    maxlength: 100,
  },
  role: {
    type: String,
    required: false,
  },
});

// In Mongoose, schema.pre() is a middleware hook that allows you to run custom logic before a certain action (event) is executed on a document or model.
// events :
// save → Runs before saving (.save()).
// validate → Runs before validation (.validate()).
// remove → Runs before removing a document (.remove()).
// init → Runs when a document is initialized (e.g., after being fetched from the database).

// encrypt password before saving
UserSchema.pre("save", async function (next) {
  const salt = await bcrypt.genSalt(10);
  // here this refer to document
  this.password = await bcrypt.hash(this.password, salt);
  //we should not allow anyone on the public UI to register as an admin,
  // because that would be a huge security risk.
  //  Admins should only be created by existing admins.
  this.role = 'applicant'; // by admin or company is false
  next();
});

// What is schema.methods.getName in Mongoose?

// Think of it like this:

// You have a document (one row in MongoDB).

// schema.methods lets you add your own custom functions to each document.

// It’s just a custom function you attach to each document, and it will only run when you call it.

/* const userSchema = new mongoose.Schema({
  firstName: String,
  lastName: String,
});

// Add a method to the schema
userSchema.methods.getFullName = function () {
  return `${this.firstName} ${this.lastName}`;
};

const User = mongoose.model("User", userSchema);

// Create a document
const user = new User({ firstName: "Prateek", lastName: "Badjatya" });

// This is when the method executes:
console.log(user.getFullName()); // 👉 "Prateek Badjatya"
 */
UserSchema.methods.getName = function () {
  return this.name;
};

UserSchema.methods.getToken = function () {
  return jwt.sign(
    {
      name: this.name,
      id: this._id,
      email: this.email,
      role: this.role,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "30d",
    }
  );
};

UserSchema.methods.comparePassword = async function (candidatePassword) {
  const isMatch = await bcrypt.compare(candidatePassword, this.password);
  return isMatch;
};

export default mongoose.model("User", UserSchema);
