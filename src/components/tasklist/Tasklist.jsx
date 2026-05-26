import React from 'react'

const Tasklist = ({ data = {} }) => {
  const tasks = Array.isArray(data.tasks) ? data.tasks : []

  const getCardStyles = (task) => {
    if (task.completed) {
      return 'bg-green-400'
    }

    if (task.failed) {
      return 'bg-red-400'
    }

    if (task.active) {
      return 'bg-blue-400'
    }

    return 'bg-amber-400'
  }

  const getBadgeStyles = (task) => {
    if (task.completed) {
      return 'bg-green-700'
    }

    if (task.failed) {
      return 'bg-red-700'
    }

    if (task.active) {
      return 'bg-blue-700'
    }

    return 'bg-amber-700'
  }

  if (tasks.length === 0) {
    return (
      <div className='mt-10 rounded-xl bg-zinc-800 p-8 text-center text-gray-200'>
        No tasks assigned yet.
      </div>
    )
  }

  return (
    <div id='tasklist' className='overflow-auto py-5 w-full mt-10 flex items-stretch justify-start gap-5 flex-nowrap'>
      {tasks.map((task, index) => (
        <div
          key={`${task.title}-${index}`}
          className={`flex-shrink-0 h-full w-[300px] rounded-xl p-5 text-black ${getCardStyles(task)}`}
        >
          <div className='flex justify-between items-center'>
            <h3 className={`text-sm px-3 py-1 rounded text-white ${getBadgeStyles(task)}`}>
              {task.completed ? 'Completed' : task.failed ? 'Failed' : task.active ? 'Active' : 'New'}
            </h3>
            <h4 className='text-sm'>
              {task.date || 'No date'}
            </h4>
          </div>

          <h2 className='mt-5 text-2xl font-semibold'>
            {task.title || 'Untitled Task'}
          </h2>

          <p className='text-sm mt-2'>
            {task.description || 'No description provided.'}
          </p>

          <p className='text-sm mt-4 font-medium'>
            {task.category || 'General'}
          </p>
        </div>
      ))}
    </div>
  )
}

export default Tasklist