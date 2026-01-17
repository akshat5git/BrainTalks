import { model, Schema } from "mongoose";
const userschema = new Schema({
    username : {type :String , unique :true},
    password :String 
}) 
export const usermodel = model("users", userschema);



