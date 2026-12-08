import React, { useState } from 'react'; 
import axios from 'axios'; 
 
const Login = ({ setToken }) => { 
    const [email, setEmail] = useState(''); 
    const [password, setPassword] = useState(''); 
    const [message, setMessage] = useState(''); 
 
    const handleSubmit = async (e) => { 
        e.preventDefault(); 
        try { 
            const response = await 
axios.post('http://localhost:8000/api/login', { 
                email, 
                password 
            }); 
            const token = response.data.access_token; 
            localStorage.setItem('auth_token', token); 
            setToken(token); 
        } catch (error) { 
            setMessage('Invalid Credentials'); 
        } 
    }; 
 
    return ( 
        <div> 
            <h2>Login</h2> 
            {message && <p style={{color:'red'}}>{message}</p>} 
            <form onSubmit={handleSubmit}> 
                <input type="email" value={email} onChange={(e) => 
setEmail(e.target.value)} placeholder="Email" required /> 
                <input type="password" value={password} onChange={(e) => 
setPassword(e.target.value)} placeholder="Password" required /> 
                <button type="submit">Login</button> 
            </form> 
        </div> 
    ); 
}; 
export default Login; 