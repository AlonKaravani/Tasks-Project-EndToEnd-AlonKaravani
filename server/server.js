const express = require('express')
const app = express ();
const port = 5000;
const cookieParser = require('cookie-parser')
const {authGuard} = require('./Middlewares/middlewares')
const AuthRouter = require('./Routes/Auth')
const cors = require ('cors')


const dotenv = require('dotenv')

dotenv.config();

app.use(express.json());
app.use(cors({origin:"http://localhost:5173", credentials: true}))
app.use(cookieParser());
app.use("/Auth", AuthRouter); 


app.get("/",(req, res) => {
    res.send("Welcome to my Authentication Server!!");
});
app.get("/protected", authGuard, (req,res)=>{
    res.send(`User ${req.user.email} is authenticated and allowed to access the route`)
});

app.listen(port, () =>{
    console.log("Started to run on port", port)
});