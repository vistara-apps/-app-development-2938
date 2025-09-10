import React from 'react'
import Card from '../components/Card'
import Button from '../components/Button'
import ProgressBar from '../components/ProgressBar'
import { useApp } from '../context/AppContext'
import { FolderOpen, Calendar, Users, CheckCircle, Clock, Plus } from 'lucide-react'

const Projects = () => {
  const { data } = useApp()

  const getStatusColor = (status) => {
    switch(status) {
      case 'completed': return 'text-green-400 bg-green-400/20'
      case 'in-progress': return 'text-yellow-400 bg-yellow-400/20'
      case 'submitted': return 'text-blue-400 bg-blue-400/20'
      default: return 'text-gray-400 bg-gray-400/20'
    }
  }

  const getStatusIcon = (status) => {
    switch(status) {
      case 'completed': return CheckCircle
      case 'submitted': return CheckCircle
      default: return Clock
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">Projects</h1>
          <p className="text-text-secondary mt-1">Track your assignments and collaborations</p>
        </div>
        <Button variant="primary">
          <Plus size={16} className="mr-2" />
          New Project
        </Button>
      </div>

      {/* Project Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm">Total Projects</p>
              <p className="text-2xl font-bold text-text-primary">{data.projects.length}</p>
            </div>
            <FolderOpen className="text-blue-400" size={24} />
          </div>
        </Card>
        
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm">Completed</p>
              <p className="text-2xl font-bold text-text-primary">1</p>
            </div>
            <CheckCircle className="text-green-400" size={24} />
          </div>
        </Card>
        
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm">In Progress</p>
              <p className="text-2xl font-bold text-text-primary">1</p>
            </div>
            <Clock className="text-yellow-400" size={24} />
          </div>
        </Card>
      </div>

      {/* Active Projects */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {data.projects.map((project) => {
          const cohort = data.cohorts.find(c => c.cohortId === project.cohortId)
          const course = data.courses.find(c => c.courseId === cohort?.courseId)
          const StatusIcon = getStatusIcon(project.submissionStatus)
          
          return (
            <Card key={project.projectId} className="relative">
              <div className="flex justify-between items-start mb-4">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-text-primary mb-1">{project.title}</h3>
                  <p className="text-text-secondary text-sm mb-2">{project.description}</p>
                  <p className="text-xs text-text-secondary">{course?.title} • {cohort?.name}</p>
                </div>
                <div className={`flex items-center px-2 py-1 rounded-full text-xs ${getStatusColor(project.submissionStatus)}`}>
                  <StatusIcon size={12} className="mr-1" />
                  {project.submissionStatus.replace('-', ' ')}
                </div>
              </div>

              <div className="space-y-3 mb-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center text-text-secondary">
                    <Calendar size={16} className="mr-2" />
                    <span className="text-sm">Due Date</span>
                  </div>
                  <span className="text-text-primary text-sm">{project.dueDate}</span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center text-text-secondary">
                    <Users size={16} className="mr-2" />
                    <span className="text-sm">Team Size</span>
                  </div>
                  <span className="text-text-primary text-sm">{project.teamMembers.length} members</span>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mb-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-text-secondary">Progress</span>
                  <span className="text-sm text-text-primary">
                    {project.submissionStatus === 'completed' ? '100%' : 
                     project.submissionStatus === 'submitted' ? '90%' : '65%'}
                  </span>
                </div>
                <ProgressBar 
                  value={project.submissionStatus === 'completed' ? 100 : 
                         project.submissionStatus === 'submitted' ? 90 : 65} 
                />
              </div>

              {/* Team Members */}
              <div className="flex items-center justify-between pt-4 border-t border-gray-700">
                <div className="flex -space-x-2">
                  {project.teamMembers.slice(0, 3).map((memberId, idx) => (
                    <div key={idx} className="w-8 h-8 bg-gradient-to-r from-primary to-accent rounded-full border-2 border-surface flex items-center justify-center">
                      <span className="text-white text-xs font-medium">{idx + 1}</span>
                    </div>
                  ))}
                  {project.teamMembers.length > 3 && (
                    <div className="w-8 h-8 bg-gray-600 rounded-full border-2 border-surface flex items-center justify-center">
                      <span className="text-white text-xs">+{project.teamMembers.length - 3}</span>
                    </div>
                  )}
                </div>
                <Button variant="outline" size="sm">
                  View Details
                </Button>
              </div>
            </Card>
          )
        })}
      </div>

      {/* Project Timeline */}
      <Card>
        <h3 className="text-lg font-semibold text-text-primary mb-4">Project Timeline</h3>
        <div className="space-y-4">
          <div className="flex items-center space-x-4">
            <div className="w-3 h-3 bg-green-400 rounded-full"></div>
            <div className="flex-1">
              <p className="text-text-primary text-sm font-medium">E-commerce Dashboard - Submitted</p>
              <p className="text-text-secondary text-xs">Completed on time • 2 days ago</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
            <div className="flex-1">
              <p className="text-text-primary text-sm font-medium">Task Management App - In Progress</p>
              <p className="text-text-secondary text-xs">Due in 5 days • 65% complete</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="w-3 h-3 bg-gray-400 rounded-full"></div>
            <div className="flex-1">
              <p className="text-text-primary text-sm font-medium">Data Visualization Dashboard - Upcoming</p>
              <p className="text-text-secondary text-xs">Starts next week</p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}

export default Projects