import mongoose, {Schema, Document} from "mongoose";

export interface Message extends Document{
    content : string;
    createdDate : Date
}
const MessageSchema : Schema<Message> = new Schema({
    content :{ 
        type :String,
    required : true
    },
    createdDate : {
        type : Date,
        required :true,
        default : Date.now
    }
}) 

export interface user extends Document {
    name : string,
    email : string,
    password : string,
    verifyCode : string,
    verifyCodeExpiry : Date,
    isAcceptingMessage : boolean,
    isVerified? : boolean, 
    messages : Message[]

}
const UserSchema: Schema<user> = new Schema({
  name: {
    type: String,
    required: [true, "Username is required"],
    trim: true,
    unique: true,
  },
  email: {
    type: String,
    required: [true, "Email is required"],
    unique: true,
    trim: true, 
    match: [/^\S+@\S+\.\S+$/, "Invalid email address"],
  },
  password: {
    type: String,
    required: [true, "Password is required"],
  },
  verifyCode: {
    type: String,
    required: [true, "Verify code is required"],
  },
  verifyCodeExpiry: {
    type: Date,
    required: [true, "Verify code expiry is required"],
  },
  isVerified: {
    type: Boolean,
    default: false,
  },
  isAcceptingMessage: {
    type: Boolean,
    default: true,
  },
  messages: [MessageSchema],
});