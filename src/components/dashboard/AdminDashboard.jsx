import React from 'react'
import Header from '../others/Header'
import Createtask from '../others/Createtask'
import Alltask from '../others/Alltask'

const AdminDashboard = (props) => {
  return (
    <div className='h-screen w-full  p-7 bg-black'>
      <Header changeUser={props.changeUser} title="Admin Dashboard" />
      <Createtask />
      <Alltask />
    </div>
  )
}

export default AdminDashboard