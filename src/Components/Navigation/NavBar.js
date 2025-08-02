import React from 'react'
import { Link } from "react-router-dom";
import { auth } from "../FireBase/firebase";


const NavBar = () => {
  async function handleLogout() {
      try {
        await auth.signOut();
        window.location.href = "/login";
        console.log("User logged out successfully!");
      } catch (error) {
        console.error("Error logging out:", error.message);
      }
    }

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light">
  <a className="navbar-brand" href="/">React-FireBase</a>
  <button className="navbar-toggler" type="button" data-toggle="collapse" data-target="/navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
    <span className="navbar-toggler-icon"></span>
  </button>

  <div className="collapse navbar-collapse" id="navbarSupportedContent">
    <ul className="navbar-nav mr-auto">
      <li className="nav-item active">
        <a className="nav-link" href="/">Home </a>
      </li>
      <li className="nav-item"><Link className="nav-link" to="/about">About</Link></li>
      <li className="nav-item"><Link className="nav-link" to="/contact">Contact</Link></li>
      <li className="nav-item"><Link className="nav-link" to="/profile">Profile</Link></li>
      <li className="nav-item"><Link className="nav-link" to="/users">Users</Link></li>
      <li className="nav-item"><Link className="nav-link" to="/add-user">Add Users</Link></li>
      

      
      
      
    </ul>
    
    <form className="form-inline my-2 my-lg-0">
      
      <button onClick={handleLogout} className="btn btn-outline-success my-2 my-sm-0" type="submit">Logout</button>
    </form>
  </div>
</nav>

  )
}

export default NavBar
