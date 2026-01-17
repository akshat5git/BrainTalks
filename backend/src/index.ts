import express from "express";
import jwt from "jsonwebtoken";
import mongoose from "mongoose";
import { usermodel } from "./dbase";
import { z } from "zod";

const app = express();

app.post("api/v1/signup", async (req, res) => {

    try {

        try {
            const validatedata = z.object({
                username: z.string().min(2).max(50),
                password: z.string().min(6).max(30),
            });
            type userInput = z.infer<typeof validatedata>;
            const parsedata: userInput = validatedata.parse(req.body);
            const { username, password } = parsedata;
        } catch (err) {
            return res.status(400).json({ msg: "Invalid input" });
        }
        let existingUser = await usermodel.find(user => user.username === username);
        if (existingUser) {
            return res.status(400).json({ msg: "Username already exists!" });
        }
        let newUser = {
            username: username,
            password: password,
            // (❗ Consider hashing password for better security)
        };
        usermodel.push(newUser); // ✅ Store user
        res.status(201).json({
            msg: "You signed up successfully. 👍",
            user: newUser
        })
    }
    catch (err) {
        res.status(500).json({
            msg: err
        })
    }
})



app.listen(3000, () => {
    console.log("Server is running on port 3000");
});

