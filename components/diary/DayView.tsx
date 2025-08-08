"use client"

import React, { useState, useMemo } from "react"
import { 
  Clock, 
  Plus, 
  Gavel, 
  Users, 
  AlertCircle, 
  BookOpen, 
  Building, 
  Phone, 
  FileText,
  MoreHorizontal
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

interface DayViewProps {
  date: Date
  events: EventData[]
  onEventClick?: (event: EventData) => void
  onTimeSlotClick?: (time: string) => void
  className?: string
}

const eventTypeConfig = {
  court: {
    icon: Gavel,
    color: "text-red-600",
    bg: "bg-red-50",
    border: "border-red-200",
    label: "Court"
  },
  meeting: {
    icon: Users,
    color: "text-blue-600",
    bg: "bg-blue-50",
    border: "border-blue-200",
    label: "Meeting"
  },
  deadline: {
    icon: AlertCircle,
    color: "text-orange-600",
    bg: "bg-orange-50",
    border: "border-orange-200",
    label: "Deadline"
  },
  research: {
    icon: BookOpen,
    color: "text-purple-600",
    bg: "bg-purple-50",
    border: "border-purple-200",
    label: "Research"
  },
  firm: {
    icon: Building,
    color: "text-gray-600",
    bg: "bg-gray-50",
    border: "border-gray-200",
    label: "Firm"
  },
  call: {
    icon: Phone,
    color: "text-green-600",
    bg: "bg-green-50",
    border: "border-green-200",
    label: "Call"
  },
  document_work: {
    icon: FileText,
    color: "text-amber-600",
    bg: "bg-amber-50",
    border: "border-amber-200",
    label: "Document Work"
  }
}

const priorityColors = {
  critical: "border-l-red-500 bg-red-50/50",
  urgent: "border-l-orange-500 bg-orange-50/50",
  attention: "border-l-yellow-500 bg-yellow-50/50",
  planned: "border-l-blue-500 bg-blue-50/50"
}

export const DayView: React.FC<DayViewProps> = ({
  date,
  events,
  onEventClick,
  onTimeSlotClick,
  className = ""
}) => {
  const [currentTime] = useState(new Date())

  // Generate time slots from 6 AM to 10 PM
  const timeSlots = useMemo(() => {
    const slots = []
    for (let hour = 6; hour <= 22; hour++) {
      slots.push({
        hour,
        time: `${hour.toString().padStart(2, '0')}:00`,
        displayTime: hour <= 12 ? `${hour === 0 ? 12 : hour}:00 AM` : `${hour - 12}:00 PM`
      })
    }
    return slots
  }, [])

  // Filter events for the selected date
  const dayEvents = useMemo(() => {
    const dateString = date.toISOString().split('T')[0]
    return events.filter(event => event.date === dateString)
  }, [events, date])

  // Check if a time slot has events
  const getEventsForTimeSlot = (hour: number) => {
    return dayEvents.filter(event => {
      const startHour = parseInt(event.startTime.split(':')[0])
      const endHour = parseInt(event.endTime.split(':')[0])
      const endMinute = parseInt(event.endTime.split(':')[1])
      
      // Event spans this hour if it starts at or before this hour and ends after this hour
      return startHour <= hour && (endHour > hour || (endHour === hour && endMinute > 0))
    })
  }

  // Check if current time is in this hour
  const isCurrentHour = (hour: number) => {
    const now = new Date()
    const isToday = date.toDateString() === now.toDateString()
    return isToday && now.getHours() === hour
  }

  // Get current time indicator position
  const getCurrentTimePosition = () => {
    const now = new Date()
    const isToday = date.toDateString() === now.toDateString()
    if (!isToday) return null

    const currentHour = now.getHours()
    const currentMinute = now.getMinutes()
    
    // Only show if within our time range
    if (currentHour < 6 || currentHour > 22) return null

    const slotIndex = currentHour - 6
    const minutePercentage = currentMinute / 60
    const topPosition = (slotIndex + minutePercentage) * 80 + 60 // 80px per slot + 60px header

    return topPosition
  }

  const currentTimePosition = getCurrentTimePosition()

  const formatEventTime = (startTime: string, endTime: string) => {
    const formatTime = (time: string) => {
      const [hour, minute] = time.split(':').map(Number)
      const period = hour >= 12 ? 'PM' : 'AM'
      const displayHour = hour === 0 ? 12 : hour > 12 ? hour - 12 : hour
      return `${displayHour}:${minute.toString().padStart(2, '0')} ${period}`
    }
    
    return `${formatTime(startTime)} - ${formatTime(endTime)}`
  }

  return (
    <div className={`bg-white border border-gray-200 rounded-lg overflow-hidden ${className}`}>
      {/* Header */}
      <div className="bg-gray-50 border-b border-gray-200 p-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">
              {date.toLocaleDateString('en-US', { 
                weekday: 'long', 
                month: 'long', 
                day: 'numeric',
                year: 'numeric'
              })}
            </h2>
            <p className="text-sm text-gray-600 mt-1">
              {dayEvents.length} event{dayEvents.length !== 1 ? 's' : ''} scheduled
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="secondary" className="text-xs">
              {dayEvents.filter(e => e.priority === 'critical').length} Critical
            </Badge>
            <Badge variant="secondary" className="text-xs">
              {dayEvents.reduce((sum, e) => sum + (e.billableHours || 0), 0)}h Billable
            </Badge>
          </div>
        </div>
      </div>

      {/* Time Grid */}
      <div className="relative h-[calc(100vh-200px)] overflow-auto">
        {/* Current time indicator */}
        {currentTimePosition && (
          <div 
            className="absolute left-0 right-0 z-20 pointer-events-none"
            style={{ top: `${currentTimePosition}px` }}
          >
            <div className="flex items-center">
              <div className="bg-red-500 text-white text-xs px-2 py-1 rounded-l">
                {currentTime.toLocaleTimeString('en-US', { 
                  hour: 'numeric', 
                  minute: '2-digit',
                  hour12: true 
                })}
              </div>
              <div className="flex-1 h-0.5 bg-red-500"></div>
            </div>
          </div>
        )}

        {/* Time slots */}
        {timeSlots.map((slot, index) => {
          const slotEvents = getEventsForTimeSlot(slot.hour)
          const isCurrentSlot = isCurrentHour(slot.hour)

          return (
            <div 
              key={slot.hour} 
              className={`relative flex border-b border-gray-100 h-20 ${
                isCurrentSlot ? 'bg-blue-50/30' : 'hover:bg-gray-50'
              }`}
            >
              {/* Time label */}
              <div className="w-20 flex-shrink-0 border-r border-gray-200 p-3 text-right">
                <div className="text-sm font-medium text-gray-900">
                  {slot.displayTime.split(' ')[0]}
                </div>
                <div className="text-xs text-gray-500">
                  {slot.displayTime.split(' ')[1]}
                </div>
              </div>

              {/* Event area */}
              <div 
                className="flex-1 relative p-2 cursor-pointer"
                onClick={() => onTimeSlotClick?.(slot.time)}
              >
                {slotEvents.length === 0 ? (
                  // Empty slot
                  <div className="h-full flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                    <Button variant="ghost" size="sm" className="text-gray-400">
                      <Plus className="h-4 w-4 mr-1" />
                      Add event
                    </Button>
                  </div>
                ) : (
                  // Events in this slot
                  <div className="space-y-1">
                    {slotEvents.slice(0, 2).map((event) => {
                      const eventConfig = eventTypeConfig[event.type as keyof typeof eventTypeConfig]
                      const EventIcon = eventConfig?.icon || FileText

                      return (
                        <div
                          key={event.id}
                          className={`
                            p-2 rounded-md border-l-4 cursor-pointer transition-all duration-200
                            ${priorityColors[event.priority as keyof typeof priorityColors]}
                            ${eventConfig?.bg} ${eventConfig?.border}
                            hover:shadow-sm hover:scale-[1.02]
                          `}
                          onClick={(e) => {
                            e.stopPropagation()
                            onEventClick?.(event)
                          }}
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex items-start gap-2 flex-1 min-w-0">
                              <EventIcon className={`h-4 w-4 mt-0.5 flex-shrink-0 ${eventConfig?.color}`} />
                              <div className="min-w-0 flex-1">
                                <div className="font-medium text-gray-900 text-sm truncate">
                                  {event.title}
                                </div>
                                <div className="text-xs text-gray-600 flex items-center gap-2 mt-1">
                                  <span>{formatEventTime(event.startTime, event.endTime)}</span>
                                  {event.location && (
                                    <>
                                      <span>•</span>
                                      <span className="truncate">{event.location}</span>
                                    </>
                                  )}
                                </div>
                                {event.participants.length > 0 && (
                                  <div className="flex items-center gap-1 mt-1">
                                    <div className="flex -space-x-1">
                                      {event.participants.slice(0, 3).map((participant, idx) => (
                                        <div
                                          key={idx}
                                          className="w-5 h-5 bg-gray-200 rounded-full flex items-center justify-center text-xs font-medium border border-white"
                                        >
                                          {participant.avatar || participant.name.charAt(0)}
                                        </div>
                                      ))}
                                    </div>
                                    {event.participants.length > 3 && (
                                      <span className="text-xs text-gray-500">
                                        +{event.participants.length - 3}
                                      </span>
                                    )}
                                  </div>
                                )}
                              </div>
                            </div>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="h-6 w-6 p-0 opacity-0 group-hover:opacity-100"
                              onClick={(e) => {
                                e.stopPropagation()
                                // Handle event options
                              }}
                            >
                              <MoreHorizontal className="h-3 w-3" />
                            </Button>
                          </div>
                        </div>
                      )
                    })}
                    
                    {/* Show overflow indicator */}
                    {slotEvents.length > 2 && (
                      <div className="text-xs text-gray-500 pl-6 py-1">
                        +{slotEvents.length - 2} more event{slotEvents.length - 2 !== 1 ? 's' : ''}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          )
        })}
      </div>

      {/* Summary footer */}
      <div className="border-t border-gray-200 bg-gray-50 p-4">
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              <Clock className="h-4 w-4 text-gray-400" />
              <span className="text-gray-600">
                {dayEvents.length > 0 
                  ? `${dayEvents[0]?.startTime} - ${dayEvents[dayEvents.length - 1]?.endTime}`
                  : 'No events'
                }
              </span>
            </div>
            <div className="text-gray-600">
              Total: {dayEvents.reduce((sum, e) => sum + (e.billableHours || 0), 0)} billable hours
            </div>
          </div>
          <div className="flex items-center gap-2">
            {dayEvents.filter(e => e.priority === 'critical').length > 0 && (
              <Badge variant="destructive" className="text-xs">
                {dayEvents.filter(e => e.priority === 'critical').length} Critical
              </Badge>
            )}
            {dayEvents.filter(e => e.type === 'court').length > 0 && (
              <Badge className="bg-red-100 text-red-800 text-xs">
                {dayEvents.filter(e => e.type === 'court').length} Court
              </Badge>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}