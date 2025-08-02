import React, { useEffect, useState } from 'react';
import  app  from '../FireBase/firebase';
//import { collection, getDocs, deleteDoc, doc } from 'firebase/firestore';
import { getDatabase, ref, get, remove } from "firebase/database";
import { useNavigate } from 'react-router-dom';

function UserList() {
  const [users, setUsers] = useState([]);
    const navigate = useNavigate();


  /*
  const fetchUsers = async () => {
    const snapshot = await getDocs(collection(db, 'ss/users'));
    const userList = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    setUsers(userList);
  };

  const handleDelete = async (id) => {
    await deleteDoc(doc(db, 'ss/users', id));
    fetchUsers();
  };
*/
  useEffect(() => {
    fetchData();
  }, []);

const fetchData = async () => {
        const db = getDatabase(app);
        const dbRef = ref(db, "ss/users");
        const snapshot = await get(dbRef);
        if (snapshot.exists()) {
            const myData = snapshot.val();
            const temporaryArray = Object.keys(myData).map(myFireId => {
                return {
                    ...myData[myFireId],
                    id: myFireId
                }
            })
            setUsers(temporaryArray);
            console.log(users)

        } else {
            alert("error");
        }

    }
    
    const handleDelete = async (itemParam) => {
    const db = getDatabase(app);
    const dbRef = ref(db, "ss/users/"+itemParam);
    await remove(dbRef);
    window.location.reload();
  }



  return (
    <div className='container'>
      <h3>User List</h3>
      <table  className='table table-striped' border="1" cellPadding="10">
                <thead>
                    <tr>
                        <th>Id</th>
                        <th>First Name</th>
                        <th>Last Name</th>
                        <th>Address </th>
                        <th>Phone</th>
                        <th></th>
                    </tr>
                </thead>
                <tbody>
                    {users.map((item, index) => (                        
                        <tr key={index}>
                            {console.log(item)}
                            <td>{item.id}</td>
                            <td>{item.firstName}</td>
                            <td>{item.lastName}</td>
                            <td>{item.address}</td>
                            <td>{item.phone}</td>
                            <td><button onClick={ () => navigate(`/user/${item.id}`)} type="button" className='btn btn-secondary btn-sm'> Edit </button>  
                            <button onClick={ () => handleDelete(item.id)} type="button" className='btn btn-danger btn-sm'>Delete</button></td>
                        </tr>
                    ))}
                </tbody>
            </table>
            <button className='btn btn-primary' onClick={() => navigate("/add-user")}>Create User</button><br />

    </div>
  );
}

export default UserList;
