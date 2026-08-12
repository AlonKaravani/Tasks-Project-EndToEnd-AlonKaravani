const jwt = require('jsonwebtoken') 

const authGuard = (req,res,next) => {
    try {
        const token = req.cookies.token;
        if(!token){
            return res.status(401).send("No Authentication token found!")
        }
        const jwtDycrypted = jwt.verify(token, process.env.JWT_SECRET);
        req.user = jwtDycrypted;
        next()
    }
    catch(error){
        console.log(error);
        return res.status(401).send("Invalid token!")
    }
}

module.exports = {authGuard};