import {  signInWithPopup } from "firebase/auth";
import { auth, provider } from "../FireBase/firebase";
import { useNavigate } from "react-router-dom";
import googleLogo from '../../google.png';






function SignInwithGoogle() {

  const navigate = useNavigate();

const handleGoogleLogin = async () => {
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;
      //alert(`Welcome ${user.displayName}`);
      console.log(user);
      navigate("/profile")
    } catch (error) {
      alert(error.message);
    }}


  return (
    <div>
      <p className="continue-p">--Or continue with--</p>
      <div
        style={{ display: "flex", justifyContent: "center", cursor: "pointer" }}
        onClick={handleGoogleLogin}
      >
        {/* <img alt="My Awesome " src={require("../../google.png")} width={"60%"} /> */}
        <img src={googleLogo} alt="Google Inc. logo" width={"60%"}/>
      </div>
    </div>
  );
}
export default SignInwithGoogle;
