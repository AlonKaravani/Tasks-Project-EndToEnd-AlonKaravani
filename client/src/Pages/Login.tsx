import {useFormik} from 'formik'
import axios from 'axios'
import { useNavigate } from 'react-router-dom';

interface LoginForm {
    email: string
    password: string
}
const LoginForm = () => {

    const navigate = useNavigate();

   const Form = useFormik<LoginForm>({
     initialValues: {
        email: '',
        password:'',
      

     },
     onSubmit: async values => {
      console.log(values);
      try{
        const response = await axios.post("http://localhost:5000/Auth/login", Form.values, {withCredentials: true})
         console.log(response)

         navigate("/")
         
      }catch(error){
          console.log(error)
      }
     },
   });

   return (
        <div style={{display:'flex', flexDirection:'column', justifyContent:'center', alignItems:'center'}}>
            <h1>Login Form!</h1>
            <form onSubmit={Form.handleSubmit}
                  style={{display:'flex', flexDirection:'column', justifyContent:'center', alignContent:'center', width:'400px', gap:'12px'}}>
            
            <label htmlFor='email'>E-mail Adrress:</label>
            <input id='email' name='email' type='email' onChange={Form.handleChange} value={Form.values.email}/>

            <label htmlFor='password'>Password:</label>
            <input id='password' name='password' type='text' onChange={Form.handleChange} value={Form.values.password}/>

           
            <button style={{margin:'50px'}}> Login</button>
         </form>
        </div>
        
   )};

   export default LoginForm;