import { useContext, useState } from 'react';
import { useNavigate, Link } from 'react-router';
import { findUserByCredentials } from './../services/users';
import { toast } from 'react-toastify';
import { UserContext } from '../App';


function Login() {
    const [formData, setFormdata] = useState({ email: '', passwd: '' })

    const navigate = useNavigate()
    const {setUser}=useContext(UserContext)

    const handleChange = (e) => setFormdata({ ...formData, [e.target.id]: e.target.value })

    const handleSubmitClick = () => {
        try {
            const user = findUserByCredentials(formData)
            setUser(user)
            navigate("/user/tasks")
        }
        catch (err) {
            toast.error("Invalid email or password.")
        }
    }


    return <div className='col-6 m-3 p-3 box border border-2'>
        <h3>Login</h3>
        
        <div className='form-group mb-3'>
            <label htmlFor='email'>Email: </label>
            <input type='text' id='email' className='form-control' onChange={handleChange} />
        </div>


        <div className='form-group mb-3'>
            <label htmlFor='passwd'>Password: </label>
            <input type='password' id='passwd' className='form-control' onChange={handleChange} />
        </div>


        <div className='form-group mb-3'>
            <button className='btn btn-primary mx-3' onClick={handleSubmitClick}>Sign In</button>
            <Link className='btn btn-secondary mx-3' to="/register">Sign Up</Link>
        </div>

    </div>
}

export default Login