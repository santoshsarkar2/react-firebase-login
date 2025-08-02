import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./Components/Login/Login";
import Signup from "./Components/Login/Signup";
import Profile from "./Components/Login/Profile";
import { auth } from "./Components/FireBase/firebase";
import './index.css';

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Home from './Components/Pages/Home'
import About from './Components/Pages/About'
import Contact from './Components/Pages/Contact'
import DashBoard from "./Components/Pages/DashBoard";
import PrivateRoute from "./Components/Login/PrivateRoute";
import UserList from "./Components/User/UserList";
import AddUser from "./Components/User/AddUser";
import NavBar from "./Components/Navigation/NavBar";
import UpdateUser from "./Components/User/UpdateUser";

function App() {
  const [user, setUser] = useState();
  //const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    auth.onAuthStateChanged((user) => {
      setUser(user);
      //setIsAuthenticated(true);
    });
  });

  /*
  if (user) {
    return (
      <div className="container" >


        <Router>
          <Routes>
            <Route path="/profile" element={<Profile />} />
            <Route path="/home" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />

            <Route path="/*" element={<h1>Page Not Found</h1>} />
          </Routes>
        </Router>

      </div>
    )
  } else { }
  return (

    <Router>
      <div className="App">
        <div className="auth-wrapper">
          <div className="auth-inner">
            <Routes>



              <Route
                path="/"
                element={user ? <Navigate to="/profile" /> : <Login />}
              />

              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />










            </Routes>
            <ToastContainer />
          </div></div></div>
    </Router>

  );
*/

  return (
    <>

      <div className="App">

        <Router>
            <NavBar />
          <Routes>
            <Route
              path="/"
              element={user ? <Navigate to="/dashboard" /> : <Login />}
            />
            {/* <Route path="/" element={<><Home /></>} /> */}
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />

            <Route path="/profile" element={
              <PrivateRoute>
                <Profile />
              </PrivateRoute>
            } />
            <Route path="/dashboard" element={
              <PrivateRoute>
                <DashBoard />
              </PrivateRoute>
            } />
            <Route path="/home" element={
              <PrivateRoute>
                <Home />
              </PrivateRoute>
            } />
            <Route path="/about" element={
              <PrivateRoute>
                <About />
              </PrivateRoute>
            } />
            <Route path="/contact" element={
              <PrivateRoute>
                <Contact />
              </PrivateRoute>
            } />
            <Route path="/users" element={
              <PrivateRoute>
                <UserList />
              </PrivateRoute>
            } />
            <Route path="/add-user" element={
              <PrivateRoute>
                <AddUser />
              </PrivateRoute>
            } />
            <Route path="/user/:firebaseId" element={
              <PrivateRoute>
                <UpdateUser />
              </PrivateRoute>
            } />

            
            <Route path="/*" element={<h1 className="app">Page Not Found</h1>} />
          </Routes>

          <ToastContainer />

        </Router>
      </div>


    </>

  );
}






export default App;