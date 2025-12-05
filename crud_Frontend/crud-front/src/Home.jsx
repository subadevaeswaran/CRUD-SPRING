import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Navbar from './Navbar';
import { Link, useParams } from 'react-router-dom';


function Home() {
    const{id} = useParams();
    const[user,setUser] = useState([]);

    useEffect(() =>{
        loadUser();

    },[])

    const loadUser = async () =>{
        const result = await axios.get("http://localhost:8080/users");
        setUser(result.data);
    }

    const deleteUser = async (id) => {
      await axios.delete(`http://localhost:8080/user/${id}`)
      loadUser();
    }
  return (
    <>
    
    <div className='container'>
        <div className='py-4'>
            <table class="table border shadow">
  <thead>
    <tr>
      <th scope="col">id</th>
      <th scope="col">Name</th>
      <th scope="col">User Name</th>
      <th scope="col">Email</th>
      <th>Actions</th>
    </tr>
  </thead>
  <tbody>
    {user.map((users,idx)=>(
            <tr>
      <th scope="row" key={idx}>{idx+1}</th>
      <td>{users.name}</td>
      <td>{users.username}</td>
      <td>{users.email}</td>
      <td>
        <button className='btn btn-primary mx-2'>View</button>
       <Link to={`/edituser/${users.id}`} ><button className='btn btn-outline-primary mx-2'>Edit</button></Link> 
        <button className='btn btn-danger mx-2' onClick={()=> deleteUser(users.id)}>Delete</button>
      </td>
    </tr>
    ))}

  </tbody>
</table>
        </div>
      
    </div>
    </>
  )
}

export default Home
