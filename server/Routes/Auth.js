const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { authGuard } = require('../Middlewares/middlewares');

const Users = []

router.get("/me", authGuard, (req,res) => {

    const FullUser = Users.find (u => u.email === req.user.email)
    res.send(FullUser);
})

router.post('/signup', async (req, res) => {
    try{
        const userDetails = req.body
        const hashedPassword = await bcrypt.hash(userDetails.password, 10);
        Users.push({...userDetails, password: hashedPassword});
        res.status(201).send("User Created Successfully!")
        console.log(hashedPassword);
    } catch(error) {
        console.log(error)
        return res.status(401).send("Error Creating User");
    };
});

router.post('/login', async(req,res)=> {
    try{
        const login = req.body
        const password = login.password
        const user = Users.find(u => u.email === login.email);
        const jwtSecret= process.env.JWT_SECRET
        console.log(process.env)
        if(!user) {
            return res.status(401).send("Either email or password are incorrect..")
        }
        const isValid = await bcrypt.compare(password, user.password);
        if (!isValid){
            return res.status(401).send("Either email or password are incorrect..")
        };
        const token = jwt.sign({email:user.email}, jwtSecret, {expiresIn:"1h"})
        console.log(token);
        res.cookie("token", token, {
            maxAge:3600000
        });
        

        return res.status(200).send("Successfully logged in!");
    } catch(error){
        console.log(error)
    };
});



module.exports = router;