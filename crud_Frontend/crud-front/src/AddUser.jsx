import axios from 'axios'
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

function AddUser() {

    let navigate = useNavigate();
    const[user,setUser] = useState({
        name:"",
        username:"",
        email:""
    })

    const{name,username,email} = user

    const onInputChange=(e)=>{
        setUser({...user , [e.target.name] : e.target.value});
    }

    const onSubmit = async (e) => {
        e.preventDefault();
        await axios.post("http://localhost:8080/user", user);
        navigate("/");

    }
  return (
    <div>
      <div className="container">
        <div className="row">
            <div className="col-md-6 offset-md-3 border rounded p-4 mt-2">
                <h2 className='text-center '>Registered User</h2>
                <form onSubmit={(e)=> onSubmit(e)}>
                <div className="mb-3">
                    <label htmlFor="Name" className='form-label'>
                        Name
                    </label>
                    <input name='name' type='text' className='form-control' placeholder='Enter your name' 
                    value={name} 
                    onChange={(e)=> onInputChange(e)}/>
                </div>
                <div className="mb-3">
                    <label htmlFor="Name" className='form-label'>
                        User Name
                    </label>
                    <input name='username' type='text' className='form-control' placeholder='Enter your name'
                    value={username} 
                    onChange={(e)=> onInputChange(e)}/>
                </div>
                <div className="mb-3">
                    <label htmlFor="email" className='form-label'>
                        Email
                    </label>
                    <input name='email' text='text' className='form-control' placeholder='Enter your name'
                    value={email} 
                    onChange={(e)=> onInputChange(e)}/>
                </div>
                <button type='submit' className='btn btn-primary text-center '>Submit</button>
              <Link to={"/"}><button type='submit' className='btn btn-outline-danger text-center mx-2 '>Cancel</button></Link>
              </form>
            </div>
        </div>
      </div>
    </div>
  )
}

export default AddUser
