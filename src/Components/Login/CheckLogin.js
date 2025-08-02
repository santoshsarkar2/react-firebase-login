import { auth } from "./Components/Login/firebase";
import React,{useState,useEffect} from "react";

const CheckLogin = () => {
    const [user, setUser] = useState();
    useEffect(() => {
        auth.onAuthStateChanged((user) => {
          setUser(user);
        });
      });

  return (
    <div>
      
    </div>
  )
}

export default CheckLogin
