import React, { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../FireBase/firebase";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import SignInwithGoogle from "./SignInwithGoogle";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, email, password);
      //alert("Login successful!");
      console.log("Login successful!")
      toast.success("User Login Successfully!!", {
                      position: "top-center",
                  });
      navigate("/dashboard")
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    // <form onSubmit={handleLogin}>
    //   <input type="email" placeholder="Email" onChange={(e) => setEmail(e.target.value)} required />
    //   <input type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} required />
    //   <button type="submit">Login</button>
    // </form>

    <div className="auth-wrapper">
          <div className="auth-inner">
    <form onSubmit={handleLogin}>
      <h3>Login</h3>

      <div className="mb-3">
        <label>Email address</label>
        <input
          type="email"
          className="form-control"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>

      <div className="mb-3">
        <label>Password</label>
        <input
          type="password"
          className="form-control"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>
    <br />
      <div className="d-grid">
        <button type="submit" className="btn btn-primary">
          Submit
        </button>
      </div>
      <p className="forgot-password text-right">
        New user <a href="/signup">Register Here</a>
      </p>
      <SignInwithGoogle />
    </form></div></div>
  );
}

export default Login;