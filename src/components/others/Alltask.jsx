import React, { useContext } from 'react'
import { AuthContext } from '../../context/Authcontext'

const Alltask = () => {
  const { userData, setUserData } = useContext(AuthContext)
  const employees = userData?.employees || []

  return (
    <div className="bg-[#1c1c1c] rounded p-5 mt-5 h-60 ">
      <div className="bg-red-200 py-2 px-4 flex justify-between rounded mb-2">
        <h2 className="w-1/5 ">Employee</h2>
        <h3 className="w-1/5 ">New Task</h3>
        <h5 className="w-1/5 ">Active Task</h5>
        <h5 className="w-1/5 ">Completed Task</h5>
        <h5 className="w-1/5 ">Failed Task</h5>
      </div>

      <div className="h-[80%] overflow-auto">
        {employees.map((elem, idx) => (
          <div
            key={idx}
            onClick={() => setUserData((prev) => ({
              ...prev,
              selectedEmployee: elem
            }))}
            className="border-emerald-500 border-2 py-2 px-4 flex justify-between rounded mb-2 cursor-pointer"
          >
            <h2 className="w-1/5 text-white">{elem.firstName}</h2>
            <h3 className="w-1/5 text-blue-600">{elem.taskStats?.newTask ?? 0}</h3>
            <h5 className="w-1/5 text-white">{elem.taskStats?.active ?? 0}</h5>
            <h5 className="w-1/5 text-pink-500">{elem.taskStats?.completed ?? 0}</h5>
            <h5 className="w-1/5 text-amber-300">{elem.taskStats?.failed ?? 0}</h5>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Alltask