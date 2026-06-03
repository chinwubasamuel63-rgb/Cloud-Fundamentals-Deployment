// Import mongoose to define the schema and model for user authentication
import { Schema, model } from "mongoose";
// Import bcryptjs for hashing passwords
import { hash, compare } from "bcryptjs";

// Define the number of salt rounds for hashing passwords
const SALT = 10;
// Define the schema for user authentication
const authSchema = new Schema(
  {
    username: {
      type: String,
      required: true,
      unique: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
      minlength: 6,
      maxlength: 128,
      match:
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%#_*?&])[A-Za-z\d@$!#_%*?&]{6,128}$/,
    },
  },
  {
    timestamps: true,
    _v: false,
  },
);
// Pre-save hook to hash the password before saving the user to the database
authSchema.pre("save", async function (next) {
  if (!this.isModified("password")) {
    return;
  }
// Hash the password using bcryptjs and store the hashed password in the database
  this.password = await hash(this.password, SALT);
});
// Method to compare a given password with the hashed password stored in the database
authSchema.methods.comparePassword = async function (password) {
  return await compare(password, this.password);
};
// Create the Auth model using the defined schema
const Auth = model("Auth", authSchema);

export default Auth;
