import React, { createContext, useCallback, useEffect, useMemo, useState } from 'react'
import { setLocalStorage } from '../utils/Localstorage'

const initialUserData = {
  employees: [],
  admins: []
}

export const AuthContext = createContext({
  userData: initialUserData,
  setUserData: () => {},
  employees: [],
  admins: [],
  refreshEmployees: () => {}
})

const Authcontext = ({ children }) => {
  const [userData, setUserData] = useState(initialUserData)

  const loadUserData = useCallback(() => {
    setLocalStorage()

    setUserData({
      employees: JSON.parse(localStorage.getItem('Employee') || '[]'),
      admins: JSON.parse(localStorage.getItem('Admin') || '[]')
    })
  }, [])

  useEffect(() => {
    loadUserData()
  }, [loadUserData])

  const value = useMemo(() => ({
    userData,
    setUserData,
    employees: userData.employees,
    admins: userData.admins,
    refreshEmployees: loadUserData
  }), [loadUserData, userData])

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export default Authcontext