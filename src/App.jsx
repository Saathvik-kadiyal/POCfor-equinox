// App.jsx
import React from 'react';
import { useSelector } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import Layout from './pages/Layout.jsx';
import './App.css'



const App = () => {
  const auth = useSelector((state) => state.auth);
  const stored = localStorage.getItem("authData");
  const parsed = stored ? JSON.parse(stored) : null;
  const isAuthenticated = auth?.isLogin || parsed?.isLogin;

  return (
    <>
   <BrowserRouter>
   <Layout isAuthenticated={isAuthenticated}/>
   </BrowserRouter>
    </>
  );
};

export default App;
