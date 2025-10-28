import { useContext, useState } from "react";
import { useNavigate } from 'react-router';
import { taskSave } from './../services/tasks';
import { toast } from 'react-toastify';
import { UserContext } from "../App";



function AddTask()
{
    const [formData,setFormData]=useState({title:'',description:''})
    // const [formData,setFormData]=useState({tId:'',title:'',description:''})

    const {user}=useContext(UserContext)

    const navigate=useNavigate()

    const handleChange=(e)=>setFormData({...formData,[e.target.id]:e.target.value})

    const handleSubmitClick=()=>
    {
        if(formData.title=='')
        {
            toast.error("Please enter task Title")
        }
        else if(formData.description=='')
        {
            toast.error("Please enter task Description")
        }
        else
        {
            const taskInfo=formData
            taskInfo.userEmail=user.email
            taskSave(taskInfo)
            toast.success("Task Saved")
            navigate("/user/tasks")
        }
    }
    

    return <div>
        <h3>Add Task</h3>

        {/* <div className='form-group mb-3'>
            <label htmlFor="taskId">Task ID</label>
            <input type="number" id="tId"  className='form-control' onChange={handleChange}/>
        </div> */}

        <div className='form-group mb-3'>
            <label htmlFor="title">Task Title</label>
            <input type="text" id="title" className='form-control' onChange={handleChange}/>
        </div>

        <div className='form-group mb-3'>
            <label htmlFor="description">Title description</label>
            <input type="text" id="description" className='form-control' onChange={handleChange}/>
        </div>
        
        <div className='form-group mb-3'>
            <button className='btn btn-primary' onClick={handleSubmitClick}>Save Task</button>
        </div>
    </div>
}

export default AddTask