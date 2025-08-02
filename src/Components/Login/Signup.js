import React, { useState } from "react";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { auth } from "../FireBase/firebase";

import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

function Signup() {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [fname, setFname] = useState("");
    const [lname, setLname] = useState("");


    const handleSignup = async (e) => {
        e.preventDefault();
        try {
            await createUserWithEmailAndPassword(auth, email, password);
            const user = auth.currentUser;
            console.log(user);

            // Update display name in Firebase Auth
            await updateProfile(user, {
                displayName: `${fname} ${lname}`
            });

            alert("Signup successful!");
            if (user) {
                alert("Email : " + email)
                navigate("/login");
            }
            console.log("User Registered Successfully!!");
            toast.success("User Registered Successfully!!", {
                position: "top-center",
            });
        } catch (error) {
            console.log(error.message);
            toast.error(error.message, {
                position: "bottom-center",
            });
            alert(error.message);
        }
    };

    /*
        const handleSignup = async (e) => {
            e.preventDefault();
            try {
                await createUserWithEmailAndPassword(auth, email, password);
                const user = auth.currentUser;
                console.log(user);
                alert("Signup successful!");
                if (user) {
                    await setDoc(doc(db, "Users", user.uid), {
                        email: user.email
                    });
                }
                console.log("User Registered Successfully!!");
                toast.success("User Registered Successfully!!", {
                    position: "top-center",
                });
            } catch (error) {
                console.log(error.message);
                toast.error(error.message, {
                    position: "bottom-center",
                });
                alert(error.message);
            }
        };
    */

    return (
        // <form onSubmit={handleSignup}>
        //     <h3>Login</h3>

        //   <div className="mb-3">
        //     <label>Email address</label>
        //     <input type="email" placeholder="Email" onChange={(e) => setEmail(e.target.value)} required />
        //   </div>
        // <div className="mb-3">
        //     <label>Password</label>
        //     <input type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} required />
        // </div>

        // <div className="d-grid">
        //     <button type="submit" className="btn btn-primary">
        //       Sign Up
        //     </button>
        //   </div>

        // </form>
        <div className="auth-wrapper">
            <div className="auth-inner">
                <form onSubmit={handleSignup}>
                    <h3>Sign Up</h3>

                    <div className="mb-3">
                        <label>First name</label>
                        <input
                            type="text"
                            className="form-control"
                            placeholder="First name"
                            onChange={(e) => setFname(e.target.value)}
                            required
                        />
                    </div>

                    <div className="mb-3">
                        <label>Last name</label>
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Last name"
                            onChange={(e) => setLname(e.target.value)}
                        />
                    </div>

                    <div className="mb-3">
                        <label>Email address</label>
                        <input
                            type="email"
                            className="form-control"
                            placeholder="Enter email"
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    <div className="mb-3">
                        <label>Password</label>
                        <input
                            type="password"
                            className="form-control"
                            placeholder="Enter password"
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>

                    <div className="d-grid">
                        <button type="submit" className="btn btn-primary">
                            Sign Up
                        </button>
                    </div>
                    <p className="forgot-password text-right">
                        Already registered <a href="/login">Login</a>
                    </p>
                </form></div></div>
    );
}

export default Signup;