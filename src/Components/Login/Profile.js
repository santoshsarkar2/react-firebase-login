import React, { useEffect, useState } from "react";
import { auth } from "../FireBase/firebase"; // your Firebase config
import { onAuthStateChanged } from "firebase/auth";


const Profile = () => {

  const [user, setUser] = useState(null);


  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);

    });
    return () => unsubscribe();
  }, []);

  async function handleLogout() {
    try {
      await auth.signOut();
      window.location.href = "/login";
      console.log("User logged out successfully!");
    } catch (error) {
      console.error("Error logging out:", error.message);
    }
  }




  if (!user) return <p>Loading...</p>;

  return (
    <div className="auth-wrapper">
      <div className="auth-inner">
        <div style={{ padding: "20px", maxWidth: "400px", margin: "auto" }}>
          <h2>User Profile</h2>

          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>UID:</strong> {user.uid}</p>
          {/* You can add more fields like displayName, photoURL if available */}
          <button className="btn btn-primary" onClick={handleLogout}>
            Logout
          </button>
        </div>



      </div>
    </div>
  )
}

export default Profile
