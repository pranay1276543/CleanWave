import express from "express";
import 'dotenv/config'
import connectdb from "./config/mongodb.js";
import cookieParser from "cookie-parser";
import cors from 'cors'
import authRouter from './routes/authRoutes.js'
import transporter from './config/nodemailer.js'

const app =express();
const port = process.env.PORT || 4000;
connectdb();

const allowedOrigins = ['http://localhost:5173']
app.use(express.json())
app.use(cookieParser())
app.use(cors({origin:allowedOrigins,credentials:true}))


transporter.verify((error, success) => {
    if (error) {
        console.error("SMTP Verification Error:", error);
    } else {
        console.log("SMTP Server is ready to send emails");
    }
});

app.use('/api/auth',authRouter)

app.listen(port,()=>{
    console.log("Server started at port: ",port)
})