import React, { useContext, useState } from 'react'
import { AuthContext } from '../../context/Authcontext'

const Createtask = () => {
  
const { userData, setUserData } = useContext(AuthContext)
  const Employee = userData?.employees || []



  const [taskTitle, setTaskTitle] = useState('')
  const [taskDescription, setTaskDescription] = useState('')
  const [taskDate, setTaskDate] = useState('')
  const [asignTo, setAsignTo] = useState('')
  const [category, setCategory] = useState('')

  const submitHandler = (e) => {
    e.preventDefault()

    const taskToCreate = {
      taskTitle,
      taskDescription,
      taskDate,
      asignTo,
      category,
      active: false,
      newTask: true,
      failed: false,
      completed: false
    }

    const employees = userData.employees


    const updatedEmployees = employees.map((elem) => {
      if (asignTo.trim().toLowerCase() === elem.firstName?.toLowerCase()) {
        return {
          ...elem,
          tasks: [...(elem.tasks || []), taskToCreate],
          taskStats: {
            ...elem.taskStats,
            newTask: (elem.taskStats?.newTask || 0) + 1
          }
        }
      }

      return elem
    })

setUserData(employees)
console.log(employees)
    localStorage.setItem('Employee', JSON.stringify(updatedEmployees))
    setUserData((prev) => ({
      ...prev,
      employees: updatedEmployees
    }))

    setTaskTitle('')
    setCategory('')
    setAsignTo('')
    setTaskDate('')
    setTaskDescription('')
  }

  return (
    <div className='p-5 bg-[#1c1c1c] mt-7 rounded '>
    <form onSubmit={(e)=>{
submitHandler (e)

    }}  className='flex flex-wrap w-full items-start justify-between'>
    
    
      <div className="w-1/2">
        
      <div className="">
        <h3 className='text-sm text-gray-300 mb-.5 ' >
        Date
      </h3>
      <input
      
value={taskDate}
 onChange={(e)=>{

setTaskDate(e.target.value)

 }}

      
      className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent text-white ' type='date'/>
      </div>

      <div className="">
        <h3 className='text-sm text-gray-300 mb-.5'>
        Asign to
      </h3>
      <input
      
      value={asignTo}

 onChange={(e)=>{

setAsignTo(e.target.value)

 }}


      className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent text-white' type='text' placeholder='employee name'/>
      </div>


      <div className="">
        <h3 className='text-sm text-gray-300 mb-.5'>Category</h3>
      <input 
      
      value={category}
 onChange={(e)=>{

setCategory(e.target.value)

 }}

      className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent text-white ' type='text' placeholder='design,dev,etc' />


      <div className="">


       <h3 className='text-sm text-gray-300 mb-.5'>
        Task Title
      </h3>
 <input 

 value={taskTitle}
 onChange={(e)=>{

setTaskTitle(e.target.value)

 }}
 className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent text-white ' type="text" placeholder="make A ui design " />
     </div>

      </div>
      </div>
     
     
      <div className="w-1/2">

        <h3 className='text-white text-2xl'>
        Description
      </h3>

       <textarea 
       
       value={taskDescription}
 onChange={(e)=>{

setTaskDescription(e.target.value)

 }}
       
       className='w-full h-44 tex-sm py-2 px-4 rounded outline-none bg-transparent border-2 border-gray-400 mb-4 text-white' placeholder="Describe the task"></textarea>
      </div>
     

      <button className='bg-emerald-500 py-3 hover:bg-emerald-900 px-5 rounded text-sm mt-4 w-full'>
        Create Task
      </button>

    </form>

  </div>

)

 }

 export default Createtask