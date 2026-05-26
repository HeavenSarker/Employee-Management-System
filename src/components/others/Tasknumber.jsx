import React from 'react'

const Tasknumber = ({ data = {} }) => {
  const stats = data.taskStats || {
    active: 0,
    newTask: 0,
    completed: 0,
    failed: 0
  }

  return (
    <div className='flex mt-10 justify-between gap-5 w-full flex-wrap'>
      <div className='rounded-xl flex-1 min-w-[220px] bg-red-400 py-6 px-9'>
        <h2 className='text-2xl font-semibold'>{stats.newTask}</h2>
        <h3 className='text-xl font-medium'>New Tasks</h3>
      </div>

      <div className='rounded-xl flex-1 min-w-[220px] bg-blue-400 py-6 px-9'>
        <h2 className='text-2xl font-semibold'>{stats.active}</h2>
        <h3 className='text-xl font-medium'>Active Tasks</h3>
      </div>

      <div className='rounded-xl flex-1 min-w-[220px] bg-green-400 py-6 px-9'>
        <h2 className='text-2xl font-semibold'>{stats.completed}</h2>
        <h3 className='text-xl font-medium'>Completed</h3>
      </div>

      <div className='rounded-xl flex-1 min-w-[220px] bg-yellow-400 py-6 px-9'>
        <h2 className='text-2xl font-semibold'>{stats.failed}</h2>
        <h3 className='text-xl font-medium'>Failed</h3>
      </div>
    </div>
  )
}

export default Tasknumber