import React, { useState } from 'react'
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import Dashboard from './pages/Dashboard'
import Courses from './pages/Courses'
import Cohorts from './pages/Cohorts'
import Analytics from './pages/Analytics'
import Projects from './pages/Projects'
import Competencies from './pages/Competencies'
import { AppProvider } from './context/AppContext'

function App() {
  const [currentPage, setCurrentPage] = useState('dashboard')
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)

  const renderPage = () => {
    switch(currentPage) {
      case 'dashboard': return <Dashboard />
      case 'courses': return <Courses />
      case 'cohorts': return <Cohorts />
      case 'projects': return <Projects />
      case 'competencies': return <Competencies />
      case 'analytics': return <Analytics />
      default: return <Dashboard />
    }
  }

  return (
    <AppProvider>
      <div className="min-h-screen bg-bg flex">
        <Sidebar 
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          collapsed={sidebarCollapsed}
          setCollapsed={setSidebarCollapsed}
        />
        <div className={`flex-1 flex flex-col transition-all duration-300 ${sidebarCollapsed ? 'ml-16' : 'ml-64'}`}>
          <Header />
          <main className="flex-1 p-6 max-w-screen-2xl mx-auto w-full">
            {renderPage()}
          </main>
        </div>
      </div>
    </AppProvider>
  )
}

export default App