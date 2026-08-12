import SignupForm from './Pages/Signup'
import {Routes, Route} from 'react-router-dom'
import './App.css'
import HomePage from './Pages/Homepage'
import LoginForm from './Pages/Login'

function App() {
  

  return (
    
      <Routes>
        <Route path ='/signup' element={<SignupForm/>}/>
        <Route path = '/' element= {<HomePage/>}/>
        <Route path = '/login' element= {<LoginForm/>}/>
      </Routes>
  )
}

export default App
