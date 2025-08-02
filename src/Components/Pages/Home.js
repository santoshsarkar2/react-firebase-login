import React, { useState, useEffect } from 'react'
import app from "../FireBase/firebase";
import { onValue, getDatabase, ref, remove } from "firebase/database";
import { useNavigate } from 'react-router-dom';



const Home = () => {

  const navigate = useNavigate();
  let [sample1, setSample1] = useState([]);

  // useEffect(() => {
  //     fetchData();

  // },[])
  useEffect(() => {
    const db = getDatabase(app);
    const usersRef = ref(db, 'ss/users');
    onValue(usersRef, (snapshot) => {
      const data = snapshot.val();
      const loadedUsers = [];
      for (let id in data) {
        loadedUsers.push({ id, ...data[id] });
      }
      setSample1(loadedUsers);
    });
  }, []);
/*

  const fetchData = async () => {
    const db = getDatabase(app);
    const dbRef = ref(db, "ss/sample1");
    const snapshot = await get(dbRef);
    if (snapshot.exists()) {
      const myData = snapshot.val();
      const temporaryArray = Object.keys(myData).map(myFireId => {
        return {
          ...myData[myFireId],
          id: myFireId
        }
      })
      setSample1(temporaryArray);
      console.log(sample1)

    } else {
      alert("error");
    }

  }
*/
  const deleteItem = async (itemParam) => {
    const db = getDatabase(app);
    const dbRef = ref(db, "ss/sample1/" + itemParam);
    await remove(dbRef);
    window.location.reload();
  }
  return (
    <>
      <div className='container'>

        <h1>READ From FireBase Database</h1>
        {/* {<button onClick={fetchData}> Display Data </button>} */}

        <table className='table table-striped' border="1" cellPadding="10">
          <thead>
            <tr>
              <th>Id</th>
              <th>First Name</th>
              <th>Last Name</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {sample1.map((item, index) => (
              <tr key={index}>
                {console.log(item)}
                <td>{item.id}</td>
                <td>{item.firstName}</td>
                <td>{item.lastName}</td>
                <td><button onClick={() => navigate(`/updatewrite/${item.id}`)} type="button" className='btn btn-secondary btn-sm'> Edit </button>
                  <button onClick={() => deleteItem(item.id)} type="button" className='btn btn-danger btn-sm'>Delete</button></td>
              </tr>
            ))}
          </tbody>
        </table>






        <button className='btn btn-primary' onClick={() => navigate("/write")}>Create Item</button><br />


      </div>
    </>
  )
}

export default Home
