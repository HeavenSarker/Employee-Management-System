import React, { useContext, useState } from 'react'
import { AuthContext } from './context/Authcontext'
import Login from './components/auth/Login'
import EmployeeDashboard from './components/dashboard/EmployeeDashboard'
import AdminDashboard from './components/dashboard/AdminDashboard'
import { setLocalStorage } from './utils/Localstorage'

const App = () => {
  const [user, setUser] = useState(null)
  const [loggedInUserData, setLoggedInuserData] = useState(null)
  const authData = useContext(AuthContext)

  const handleLogin = (email, password) => {
    if (email === 'admin@gmail.com' && password === '123') {
      setUser({ role: 'admin', email })
      localStorage.setItem('loggedInUser', JSON.stringify({ role: 'admin' }))
      return
    }

    setLocalStorage()

    const employees = authData.employees.length > 0
      ? authData.employees
      : JSON.parse(localStorage.getItem('Employee') || '[]')

    const employee = employees.find((e) => e.email === email && e.password === password)

    if (employee) {
      setUser({ role: 'employee', email: employee.email })
      setLoggedInuserData(employee)
      localStorage.setItem('loggedInUser', JSON.stringify({ role: 'employee' }))
      return
    }

    alert('Invalid Credentials')
  }

  return (
    <>
      {!user ? (
        <Login onLogin={handleLogin} />
      ) : user.role === 'admin' ? (
        <AdminDashboard changeUser={setUser} user={user} />
      ) : (
        <EmployeeDashboard  changeUser={setUser}  data={loggedInUserData} />
      )}
    </>
  )
}

export default App
