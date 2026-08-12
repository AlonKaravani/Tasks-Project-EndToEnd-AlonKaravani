import { useEffect, useState } from "react";
import axios from "axios";
import type { User } from "../types";
import { useNavigate } from "react-router-dom";



const HomePage = () => {

    const [user, setUser] = useState<User | null>(null)

    const navigate = useNavigate();

        useEffect (() => {

            async function GetMe () {

                try{
                const {data: user} = await axios.get ("http://localhost:5000/Auth/me", {withCredentials: true})

                setUser(user)

                } catch(error){

                        navigate("/login");
                }
                
            }

            GetMe()
        }, [])

   return (
        <div style={{display:'flex', flexDirection:'column', justifyContent:'center', alignItems:'center'}}>
            <h1> Hi {user?.firstName}, Welcome to my Home Page!</h1>
           
        </div>
        
   )}







   export default HomePage;