import React from 'react'
import { Search, Bell, User } from 'lucide-react'
import { useApp } from '../context/AppContext'

const Header = () => {
  const { user } = useApp()

  return (
    <header className="bg-surface border-b border-gray-700 px-6 py-4">
      <div className="flex items-center justify-between">
        {/* Search */}
        <div className="flex-1 max-w-xl">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary" size={20} />
            <input
              type="text"
              placeholder="Search courses, cohorts, or projects..."
              className="w-full bg-bg border border-gray-600 rounded-lg pl-10 pr-4 py-2 text-text-primary placeholder-text-secondary focus:outline-none focus:border-primary transition-colors"
            />
          </div>
        </div>

        {/* User Actions */}
        <div className="flex items-center space-x-4">
          <button className="relative p-2 text-text-secondary hover:text-text-primary transition-colors">
            <Bell size={20} />
            <span className="absolute top-1 right-1 w-2 h-2 bg-accent rounded-full"></span>
          </button>
          
          <div className="flex items-center space-x-3">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-medium text-text-primary">{user.username}</p>
              <p className="text-xs text-text-secondary capitalize">{user.role}</p>
            </div>
            <img
              src={user.profilePictureUrl}
              alt="Profile"
              className="w-8 h-8 rounded-full border-2 border-primary"
            />
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header