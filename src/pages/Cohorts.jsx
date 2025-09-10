import React from 'react'
import Card from '../components/Card'
import Button from '../components/Button'
import { useApp } from '../context/AppContext'
import { Users, Calendar, Award, MessageCircle } from 'lucide-react'

const Cohorts = () => {
  const { data } = useApp()

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">Cohorts</h1>
          <p className="text-text-secondary mt-1">Learn together with your peers</p>
        </div>
        <Button variant="primary">
          <Users size={16} className="mr-2" />
          Join Cohort
        </Button>
      </div>

      {/* Active Cohorts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {data.cohorts.map((cohort) => {
          const course = data.courses.find(c => c.courseId === cohort.courseId)
          return (
            <Card key={cohort.cohortId} className="relative">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-text-primary">{cohort.name}</h3>
                  <p className="text-text-secondary">{course?.title}</p>
                </div>
                <div className="px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-sm">
                  Active
                </div>
              </div>

              <div className="space-y-3 mb-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center text-text-secondary">
                    <Calendar size={16} className="mr-2" />
                    <span className="text-sm">Duration</span>
                  </div>
                  <span className="text-text-primary text-sm">{cohort.startDate} - {cohort.endDate}</span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center text-text-secondary">
                    <Users size={16} className="mr-2" />
                    <span className="text-sm">Members</span>
                  </div>
                  <span className="text-text-primary text-sm">{cohort.members.length} students</span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center text-text-secondary">
                    <Award size={16} className="mr-2" />
                    <span className="text-sm">Projects</span>
                  </div>
                  <span className="text-text-primary text-sm">{cohort.projects.length} assigned</span>
                </div>
              </div>

              {/* Member Avatars */}
              <div className="flex items-center justify-between pt-4 border-t border-gray-700">
                <div className="flex -space-x-2">
                  {[1,2,3,4].map((i) => (
                    <div key={i} className="w-8 h-8 bg-gradient-to-r from-primary to-accent rounded-full border-2 border-surface flex items-center justify-center">
                      <span className="text-white text-xs font-medium">{i}</span>
                    </div>
                  ))}
                  {cohort.members.length > 4 && (
                    <div className="w-8 h-8 bg-gray-600 rounded-full border-2 border-surface flex items-center justify-center">
                      <span className="text-white text-xs">+{cohort.members.length - 4}</span>
                    </div>
                  )}
                </div>
                <Button variant="outline" size="sm">
                  <MessageCircle size={14} className="mr-1" />
                  Chat
                </Button>
              </div>
            </Card>
          )
        })}
      </div>

      {/* Cohort Activity Feed */}
      <Card>
        <h3 className="text-lg font-semibold text-text-primary mb-4">Recent Cohort Activity</h3>
        <div className="space-y-4">
          <div className="flex items-start space-x-3 p-3 bg-gray-800/30 rounded-lg">
            <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
              <span className="text-white text-xs font-medium">SJ</span>
            </div>
            <div className="flex-1">
              <p className="text-text-primary text-sm">
                <span className="font-medium">Sarah Johnson</span> submitted project "E-commerce Dashboard"
              </p>
              <p className="text-text-secondary text-xs">React Pros Winter 2024 • 2 hours ago</p>
            </div>
          </div>

          <div className="flex items-start space-x-3 p-3 bg-gray-800/30 rounded-lg">
            <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
              <span className="text-white text-xs font-medium">MK</span>
            </div>
            <div className="flex-1">
              <p className="text-text-primary text-sm">
                <span className="font-medium">Mike Kumar</span> provided feedback on 3 submissions
              </p>
              <p className="text-text-secondary text-xs">Data Warriors Spring 2024 • 4 hours ago</p>
            </div>
          </div>

          <div className="flex items-start space-x-3 p-3 bg-gray-800/30 rounded-lg">
            <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center">
              <span className="text-white text-xs font-medium">AL</span>
            </div>
            <div className="flex-1">
              <p className="text-text-primary text-sm">
                <span className="font-medium">Anna Lee</span> started discussion "Best React Patterns"
              </p>
              <p className="text-text-secondary text-xs">React Pros Winter 2024 • 6 hours ago</p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}

export default Cohorts