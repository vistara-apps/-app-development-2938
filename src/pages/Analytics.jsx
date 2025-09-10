import React from 'react'
import Card from '../components/Card'
import { useApp } from '../context/AppContext'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts'
import { TrendingUp, Users, BookOpen, Award } from 'lucide-react'

const Analytics = () => {
  const { data } = useApp()

  const pieChartData = [
    { name: 'Completed', value: 35, color: '#10B981' },
    { name: 'In Progress', value: 45, color: '#3B82F6' },
    { name: 'Not Started', value: 20, color: '#6B7280' }
  ]

  const performanceData = [
    { category: 'Assignments', score: 85 },
    { category: 'Participation', score: 92 },
    { category: 'Peer Reviews', score: 78 },
    { category: 'Projects', score: 88 }
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-text-primary">Analytics</h1>
        <p className="text-text-secondary mt-1">Track your learning progress and performance</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm">Completion Rate</p>
              <p className="text-2xl font-bold text-text-primary">78%</p>
              <p className="text-green-400 text-xs flex items-center mt-1">
                <TrendingUp size={12} className="mr-1" />
                +5% from last month
              </p>
            </div>
            <div className="p-3 bg-green-500/20 rounded-lg">
              <Award className="text-green-400" size={24} />
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm">Active Courses</p>
              <p className="text-2xl font-bold text-text-primary">3</p>
              <p className="text-blue-400 text-xs flex items-center mt-1">
                <BookOpen size={12} className="mr-1" />
                2 new this month
              </p>
            </div>
            <div className="p-3 bg-blue-500/20 rounded-lg">
              <BookOpen className="text-blue-400" size={24} />
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm">Study Hours</p>
              <p className="text-2xl font-bold text-text-primary">124</p>
              <p className="text-purple-400 text-xs flex items-center mt-1">
                <TrendingUp size={12} className="mr-1" />
                This month
              </p>
            </div>
            <div className="p-3 bg-purple-500/20 rounded-lg">
              <TrendingUp className="text-purple-400" size={24} />
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm">Peer Score</p>
              <p className="text-2xl font-bold text-text-primary">4.8</p>
              <p className="text-yellow-400 text-xs flex items-center mt-1">
                <Users size={12} className="mr-1" />
                Based on 24 reviews
              </p>
            </div>
            <div className="p-3 bg-yellow-500/20 rounded-lg">
              <Users className="text-yellow-400" size={24} />
            </div>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Learning Progress */}
        <Card>
          <h3 className="text-lg font-semibold text-text-primary mb-4">Learning Progress</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={data.analytics.engagement}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="month" stroke="#9CA3AF" />
              <YAxis stroke="#9CA3AF" />
              <Line 
                type="monotone" 
                dataKey="value" 
                stroke="#3B82F6" 
                strokeWidth={3}
                dot={{ fill: '#3B82F6', strokeWidth: 2, r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        {/* Course Completion */}
        <Card>
          <h3 className="text-lg font-semibold text-text-primary mb-4">Course Completion Status</h3>
          <div className="flex justify-center">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={pieChartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieChartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center space-x-6 mt-4">
            {pieChartData.map((item, index) => (
              <div key={index} className="flex items-center">
                <div className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: item.color }}></div>
                <span className="text-sm text-text-secondary">{item.name}: {item.value}%</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Performance Breakdown */}
      <Card>
        <h3 className="text-lg font-semibold text-text-primary mb-4">Performance Breakdown</h3>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={performanceData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="category" stroke="#9CA3AF" />
            <YAxis stroke="#9CA3AF" />
            <Bar dataKey="score" fill="url(#colorGradient)" radius={[4, 4, 0, 0]} />
            <defs>
              <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3B82F6" />
                <stop offset="100%" stopColor="#A855F7" />
              </linearGradient>
            </defs>
          </BarChart>
        </ResponsiveContainer>
      </Card>

      {/* Detailed Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card>
          <h4 className="font-semibold text-text-primary mb-3">Top Skills</h4>
          <div className="space-y-3">
            {data.analytics.skillProgress.slice(0, 3).map((skill, index) => (
              <div key={index} className="flex justify-between items-center">
                <span className="text-text-secondary text-sm">{skill.skill}</span>
                <span className="text-text-primary font-medium">{skill.progress}%</span>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <h4 className="font-semibold text-text-primary mb-3">This Week</h4>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-text-secondary text-sm">Hours Studied</span>
              <span className="text-text-primary font-medium">24h</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-text-secondary text-sm">Lessons Completed</span>
              <span className="text-text-primary font-medium">8</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-text-secondary text-sm">Projects Submitted</span>
              <span className="text-text-primary font-medium">2</span>
            </div>
          </div>
        </Card>

        <Card>
          <h4 className="font-semibold text-text-primary mb-3">Achievements</h4>
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <Award className="text-yellow-400" size={16} />
              <span className="text-text-primary text-sm">Fast Learner</span>
            </div>
            <div className="flex items-center space-x-2">
              <Award className="text-green-400" size={16} />
              <span className="text-text-primary text-sm">Team Player</span>
            </div>
            <div className="flex items-center space-x-2">
              <Award className="text-blue-400" size={16} />
              <span className="text-text-primary text-sm">Consistent</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}

export default Analytics