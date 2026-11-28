import express from "express"
import cors from 'cors'
import authRouter from "./modules/auth/auth.route";
import eventRouter from "./modules/event/event.route";


const app =express()
app.use(cors({origin: "http://localhost:3000"}));
app.use(express.json());
app.use(express.urlencoded({extended: true}));


app.get('/',(req,res)=>{
    res.send(`Hellow Word`)
})

app.use("/api/v1/auth", authRouter)
app.use("/api/v1/events", eventRouter)


export default app;