import { useState } from 'react';
import { useNavigate, Link } from 'react-router';
import { userSave } from './../services/users';
import { toast } from 'react-toastify';



function Register()
{
    const [formData,setFormdata]=useState({name:'',email:'',passwd:''})

    const navigate=useNavigate()

    const handleChange=(e)=>setFormdata({...formData,[e.target.id]:e.target.value})

    // const handleSubmitClick=()=>
    // {
    //     const userInfo=formData
    //     userSave(userInfo)
    //     toast.success("User Registered!")
    //     navigate("/login")
    // }

    const handleSubmitClick=()=>
    {
        if(formData.name=='')
        {
            toast.error("Please enter name")
        }
        else if(formData.email=='')
        {
            toast.error("Please enter email")
        }
        else if(formData.passwd=='')
        {
            toast.error("Please enter passwd")
        }
        else
        {
            const userInfo=formData
            userSave(userInfo)
            toast.success("User Registered!")
            navigate("/login")
        }
    }


    return <div className='col-6 m-3 p-3 box border border-2'>
        <h3>Register</h3>

        <div className='form-group mb-3'>
            <label htmlFor='name'>Name: </label>
            <input type="text" id="name" className='form-control' onChange={handleChange}/>
        </div>

        <div className='form-group mb-3'>
            <label htmlFor="email">Email</label>
            <input type="email" id='email' className='form-control' onChange={handleChange}/>
        </div>
        
        <div className='form-group mb-3'>
            <label htmlFor="password">Password</label>
            <input type="password" id='passwd' className='form-control' onChange={handleChange}/>
        </div>

        <div className='form-group mb-3'>
            <button className='btn btn-primary' onClick={handleSubmitClick}>Register</button>
        </div>

        <div>
            <Link className='btn btn-secondary' to='/login'>Back to Login</Link>
        </div>
    </div>
}


export default Register