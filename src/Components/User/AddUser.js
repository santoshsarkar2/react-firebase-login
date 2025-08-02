import React, { useState } from 'react';
import app from '../FireBase/firebase';
//import { collection, addDoc } from 'firebase/firestore';
import { getDatabase, ref, set, push } from 'firebase/database'
import { useNavigate } from 'react-router-dom';

function AddUser() {

    let [fname, setFname] = useState("");
    let [lname, setLname] = useState("");
    let [address, setAddress] = useState("");
    let [phone, setPhone] = useState("");

    const navigate = useNavigate();


    /*
        const [name, setName] = useState('');
        const handleAdd = async () => {
            if (fname.trim()) {
                await addDoc(collection(db, 'users'), { fname });
                setName('');
            }
        };
    */
    const saveData = async () => {
        const db = getDatabase(app);
        const newDocRef = push(ref(db, "ss/users"));
        set(newDocRef, {
            firstName: fname,
            lastName: lname,
            address: address,
            phone: phone
        }).then(() => {
            alert("data saved successfully");
            navigate("/users");
        }).catch((error) => {
            alert("error: ", error.message);
        })
    }

    return (<div className="App">
            <header className="container">
                <h2>FireBase Save Database</h2>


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
                    <textarea id='address' className='form-control' rows="3" value={address} onChange={(e) => setAddress(e.target.value)} />
                     <br />
                </div>
                <div className='form-group'>
                    <label for="phone">Phone No.</label>
                    <input id='phone' className='form-control' type='text' value={phone}
                        onChange={(e) => setPhone(e.target.value)} /> <br />
                </div>
                <div className='form-group'>
                    <button onClick={saveData} className='btn btn-secondary'>Save Data</button> <span>   </span>
                    <button className='btn btn-primary' onClick={() => navigate("/")}>GO HOMEPAGE</button><br />
                </div>
            </header>

{/*         
        <div className='container'>
            <input
                type="text"
                placeholder="Enter First name"
                value={fname}
                onChange={e => setFname(e.target.value)}
            />
            <input
                type="text"
                placeholder="Enter Last name"
                value={lname}
                onChange={e => setLname(e.target.value)}
            />
            <input
                type="text"
                placeholder="Enter Address"
                value={address}
                onChange={e => setAddress(e.target.value)}
            />
            <input
                type="text"
                placeholder="Enter Phone"
                value={phone}
                onChange={e => setPhone(e.target.value)}
            />
            <button onClick={saveData}>Add User</button>
        </div> */}
        </div>
    );
}

export default AddUser;
