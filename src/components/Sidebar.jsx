import React from 'react'
import { 
  LayoutDashboard, 
  BookOpen, 
  Users, 
  Target, 
  FolderOpen, 
  BarChart3, 
  Settings,
  ChevronLeft,
  ChevronRight 
} from 'lucide-react'

const Sidebar = ({ currentPage, setCurrentPage, collapsed, setCollapsed }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'courses', label: 'Courses', icon: BookOpen },
    { id: 'cohorts', label: 'Cohorts', icon: Users },
    { id: 'projects', label: 'Projects', icon: FolderOpen },
    { id: 'competencies', label: 'Competencies', icon: Target },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  ]

  return (
    <div className={`fixed left-0 top-0 h-full bg-surface border-r border-gray-700 transition-all duration-300 z-30 ${collapsed ? 'w-16' : 'w-64'}`}>
      {/* Header */}
      <div className="p-4 border-b border-gray-700 flex items-center justify-between">
        {!collapsed && (
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-primary to-accent rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">E</span>
            </div>
            <span className="text-lg font-semibold text-text-primary">EduConnect</span>
          </div>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-1 hover:bg-gray-700 rounded-md transition-colors"
        >
          {collapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
        </button>
      </div>

      {/* Navigation */}
      <nav className="mt-6">
        {menuItems.map((item) => {
          const Icon = item.icon
          const isActive = currentPage === item.id
          
          return (
            <button
              key={item.id}
              onClick={() => setCurrentPage(item.id)}
              className={`w-full flex items-center px-4 py-3 text-left transition-all duration-200 ${
                isActive 
                  ? 'bg-gradient-to-r from-primary/20 to-accent/20 border-r-2 border-primary text-text-primary' 
                  : 'text-text-secondary hover:bg-gray-700/50 hover:text-text-primary'
              }`}
              title={collapsed ? item.label : ''}
            >
              <Icon size={20} className="flex-shrink-0" />
              {!collapsed && <span className="ml-3 font-medium">{item.label}</span>}
            </button>
          )
        })}
      </nav>

      {/* Settings */}
      <div className="absolute bottom-4 left-0 right-0 px-4">
        <button className="w-full flex items-center px-4 py-3 text-text-secondary hover:bg-gray-700/50 hover:text-text-primary transition-colors rounded-md">
          <Settings size={20} className="flex-shrink-0" />
          {!collapsed && <span className="ml-3 font-medium">Settings</span>}
        </button>
      </div>
    </div>
  )
}

export default Sidebar