import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { toast } from 'sonner'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { DeleteOutlined, EditOutlined } from '@ant-design/icons'

const Task = () => {
  const [task, setTask] = useState(null)
  const params = useParams()
  const navigate = useNavigate()
  const API = import.meta.env.VITE_API_URL

  useEffect(() => {
    getTask()
  }, [])

  const deleteTask = async (id) => {
    try {
      const { data } = await axios.delete(
        `${API}/api/tasks/delete-task/${id}`
      )

      if (data && data.success) {
        toast.success(data.message)
        navigate('/dashboard/tasks/')
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      console.log(error)
      toast.error(`Error in delete task ${error}`)
    }
  }

  const getTask = async () => {
    try {
      const { data } = await axios.get(
        `${API}/api/tasks/single-task/${params.slug}`
      )
      if (data && data.success) {
        setTask(data.task)
      }
    } catch (error) {
      console.log(error)
      toast.error(`Error in fetching task ${error}`)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-100 via-sky-100 to-indigo-100 p-6">
      {task ? (
        <div
          className={`max-w-lg w-full p-6 rounded-2xl shadow-xl transition hover:shadow-2xl ${task.cardColor}`}
        >
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-4">
            {task.name}
          </h3>

          <p className="text-lg text-gray-800 mb-4">
            {task.description}
          </p>

          <div className="space-y-2 text-gray-900">
            <p className="font-mono">
              Status: <span className="font-semibold">{task.status}</span>
            </p>
            <p className="font-mono">
              Frequency:{' '}
              <span className="font-semibold">{task.frequency}</span>
            </p>
            <p className="font-mono">
              Days: <span className="font-semibold">{task.days}</span>
            </p>
            <p className="font-mono">
              Repeat: <span className="font-semibold">{task.repeat}</span>
            </p>
            <p className="font-mono">
              Tags: <span className="font-semibold">{task.tag}</span>
            </p>
            <p className="font-mono text-sm text-gray-700">
              Created At:{' '}
              <span className="font-semibold">
                {new Date(task.createdAt).toLocaleString()}
              </span>
            </p>
          </div>

          <div className="flex space-x-3.5 gap-7 mt-6 bg-gray-100 p-3 rounded-xl">
            <button
              onClick={() => deleteTask(task._id)}
              className="p-3 bg-red-500 hover:bg-red-600 text-white rounded-lg transition"
            >
              <DeleteOutlined />
            </button>

            <Link
              to={`/dashboard/update-task/${task.slug}`}
              className="p-3 bg-indigo-500 hover:bg-indigo-600 text-white rounded-lg transition"
            >
              <EditOutlined />
            </Link>
          </div>
        </div>
      ) : (
        <div className="text-gray-600 text-lg animate-pulse">
          Loading task...
        </div>
      )}
    </div>
  )
}

export default Task
