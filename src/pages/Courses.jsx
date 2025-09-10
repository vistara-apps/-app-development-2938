import React, { useState } from 'react'
import Card from '../components/Card'
import Button from '../components/Button'
import ProgressBar from '../components/ProgressBar'
import { useApp } from '../context/AppContext'
import { Clock, Users, BookOpen, Play, Star } from 'lucide-react'

const Courses = () => {
  const { data } = useApp()
  const [selectedCourse, setSelectedCourse] = useState(null)

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">Courses</h1>
          <p className="text-text-secondary mt-1">Explore and enroll in learning paths</p>
        </div>
        <Button variant="primary">
          <BookOpen size={16} className="mr-2" />
          Create Course
        </Button>
      </div>

      {/* Course Filters */}
      <Card>
        <div className="flex flex-wrap gap-4">
          <Button variant="outline" size="sm">All Courses</Button>
          <Button variant="ghost" size="sm">Active</Button>
          <Button variant="ghost" size="sm">Completed</Button>
          <Button variant="ghost" size="sm">Upcoming</Button>
        </div>
      </Card>

      {/* Featured Course */}
      <Card elevated className="gradient-bg text-white">
        <div className="flex flex-col lg:flex-row items-center justify-between">
          <div className="flex-1 mb-4 lg:mb-0">
            <h2 className="text-2xl font-bold mb-2">Featured: Advanced React Development</h2>
            <p className="text-blue-100 mb-4">Master modern React patterns, hooks, and state management with hands-on projects</p>
            <div className="flex items-center space-x-6 text-sm">
              <div className="flex items-center">
                <Clock size={16} className="mr-1" />
                <span>8 weeks</span>
              </div>
              <div className="flex items-center">
                <Users size={16} className="mr-1" />
                <span>24 students</span>
              </div>
              <div className="flex items-center">
                <Star size={16} className="mr-1" />
                <span>4.8 rating</span>
              </div>
            </div>
          </div>
          <div className="text-center">
            <Button variant="secondary" size="lg">
              <Play size={16} className="mr-2" />
              Continue Learning
            </Button>
          </div>
        </div>
      </Card>

      {/* Course Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {data.courses.map((course) => (
          <Card key={course.courseId} className="hover:border-primary/50 cursor-pointer transition-all">
            <div className="flex justify-between items-start mb-4">
              <div className="flex-1">
                <h3 className="font-semibold text-text-primary mb-2">{course.title}</h3>
                <p className="text-text-secondary text-sm mb-3">{course.description}</p>
              </div>
              <div className="ml-4">
                <ProgressBar value={course.completionRate} variant="circular" className="w-16 h-16" />
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-text-secondary">Progress</span>
                <span className="text-text-primary font-medium">{course.completionRate}%</span>
              </div>
              
              <div className="flex items-center justify-between text-sm">
                <span className="text-text-secondary">Students</span>
                <span className="text-text-primary">{course.enrolledStudents}</span>
              </div>

              <div className="flex items-center justify-between text-sm">
                <span className="text-text-secondary">Duration</span>
                <span className="text-text-primary">8 weeks</span>
              </div>

              <div className="flex flex-wrap gap-1 mt-3">
                {course.competenciesCovered.slice(0, 3).map((skill, idx) => (
                  <span key={idx} className="px-2 py-1 bg-primary/20 text-primary text-xs rounded-md">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-gray-700">
              <Button variant="outline" className="w-full">
                View Details
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {/* Course Creation Modal */}
      {selectedCourse && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <Card className="max-w-2xl w-full">
            <h2 className="text-xl font-bold text-text-primary mb-4">Course Details</h2>
            <Button variant="ghost" onClick={() => setSelectedCourse(null)}>Close</Button>
          </Card>
        </div>
      )}
    </div>
  )
}

export default Courses