import React, { createContext, useContext, useState } from 'react'
import { mockData } from '../data/mockData'

const AppContext = createContext()

export const useApp = () => {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}

export const AppProvider = ({ children }) => {
  const [user] = useState(mockData.currentUser)
  const [data] = useState(mockData)

  return (
    <AppContext.Provider value={{ user, data }}>
      {children}
    </AppContext.Provider>
  )
}