import React, { useState } from 'react'; 
import BookManager from './components/BookManager'; 
import Login from './components/Login'; 
 
function App() { 
  const [token, setToken] = useState(localStorage.getItem('auth_token')); 
 
  const handleLogout = () => { 
    localStorage.removeItem('auth_token'); 
    setToken(null); 
  }; 
 
  return ( 
    <main> 
      <h1>Secure Book App</h1> 
      {!token ? <Login setToken={setToken} /> : ( 
          <> 
            <button onClick={handleLogout}>Logout</button> 
            <BookManager /> 
          </>
          )} 
</main> 
); 
} 
export default App; 