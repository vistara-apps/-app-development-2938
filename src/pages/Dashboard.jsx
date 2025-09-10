import React from 'react'
import Card from '../components/Card'
import ProgressBar from '../components/ProgressBar'
import Button from '../components/Button'
import { useApp } from '../context/AppContext'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, LineChart, Line } from 'recharts'
import { BookOpen, Users, Target, TrendingUp, Award, Clock } from 'lucide-react'

const Dashboard = () => {
  const { user, data } = useApp()

  const stats = [
    { label: 'Active Courses', value: '3', icon: BookOpen, color: 'text-blue-400' },
    { label: 'Cohort Members', value: '28', icon: Users, color: 'text-green-400' },
    { label: 'Completed Projects', value: '12', icon: Target, color: 'text-purple-400' },
    { label: 'Skill Progress', value: '75%', icon: TrendingUp, color: 'text-orange-400' }
  ]

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="gradient-bg rounded-lg p-8 text-white">
        <h1 className="text-3xl font-bold mb-2">Welcome back, {user.username}!</h1>
        <p className="text-blue-100 mb-6">Continue your learning journey and track your progress</p>
        <div className="flex flex-col sm:flex-row gap-4">
          <Button variant="secondary">Browse Courses</Button>
          <Button variant="outline">Join New Cohort</Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <Card key={index} className="relative overflow-hidden">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-text-secondary text-sm font-medium">{stat.label}</p>
                  <p className="text-2xl font-bold text-text-primary mt-1">{stat.value}</p>
                </div>
                <div className={`p-3 rounded-lg bg-gray-800 ${stat.color}`}>
                  <Icon size={24} />
                </div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-accent"></div>
            </Card>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Learning Progress */}
        <Card>
          <h3 className="text-lg font-semibold text-text-primary mb-4">Learning Progress</h3>
          <div className="space-y-4">
            {data.analytics.skillProgress.map((skill, index) => (
              <div key={index}>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-text-primary">{skill.skill}</span>
                  <span className="text-sm text-text-secondary">{skill.progress}%</span>
                </div>
                <ProgressBar value={skill.progress} />
              </div>
            ))}
          </div>
        </Card>

        {/* Engagement Chart */}
        <Card>
          <h3 className="text-lg font-semibold text-text-primary mb-4">Monthly Engagement</h3>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={data.analytics.engagement}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="month" stroke="#9CA3AF" />
              <YAxis stroke="#9CA3AF" />
              <Line 
                type="monotone" 
                dataKey="value" 
                stroke="url(#colorGradient)" 
                strokeWidth={3}
                dot={{ fill: '#3B82F6', strokeWidth: 2, r: 4 }}
              />
              <defs>
                <linearGradient id="colorGradient" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#3B82F6" />
                  <stop offset="100%" stopColor="#A855F7" />
                </linearGradient>
              </defs>
            </LineChart>
          </ResponsiveContainer>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Active Courses */}
        <Card className="lg:col-span-2">
          <h3 className="text-lg font-semibold text-text-primary mb-4">Active Courses</h3>
          <div className="space-y-4">
            {data.courses.slice(0, 3).map((course) => (
              <div key={course.courseId} className="flex items-center justify-between p-4 bg-gray-800/50 rounded-lg">
                <div className="flex-1">
                  <h4 className="font-medium text-text-primary">{course.title}</h4>
                  <p className="text-sm text-text-secondary">{course.description}</p>
                  <div className="mt-2">
                    <ProgressBar value={course.completionRate} className="w-full" />
                  </div>
                </div>
                <div className="ml-4 text-right">
                  <p className="text-sm font-medium text-text-primary">{course.completionRate}%</p>
                  <p className="text-xs text-text-secondary">Complete</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Quick Actions */}
        <Card>
          <h3 className="text-lg font-semibold text-text-primary mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <Button variant="outline" className="w-full justify-start">
              <BookOpen size={16} className="mr-2" />
              Start New Course
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <Users size={16} className="mr-2" />
              Join Cohort
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <Target size={16} className="mr-2" />
              View Projects
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <Award size={16} className="mr-2" />
              Track Skills
            </Button>
          </div>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card>
        <h3 className="text-lg font-semibold text-text-primary mb-4">Recent Activity</h3>
        <div className="space-y-4">
          <div className="flex items-center space-x-3 p-3 bg-gray-800/30 rounded-lg">
            <div className="w-2 h-2 bg-green-400 rounded-full"></div>
            <div className="flex-1">
              <p className="text-text-primary text-sm">Completed project submission for "E-commerce Dashboard"</p>
              <p className="text-text-secondary text-xs">2 hours ago</p>
            </div>
          </div>
          <div className="flex items-center space-x-3 p-3 bg-gray-800/30 rounded-lg">
            <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
            <div className="flex-1">
              <p className="text-text-primary text-sm">Received feedback on "React Hooks Implementation"</p>
              <p className="text-text-secondary text-xs">5 hours ago</p>
            </div>
          </div>
          <div className="flex items-center space-x-3 p-3 bg-gray-800/30 rounded-lg">
            <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
            <div className="flex-1">
              <p className="text-text-primary text-sm">Joined new cohort "React Pros Winter 2024"</p>
              <p className="text-text-secondary text-xs">1 day ago</p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}

export default Dashboard