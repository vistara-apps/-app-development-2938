import React from 'react'
import Card from '../components/Card'
import Button from '../components/Button'
import ProgressBar from '../components/ProgressBar'
import { useApp } from '../context/AppContext'
import { Target, TrendingUp, Award, Plus, Star } from 'lucide-react'

const Competencies = () => {
  const { data } = useApp()

  const skillLevels = [
    { level: 1, label: 'Beginner', color: 'text-red-400' },
    { level: 2, label: 'Novice', color: 'text-orange-400' },
    { level: 3, label: 'Intermediate', color: 'text-yellow-400' },
    { level: 4, label: 'Advanced', color: 'text-green-400' },
    { level: 5, label: 'Expert', color: 'text-blue-400' }
  ]

  const getSkillLevelInfo = (level) => {
    return skillLevels.find(s => s.level === level) || skillLevels[0]
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">Competencies</h1>
          <p className="text-text-secondary mt-1">Track and develop your skills</p>
        </div>
        <Button variant="primary">
          <Plus size={16} className="mr-2" />
          Add Skill
        </Button>
      </div>

      {/* Skill Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm">Total Skills</p>
              <p className="text-2xl font-bold text-text-primary">{data.competencies.length}</p>
            </div>
            <Target className="text-blue-400" size={24} />
          </div>
        </Card>
        
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm">Average Level</p>
              <p className="text-2xl font-bold text-text-primary">3.8</p>
            </div>
            <TrendingUp className="text-green-400" size={24} />
          </div>
        </Card>
        
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm">Certifications</p>
              <p className="text-2xl font-bold text-text-primary">5</p>
            </div>
            <Award className="text-purple-400" size={24} />
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Current Skills */}
        <Card>
          <h3 className="text-lg font-semibold text-text-primary mb-4">Current Skills</h3>
          <div className="space-y-4">
            {data.competencies.map((competency) => {
              const skillInfo = getSkillLevelInfo(competency.level)
              const progressValue = (competency.level / 5) * 100
              
              return (
                <div key={competency.competencyId} className="p-4 bg-gray-800/30 rounded-lg">
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex-1">
                      <h4 className="font-medium text-text-primary">{competency.name}</h4>
                      <p className="text-sm text-text-secondary">{competency.description}</p>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            size={16}
                            className={`${
                              i < competency.level 
                                ? 'text-yellow-400 fill-current' 
                                : 'text-gray-600'
                            }`}
                          />
                        ))}
                      </div>
                      <p className={`text-xs mt-1 ${skillInfo.color}`}>{skillInfo.label}</p>
                    </div>
                  </div>
                  <ProgressBar value={progressValue} className="h-2" />
                </div>
              )
            })}
          </div>
        </Card>

        {/* Skill Development Path */}
        <Card>
          <h3 className="text-lg font-semibold text-text-primary mb-4">Development Path</h3>
          <div className="space-y-4">
            <div className="p-4 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-lg border border-blue-500/30">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium text-text-primary">Next Goal: Advanced JavaScript</h4>
                <span className="text-sm text-blue-400">In Progress</span>
              </div>
              <p className="text-sm text-text-secondary mb-3">Master ES6+, async programming, and design patterns</p>
              <ProgressBar value={65} className="h-2" />
              <p className="text-xs text-text-secondary mt-2">2 weeks remaining</p>
            </div>

            <div className="p-4 bg-gray-800/30 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium text-text-primary">Recommended: TypeScript</h4>
                <span className="text-sm text-gray-400">Suggested</span>
              </div>
              <p className="text-sm text-text-secondary mb-3">Add type safety to your JavaScript applications</p>
              <Button variant="outline" size="sm" className="w-full">
                Start Learning
              </Button>
            </div>

            <div className="p-4 bg-gray-800/30 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium text-text-primary">Future: Node.js</h4>
                <span className="text-sm text-gray-400">Planned</span>
              </div>
              <p className="text-sm text-text-secondary mb-3">Build server-side applications with JavaScript</p>
              <Button variant="ghost" size="sm" className="w-full" disabled>
                Coming Soon
              </Button>
            </div>
          </div>
        </Card>
      </div>

      {/* Skill Progress Chart */}
      <Card>
        <h3 className="text-lg font-semibold text-text-primary mb-4">Skill Progress Over Time</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {data.analytics.skillProgress.map((skill, index) => (
            <div key={index} className="text-center">
              <ProgressBar value={skill.progress} variant="circular" className="mx-auto mb-2" />
              <h4 className="font-medium text-text-primary text-sm">{skill.skill}</h4>
              <p className="text-text-secondary text-xs">Level {Math.ceil(skill.progress / 20)}</p>
            </div>
          ))}
        </div>
      </Card>

      {/* Achievements */}
      <Card>
        <h3 className="text-lg font-semibold text-text-primary mb-4">Recent Achievements</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="flex items-center space-x-3 p-3 bg-yellow-500/20 rounded-lg border border-yellow-500/30">
            <Award className="text-yellow-400" size={24} />
            <div>
              <p className="text-text-primary text-sm font-medium">React Master</p>
              <p className="text-text-secondary text-xs">Completed advanced React course</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-3 p-3 bg-green-500/20 rounded-lg border border-green-500/30">
            <Award className="text-green-400" size={24} />
            <div>
              <p className="text-text-primary text-sm font-medium">Team Player</p>
              <p className="text-text-secondary text-xs">Excellent peer feedback score</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-3 p-3 bg-purple-500/20 rounded-lg border border-purple-500/30">
            <Award className="text-purple-400" size={24} />
            <div>
              <p className="text-text-primary text-sm font-medium">Fast Learner</p>
              <p className="text-text-secondary text-xs">Completed 3 projects early</p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}

export default Competencies