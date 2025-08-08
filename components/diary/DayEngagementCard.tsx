"use client"

import React from "react"
import { EngagementBar } from "./EngagementBar"

interface EventData {
  id: string
  type: string
  title: string
  fileCode: string
  date: string
  startTime: string
  endTime: string
  location: string
  venue: string
  priority: string
  status: string
  participants: Array<{
    name: string
    role: string
    avatar: string
    type: string
  }>
  notes: string
  billableHours: number
  estimatedValue: string
}

interface DayEngagementCardProps {
  dayName: string
  date: number
  fullDate: string
  events: EventData[]
  isToday?: boolean
  isSelected?: boolean
  onEventClick?: (event: EventData) => void
  onDayClick?: (date: string) => void
}

export const DayEngagementCard: React.FC<DayEngagementCardProps> = ({
  dayName,
  date,
  fullDate,
  events,
  isToday = false,
  isSelected = false,
  onEventClick,
  onDayClick
}) => {
  // Calculate engagement summary
  const totalEvents = events.length
  const criticalEvents = events.filter(e => e.priority === 'critical').length
  const urgentEvents = events.filter(e => e.priority === 'urgent').length
  const totalBillableHours = events.reduce((sum, event) => sum + (event.billableHours || 0), 0)

  const handleCardClick = () => {
    onDayClick?.(fullDate)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      handleCardClick()
    }
  }

  return (
    <div 
      className={`
        bg-gray-50 border border-gray-200 rounded-lg p-3 md:p-4 lg:p-5
        transition-all duration-200 ease-in-out
        hover:bg-gray-100 hover:border-gray-300 hover:shadow-sm
        focus-within:ring-2 focus-within:ring-blue-500 focus-within:ring-opacity-20
        ${isSelected ? 'ring-2 ring-blue-500 ring-opacity-30 bg-blue-50 border-blue-200' : ''}
        ${isToday ? 'border-blue-400 bg-blue-50/50' : ''}
        cursor-pointer
      `}
      onClick={handleCardClick}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="button"
      aria-label={`${dayName}, ${date}. ${totalEvents} events. Click to view details.`}
    >
      {/* Day Header */}
      <div className="flex items-center justify-between mb-3 md:mb-4">
        <div className="flex items-center gap-2 md:gap-3">
          <span className="text-sm md:text-base font-medium text-gray-700">
            {dayName}
          </span>
          <div 
            className={`
              w-6 h-6 md:w-7 md:h-7 lg:w-8 lg:h-8 
              rounded-full flex items-center justify-center 
              text-xs md:text-sm lg:text-base font-semibold
              ${isToday 
                ? 'bg-blue-600 text-white' 
                : isSelected
                ? 'bg-blue-500 text-white'
                : 'bg-gray-200 text-gray-800'
              }
            `}
          >
            {date}
          </div>
        </div>

        {/* Event count indicator */}
        {totalEvents > 0 && (
          <div className="flex items-center gap-1 md:gap-2 text-xs text-gray-600">
            {criticalEvents > 0 && (
              <span className="bg-red-100 text-red-700 px-1.5 py-0.5 rounded-full font-medium">
                {criticalEvents}
              </span>
            )}
            {urgentEvents > 0 && (
              <span className="bg-orange-100 text-orange-700 px-1.5 py-0.5 rounded-full font-medium">
                {urgentEvents}
              </span>
            )}
            <span className="text-gray-500">
              {totalEvents} event{totalEvents !== 1 ? 's' : ''}
            </span>
          </div>
        )}
      </div>

      {/* Engagement Bar */}
      <div className="mb-3 md:mb-4">
        <EngagementBar
          events={events}
          date={fullDate}
          onEventClick={onEventClick}
          className="w-full"
        />
      </div>

      {/* Summary Information */}
      <div className="flex items-center justify-between text-xs text-gray-500">
        <div className="flex items-center gap-3 md:gap-4">
          {totalBillableHours > 0 && (
            <span className="flex items-center gap-1">
              <div className="w-2 h-2 bg-green-400 rounded-full"></div>
              {totalBillableHours}h billable
            </span>
          )}
          {events.length > 0 && (
            <span className="flex items-center gap-1">
              <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
              {events.filter(e => e.type === 'court').length > 0 ? 'Court day' : 
               events.filter(e => e.type === 'meeting').length > 0 ? 'Meetings' :
               events.filter(e => e.type === 'deadline').length > 0 ? 'Deadlines' :
               'Scheduled'}
            </span>
          )}
        </div>

        {/* Activity level indicator */}
        {events.length > 0 && (
          <div className={`
            px-2 py-1 rounded-full text-xs font-medium
            ${events.length >= 4 ? 'bg-red-100 text-red-700' :
              events.length >= 2 ? 'bg-yellow-100 text-yellow-700' :
              'bg-green-100 text-green-700'}
          `}>
            {events.length >= 4 ? 'Busy' :
             events.length >= 2 ? 'Active' :
             'Light'}
          </div>
        )}
      </div>

      {/* Empty state */}
      {events.length === 0 && (
        <div className="text-center py-2 md:py-3">
          <div className="w-full h-2 bg-gray-200 rounded-full mb-2"></div>
          <span className="text-xs text-gray-400">No events scheduled</span>
        </div>
      )}
    </div>
  )
}