import React, { useState, useEffect } from 'react'
import { getDatabase, ref, set, get } from "firebase/database";
import app from "../FireBase/firebase";
import { useNavigate, useParams } from 'react-router-dom';

const UpdateUser = () => {
    let [fname, setFname] = useState("");
    let [lname, setLname] = useState("");
    let [address, setAddress] = useState("");
    let [phone, setPhone] = useState("");

    const navigate = useNavigate();
    const { firebaseId } = useParams();

    useEffect(() => {
        const fetchData = async () => {
            const db = getDatabase(app);
            const dbRef = ref(db, "ss/users/" + firebaseId);
            const snapshot = await get(dbRef);
            if (snapshot.exists()) {
                const targetObject = snapshot.val();
                setFname(targetObject.firstName);
                setLname(targetObject.lastName);
                setAddress(targetObject.address);
                setPhone(targetObject.phone);

            } else {
                alert("error");
            }
        }
        fetchData();
    }, [firebaseId])



    const overwriteData = async () => {
        const db = getDatabase(app);
        const newDocRef = ref(db, "ss/users/" + firebaseId);
        set(newDocRef, {
            firstName: fname,
            lastName: lname,
            address: address,
            phone: phone,
        }).then(() => {
            alert("data updated successfully")
            navigate("/users");
        }).catch((error) => {
            alert("error: ", error.message);
        })
    }


    return (
        <div className='container'>

            <h1>UPDATE USER ON FIREBASE</h1>
            <div className='p-3'>

                <div className='form-group'>
                    <label for="fname">First Name</label>
                    <input id='fname' className='form-control' type='text' value={fname}
                        onChange={(e) => setFname(e.target.value)} />
                </div>
                <div className='form-group'>
                    <label for="lname">Last Name</label>
                    <input id='lname' className='form-control' type='text' value={lname}
                        onChange={(e) => setLname(e.target.value)} /> <br />
                </div>
                <div className='form-group'>
                    <label for="address">Address</label>
                    <textarea id='address' className='form-control' rows="3" value={address}
                        onChange={(e) => setAddress(e.target.value)} />
                    <br />
                </div>
                <div className='form-group'>
                    <label for="phone">Phone No.</label>
                    <input id='phone' className='form-control' type='text' value={phone}
                        onChange={(e) => setPhone(e.target.value)} /> <br />
                </div>
                <button className='btn btn-primary' onClick={overwriteData}>UPDATE</button>
            </div>
            <br />
           
            <button className='btn btn-secondary' onClick={() => navigate("/")}>GO HOMEPAGE</button>
            <span>  </span>
            <button className='btn btn-secondary' onClick={() => navigate("/users")}>GO User PAGE</button>
        </div>
    )
}

export default UpdateUser
