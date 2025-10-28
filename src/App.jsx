import { createContext, useState } from 'react'
import './App.css'
import { Routes, Route, Link } from 'react-router';
import Login from './components/Login';
import Register from './components/Resgister';
import TaskList from './components/TaskList';
import AddTask from './components/AddTask';
import Logout from './components/Logout';
import UserLayout from './components/UserLayout';



export const UserContext = createContext({})



function App() {
  const [user, setUser] = useState(null)

  return (
    <div>
      <h1>Task Manager</h1>


      <hr />
      {/* <UserContext.Provider value={{ user, setUser }}>
        <Routes>
          <Route index element=<Login /> />
          <Route path="/login" element=<Login /> />
          <Route path="/register" element=<Register /> />
          <Route path="/user/tasks" element=<TaskList /> />
          <Route path="/addtask" element=<AddTask /> />
          <Route path="/logout" element=<Logout /> />
        </Routes>
      </UserContext.Provider> */}

      <UserContext.Provider value={{ user, setUser }}>
        <Routes>
          <Route index element=<Login /> />
          <Route path="/login" element=<Login /> />
          <Route path="/register" element=<Register /> />

          <Route path='/user' element=<UserLayout /> >
            <Route path='tasks' element=<TaskList /> />
            <Route path='addtask' element=<AddTask /> />
          </Route>

          <Route path="/logout" element=<Logout /> />
        </Routes>
      </UserContext.Provider>
    </div >
  )
}

export default App
