"use client"

import React, { useMemo } from "react"
import { 
  Calendar, 
  Plus, 
  Gavel, 
  Users, 
  AlertCircle, 
  BookOpen, 
  Building, 
  Phone, 
  FileText,
  ChevronLeft,
  ChevronRight
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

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

interface MonthViewProps {
  date: Date
  events: EventData[]
  onEventClick?: (event: EventData) => void
  onDateClick?: (date: Date) => void
  onMonthChange?: (date: Date) => void
  className?: string
}

const eventTypeColors = {
  court: "#dc2626", // red-600
  meeting: "#2563eb", // blue-600
  deadline: "#ea580c", // orange-600
  research: "#9333ea", // purple-600
  firm: "#4b5563", // gray-600
  call: "#16a34a", // green-600
  document_work: "#d97706" // amber-600
}

const priorityIntensity = {
  critical: 1.0,
  urgent: 0.8,
  attention: 0.6,
  planned: 0.4
}

export const MonthView: React.FC<MonthViewProps> = ({
  date,
  events,
  onEventClick,
  onDateClick,
  onMonthChange,
  className = ""
}) => {
  // Get calendar data for the month
  const calendarData = useMemo(() => {
    const year = date.getFullYear()
    const month = date.getMonth()
    
    // Get first day of month and calculate starting date for calendar grid
    const firstDayOfMonth = new Date(year, month, 1)
    const lastDayOfMonth = new Date(year, month + 1, 0)
    const startDate = new Date(firstDayOfMonth)
    startDate.setDate(startDate.getDate() - firstDayOfMonth.getDay()) // Start on Sunday
    
    // Generate 6 weeks of days (42 days)
    const days = []
    const currentDate = new Date(startDate)
    
    for (let i = 0; i < 42; i++) {
      const dateString = currentDate.toISOString().split('T')[0]
      const dayEvents = events.filter(event => event.date === dateString)
      
      days.push({
        date: new Date(currentDate),
        dateString,
        isCurrentMonth: currentDate.getMonth() === month,
        isToday: currentDate.toDateString() === new Date().toDateString(),
        events: dayEvents,
        dayNumber: currentDate.getDate()
      })
      
      currentDate.setDate(currentDate.getDate() + 1)
    }
    
    return {
      year,
      month,
      monthName: firstDayOfMonth.toLocaleDateString('en-US', { month: 'long' }),
      days,
      totalEvents: events.filter(e => {
        const eventDate = new Date(e.date)
        return eventDate.getMonth() === month && eventDate.getFullYear() === year
      }).length
    }
  }, [date, events])

  // Calculate event density and dominant color for a day
  const getDayVisualization = (dayEvents: EventData[]) => {
    if (dayEvents.length === 0) {
      return { intensity: 0, dominantColor: '#e5e7eb', eventCount: 0 }
    }

    // Calculate intensity based on event count and priorities
    const totalIntensity = dayEvents.reduce((sum, event) => {
      const priority = priorityIntensity[event.priority as keyof typeof priorityIntensity] || 0.4
      return sum + priority
    }, 0)

    // Normalize intensity (0.1 to 1.0)
    const intensity = Math.min(Math.max(totalIntensity / 3, 0.1), 1.0)

    // Determine dominant color based on most important event type
    const dominantEvent = dayEvents.reduce((prev, current) => {
      const prevPriority = priorityIntensity[prev.priority as keyof typeof priorityIntensity] || 0.4
      const currentPriority = priorityIntensity[current.priority as keyof typeof priorityIntensity] || 0.4
      return currentPriority > prevPriority ? current : prev
    })

    const dominantColor = eventTypeColors[dominantEvent.type as keyof typeof eventTypeColors] || '#4b5563'

    return {
      intensity,
      dominantColor,
      eventCount: dayEvents.length
    }
  }

  const handlePrevMonth = () => {
    const prevMonth = new Date(date)
    prevMonth.setMonth(prevMonth.getMonth() - 1)
    onMonthChange?.(prevMonth)
  }

  const handleNextMonth = () => {
    const nextMonth = new Date(date)
    nextMonth.setMonth(nextMonth.getMonth() + 1)
    onMonthChange?.(nextMonth)
  }

  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

  return (
    <div className={`bg-white border border-gray-200 rounded-lg overflow-hidden ${className}`}>
      {/* Header */}
      <div className="bg-gray-50 border-b border-gray-200 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={handlePrevMonth}
              className="h-8 w-8 p-0"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <div>
              <h2 className="text-xl font-semibold text-gray-900">
                {calendarData.monthName} {calendarData.year}
              </h2>
              <p className="text-sm text-gray-600">
                {calendarData.totalEvents} event{calendarData.totalEvents !== 1 ? 's' : ''} this month
              </p>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleNextMonth}
              className="h-8 w-8 p-0"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
          
          <div className="flex items-center gap-3">
            {/* Legend */}
            <div className="flex items-center gap-4 text-xs text-gray-600">
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 bg-gray-200 rounded"></div>
                <span>No events</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 bg-blue-300 rounded"></div>
                <span>Light</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 bg-blue-600 rounded"></div>
                <span>Busy</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="p-4">
        {/* Week day headers */}
        <div className="grid grid-cols-7 gap-px bg-gray-200 rounded-t-lg overflow-hidden">
          {weekDays.map((day) => (
            <div key={day} className="bg-gray-50 p-3 text-center">
              <div className="text-sm font-medium text-gray-700">{day}</div>
            </div>
          ))}
        </div>

        {/* Calendar days */}
        <div className="grid grid-cols-7 gap-px bg-gray-200 rounded-b-lg overflow-hidden">
          {calendarData.days.map((day, index) => {
            const visualization = getDayVisualization(day.events)
            const hasEvents = day.events.length > 0
            const hasCriticalEvents = day.events.some(e => e.priority === 'critical')
            const hasCourtEvents = day.events.some(e => e.type === 'court')

            return (
              <div
                key={index}
                className={`
                  bg-white min-h-[120px] p-2 cursor-pointer transition-all duration-200
                  ${day.isCurrentMonth ? 'hover:bg-gray-50' : 'bg-gray-100 opacity-60'}
                  ${day.isToday ? 'ring-2 ring-blue-500 ring-opacity-50' : ''}
                `}
                onClick={() => onDateClick?.(day.date)}
              >
                {/* Date number with intensity indicator */}
                <div className="flex items-center justify-between mb-2">
                  <div 
                    className={`
                      w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium
                      ${day.isToday 
                        ? 'bg-blue-600 text-white' 
                        : day.isCurrentMonth 
                        ? 'text-gray-900' 
                        : 'text-gray-400'
                      }
                    `}
                  >
                    {day.dayNumber}
                  </div>
                  
                  {/* Event density indicator */}
                  {hasEvents && (
                    <div
                      className="w-4 h-4 rounded-full border-2 border-white shadow-sm"
                      style={{
                        backgroundColor: visualization.dominantColor,
                        opacity: visualization.intensity
                      }}
                      title={`${visualization.eventCount} event${visualization.eventCount !== 1 ? 's' : ''}`}
                    />
                  )}
                </div>

                {/* Event indicators */}
                <div className="space-y-1">
                  {day.events.slice(0, 3).map((event, eventIndex) => {
                    const eventConfig = eventTypeColors[event.type as keyof typeof eventTypeColors]
                    
                    return (
                      <div
                        key={event.id}
                        className="text-xs p-1 rounded truncate cursor-pointer hover:shadow-sm transition-shadow"
                        style={{
                          backgroundColor: eventConfig ? `${eventConfig}20` : '#f3f4f620',
                          borderLeft: `3px solid ${eventConfig || '#4b5563'}`
                        }}
                        onClick={(e) => {
                          e.stopPropagation()
                          onEventClick?.(event)
                        }}
                        title={`${event.title} (${event.startTime} - ${event.endTime})`}
                      >
                        <div className="font-medium text-gray-900 truncate">
                          {event.title}
                        </div>
                        <div className="text-gray-600 flex items-center gap-1">
                          <span>{event.startTime}</span>
                          {event.priority === 'critical' && (
                            <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                          )}
                        </div>
                      </div>
                    )
                  })}
                  
                  {/* Overflow indicator */}
                  {day.events.length > 3 && (
                    <div className="text-xs text-gray-500 pl-1">
                      +{day.events.length - 3} more
                    </div>
                  )}
                </div>

                {/* Priority badges */}
                {day.isCurrentMonth && (hasCriticalEvents || hasCourtEvents) && (
                  <div className="flex items-center gap-1 mt-2">
                    {hasCriticalEvents && (
                      <div className="w-2 h-2 bg-red-500 rounded-full" title="Critical events"></div>
                    )}
                    {hasCourtEvents && (
                      <div className="w-2 h-2 bg-purple-500 rounded-full" title="Court events"></div>
                    )}
                  </div>
                )}

                {/* Add event button for empty days */}
                {!hasEvents && day.isCurrentMonth && (
                  <div className="flex items-center justify-center h-full opacity-0 hover:opacity-100 transition-opacity">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation()
                        // Handle adding event
                      }}
                      className="text-gray-400 h-8 w-8 p-0"
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>

      {/* Month summary */}
      <div className="border-t border-gray-200 bg-gray-50 p-4">
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-gray-400" />
              <span className="text-gray-600">
                {calendarData.totalEvents} events this month
              </span>
            </div>
            <div className="text-gray-600">
              {events.filter(e => {
                const eventDate = new Date(e.date)
                return eventDate.getMonth() === calendarData.month && 
                       eventDate.getFullYear() === calendarData.year
              }).reduce((sum, e) => sum + (e.billableHours || 0), 0)} billable hours
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            {events.filter(e => {
              const eventDate = new Date(e.date)
              return eventDate.getMonth() === calendarData.month && 
                     eventDate.getFullYear() === calendarData.year &&
                     e.priority === 'critical'
            }).length > 0 && (
              <Badge variant="destructive" className="text-xs">
                {events.filter(e => {
                  const eventDate = new Date(e.date)
                  return eventDate.getMonth() === calendarData.month && 
                         eventDate.getFullYear() === calendarData.year &&
                         e.priority === 'critical'
                }).length} Critical
              </Badge>
            )}
            
            {events.filter(e => {
              const eventDate = new Date(e.date)
              return eventDate.getMonth() === calendarData.month && 
                     eventDate.getFullYear() === calendarData.year &&
                     e.type === 'court'
            }).length > 0 && (
              <Badge className="bg-purple-100 text-purple-800 text-xs">
                {events.filter(e => {
                  const eventDate = new Date(e.date)
                  return eventDate.getMonth() === calendarData.month && 
                         eventDate.getFullYear() === calendarData.year &&
                         e.type === 'court'
                }).length} Court
              </Badge>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}