
import {useFormik} from 'formik'
import axios from 'axios'
import type { User } from '../types';

type UserForm = Omit <User, "id">

const SignupForm = () => {
  
   const Form = useFormik<UserForm>({
     initialValues: {
        email: '',
        password:'',
       firstName: '',
       lastName: '',
       gender: '',
       age:'',
       address: ''

     },
     onSubmit: async values => {
      console.log(values);
      try{
        const response = await axios.post("http://localhost:5000/Auth/signup", Form.values)
         console.log(response)
      }catch(error){
          console.log(error)
      }
     },
   });

   return (
        <div style={{display:'flex', flexDirection:'column', justifyContent:'center', alignItems:'center'}}>
            <h1>SignUp Form!</h1>
            <form onSubmit={Form.handleSubmit}
                  style={{display:'flex', flexDirection:'column', justifyContent:'center', alignContent:'center', width:'400px', gap:'12px'}}>
            
            <label htmlFor='email'>E-mail Adrress:</label>
            <input id='email' name='email' type='email' onChange={Form.handleChange} value={Form.values.email}/>

            <label htmlFor='password'>Password:</label>
            <input id='password' name='password' type='text' onChange={Form.handleChange} value={Form.values.password}/>

            <label htmlFor='firstName'>First Name:</label>
            <input id='firstName' name='firstName' type='text' onChange={Form.handleChange} value={Form.values.firstName}/>

            <label htmlFor='lastName'>Last Name:</label>
            <input id='lastName' name='lastName' type='text' onChange={Form.handleChange} value={Form.values.lastName}/>

            <label htmlFor='gender'>Gender</label>
            <div style={{display:'flex', justifyContent:'space-between', gap:'20px',marginTop:'5px'}}>
                <label>
                    <input type='radio' name='gender' value="Male" onChange={Form.handleChange} checked={Form.values.gender === 'Male'}/>
                    Male
                </label>
                <label>
                    <input type='radio' name='gender' value="Female" onChange={Form.handleChange} checked={Form.values.gender === 'Female'}/>
                    Female
                </label>
            </div>

            <label htmlFor='age'>Age:</label>
            <input id='age' name='age' type='number' onChange={Form.handleChange} value={Form.values.age}/>

            <label htmlFor='address'>Address:</label>
            <input id='address' name='address' type='text' onChange={Form.handleChange} value={Form.values.address}/>
            <button style={{margin:'50px'}}> Submit</button>
         </form>
        </div>
        
   )}







   export default SignupForm;