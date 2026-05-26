import React from 'react'

const Header = (props) => {
  const displayName = props.data?.firstName || props.data?.firstname || props.title || 'User'

  const logOutUser = () => {
    localStorage.setItem('loggedInUser', '')
    props.changeUser('')
  }

  return (
    <div className='flex items-end justify-between'>
      <div>
        <h1 className='text-2xl font-medium'>
          <span className='font-semibold text-white text-3xl'>
            {displayName}
          </span>
        </h1>
        <p className='text-sm text-gray-300 mt-1'>
        </p>
      </div>

      <button className='bg-red-600 text-white text-lg font-medium px-5 py-3 rounded-sm' onClick={logOutUser}>
        Log out
      </button>
    </div>
  )
}

export default Header