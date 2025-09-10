import React from 'react'

const Card = ({ children, className = '', elevated = false }) => {
  return (
    <div className={`
      bg-surface rounded-lg border border-gray-700 p-6 transition-all duration-200
      ${elevated ? 'shadow-modal hover:shadow-lg' : 'shadow-card hover:shadow-lg'}
      ${className}
    `}>
      {children}
    </div>
  )
}

export default Card