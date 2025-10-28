import { useContext, useEffect } from 'react';
import { Link } from 'react-router';
import { UserContext } from '../App';

function Logout()
{
    const{setUser}=useContext(UserContext)

    

    useEffect(()=>
    {
        setUser(null)
    })

    return <div>
        <h1>Thank You</h1>
        <h5>Thank you for using Task Manager</h5>
        <Link className='btn btn-primary' to={'/login'}>LogIn again</Link>
    </div>
}

export default Logout