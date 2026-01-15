import { Outlet } from 'react-router-dom'
import { useState ,useEffect } from 'react'
import axios from 'axios'
import { toast } from 'sonner'

const Dashboard = () => {
  const [tasks,setTasks] = useState([])
  const API = import.meta.env.VITE_API_URL;
  const getAllTasks = async () => {
    try{
      const {data} = await axios.get(`${API}/api/tasks/all-tasks`)
      if(data && data.success){
          setTasks(data.tasks)
          console.log(tasks)
      }
      }catch(error){
          console.log(error)
          toast.error(`Error in fetching all tasks ${error}`)
      }
  }
    useEffect(() =>{
        getAllTasks()
    },[])
  return (
    <div className='flex flex-row p-2 '>
        
        {/* Right side of Dashboard */}
        <div className=' p-10 min-h-screen w-3/4 '>
            <Outlet/>
        </div>
    </div>
  )
}
export default Dashboard
