"use client"

import React, { useMemo, useState } from "react"
import { 
  Calendar, 
  Clock, 
  MapPin, 
  Users, 
  FileText, 
  Gavel, 
  AlertCircle, 
  BookOpen, 
  Building, 
  Phone, 
  MoreHorizontal,
  ChevronDown,
  ChevronRight,
  Star,
  CheckCircle2
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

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

interface AgendaViewProps {
  startDate: Date
  events: EventData[]
  onEventClick?: (event: EventData) => void
  onDateChange?: (date: Date) => void
  daysToShow?: number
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

const priorityConfig = {
  critical: { color: "text-red-600", bg: "bg-red-50", label: "Critical" },
  urgent: { color: "text-orange-600", bg: "bg-orange-50", label: "Urgent" },
  attention: { color: "text-yellow-600", bg: "bg-yellow-50", label: "Attention" },
  planned: { color: "text-blue-600", bg: "bg-blue-50", label: "Planned" }
}

const statusConfig = {
  confirmed: { color: "text-green-600", bg: "bg-green-50", label: "Confirmed" },
  scheduled: { color: "text-blue-600", bg: "bg-blue-50", label: "Scheduled" },
  pending: { color: "text-yellow-600", bg: "bg-yellow-50", label: "Pending" },
  completed: { color: "text-green-600", bg: "bg-green-50", label: "Completed" },
  cancelled: { color: "text-red-600", bg: "bg-red-50", label: "Cancelled" }
}

export const AgendaView: React.FC<AgendaViewProps> = ({
  startDate,
  events,
  onEventClick,
  onDateChange,
  daysToShow = 30,
  className = ""
}) => {
  const [expandedDays, setExpandedDays] = useState<Set<string>>(new Set())
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'today' | 'week' | 'overdue'>('all')

  // Generate agenda data
  const agendaData = useMemo(() => {
    const endDate = new Date(startDate)
    endDate.setDate(endDate.getDate() + daysToShow)
    
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    
    // Filter and sort events
    let filteredEvents = events.filter(event => {
      const eventDate = new Date(event.date)
      return eventDate >= startDate && eventDate <= endDate
    })

    // Apply filter
    if (selectedFilter === 'today') {
      const todayStr = today.toISOString().split('T')[0]
      filteredEvents = filteredEvents.filter(event => event.date === todayStr)
    } else if (selectedFilter === 'week') {
      const weekEnd = new Date(startDate)
      weekEnd.setDate(weekEnd.getDate() + 7)
      filteredEvents = filteredEvents.filter(event => {
        const eventDate = new Date(event.date)
        return eventDate <= weekEnd
      })
    } else if (selectedFilter === 'overdue') {
      filteredEvents = filteredEvents.filter(event => {
        const eventDate = new Date(event.date)
        return eventDate < today && event.status !== 'completed'
      })
    }

    // Group events by date
    const groupedEvents = filteredEvents.reduce((groups, event) => {
      const dateKey = event.date
      if (!groups[dateKey]) {
        groups[dateKey] = []
      }
      groups[dateKey].push(event)
      return groups
    }, {} as Record<string, EventData[]>)

    // Sort events within each day
    Object.keys(groupedEvents).forEach(dateKey => {
      groupedEvents[dateKey].sort((a, b) => {
        // First sort by time
        const timeComparison = a.startTime.localeCompare(b.startTime)
        if (timeComparison !== 0) return timeComparison
        
        // Then by priority
        const priorityOrder = { critical: 4, urgent: 3, attention: 2, planned: 1 }
        const aPriority = priorityOrder[a.priority as keyof typeof priorityOrder] || 1
        const bPriority = priorityOrder[b.priority as keyof typeof priorityOrder] || 1
        return bPriority - aPriority
      })
    })

    // Create day entries
    const days = Object.keys(groupedEvents)
      .sort()
      .map(dateKey => {
        const date = new Date(dateKey)
        const dayEvents = groupedEvents[dateKey]
        const isToday = dateKey === today.toISOString().split('T')[0]
        const isPast = date < today
        const isWeekend = date.getDay() === 0 || date.getDay() === 6

        return {
          date,
          dateKey,
          events: dayEvents,
          isToday,
          isPast,
          isWeekend,
          totalEvents: dayEvents.length,
          criticalEvents: dayEvents.filter(e => e.priority === 'critical').length,
          billableHours: dayEvents.reduce((sum, e) => sum + (e.billableHours || 0), 0)
        }
      })

    return {
      days,
      totalEvents: filteredEvents.length,
      totalBillableHours: filteredEvents.reduce((sum, e) => sum + (e.billableHours || 0), 0),
      upcomingCritical: filteredEvents.filter(e => e.priority === 'critical' && new Date(e.date) >= today).length
    }
  }, [startDate, events, daysToShow, selectedFilter])

  const toggleDayExpansion = (dateKey: string) => {
    const newExpanded = new Set(expandedDays)
    if (newExpanded.has(dateKey)) {
      newExpanded.delete(dateKey)
    } else {
      newExpanded.add(dateKey)
    }
    setExpandedDays(newExpanded)
  }

  const formatEventTime = (startTime: string, endTime: string) => {
    const formatTime = (time: string) => {
      const [hour, minute] = time.split(':').map(Number)
      const period = hour >= 12 ? 'PM' : 'AM'
      const displayHour = hour === 0 ? 12 : hour > 12 ? hour - 12 : hour
      return `${displayHour}:${minute.toString().padStart(2, '0')} ${period}`
    }
    
    return `${formatTime(startTime)} - ${formatTime(endTime)}`
  }

  const getEventDuration = (startTime: string, endTime: string) => {
    const start = new Date(`2000-01-01T${startTime}:00`)
    const end = new Date(`2000-01-01T${endTime}:00`)
    const diffMs = end.getTime() - start.getTime()
    const diffHours = diffMs / (1000 * 60 * 60)
    
    if (diffHours < 1) {
      return `${Math.round(diffHours * 60)}m`
    } else if (diffHours === 1) {
      return '1h'
    } else {
      const hours = Math.floor(diffHours)
      const minutes = Math.round((diffHours - hours) * 60)
      return minutes > 0 ? `${hours}h ${minutes}m` : `${hours}h`
    }
  }

  return (
    <div className={`bg-white border border-gray-200 rounded-lg overflow-hidden ${className}`}>
      {/* Header */}
      <div className="bg-gray-50 border-b border-gray-200 p-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">Agenda</h2>
            <p className="text-sm text-gray-600 mt-1">
              {agendaData.totalEvents} events • {agendaData.totalBillableHours}h billable
              {agendaData.upcomingCritical > 0 && (
                <span className="ml-2 text-red-600 font-medium">
                  • {agendaData.upcomingCritical} critical upcoming
                </span>
              )}
            </p>
          </div>
          
          {/* Filter buttons */}
          <div className="flex items-center gap-2">
            {(['all', 'today', 'week', 'overdue'] as const).map((filter) => (
              <Button
                key={filter}
                variant={selectedFilter === filter ? "default" : "ghost"}
                size="sm"
                onClick={() => setSelectedFilter(filter)}
                className="capitalize"
              >
                {filter === 'all' && 'All Events'}
                {filter === 'today' && 'Today'}
                {filter === 'week' && 'This Week'}
                {filter === 'overdue' && 'Overdue'}
              </Button>
            ))}
          </div>
        </div>
      </div>

      {/* Agenda List */}
      <div className="divide-y divide-gray-100 max-h-[calc(100vh-250px)] overflow-y-auto">
        {agendaData.days.length === 0 ? (
          <div className="p-8 text-center text-gray-500">
            <Calendar className="h-12 w-12 mx-auto mb-3 text-gray-300" />
            <p>No events found for the selected period.</p>
          </div>
        ) : (
          agendaData.days.map((day) => {
            const isExpanded = expandedDays.has(day.dateKey)
            const visibleEvents = isExpanded ? day.events : day.events.slice(0, 3)
            
            return (
              <div key={day.dateKey} className={day.isPast ? 'bg-gray-50/50' : ''}>
                {/* Day header */}
                <div 
                  className={`
                    p-4 cursor-pointer transition-colors hover:bg-gray-50
                    ${day.isToday ? 'bg-blue-50 border-l-4 border-blue-500' : ''}
                  `}
                  onClick={() => toggleDayExpansion(day.dateKey)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-6 w-6 p-0"
                      >
                        {isExpanded ? (
                          <ChevronDown className="h-4 w-4" />
                        ) : (
                          <ChevronRight className="h-4 w-4" />
                        )}
                      </Button>
                      
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className={`font-semibold ${day.isToday ? 'text-blue-900' : 'text-gray-900'}`}>
                            {day.date.toLocaleDateString('en-US', { 
                              weekday: 'long', 
                              month: 'long', 
                              day: 'numeric' 
                            })}
                          </h3>
                          {day.isToday && (
                            <Badge className="bg-blue-100 text-blue-800 text-xs">Today</Badge>
                          )}
                          {day.isWeekend && (
                            <Badge variant="secondary" className="text-xs">Weekend</Badge>
                          )}
                        </div>
                        <p className="text-sm text-gray-600">
                          {day.totalEvents} event{day.totalEvents !== 1 ? 's' : ''}
                          {day.billableHours > 0 && ` • ${day.billableHours}h billable`}
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      {day.criticalEvents > 0 && (
                        <Badge variant="destructive" className="text-xs">
                          {day.criticalEvents} Critical
                        </Badge>
                      )}
                      <div className="text-sm text-gray-500">
                        {day.events.length > 3 && !isExpanded && `+${day.events.length - 3} more`}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Events for this day */}
                <div className="space-y-2 px-4 pb-4">
                  {visibleEvents.map((event, index) => {
                    const eventConfig = eventTypeConfig[event.type as keyof typeof eventTypeConfig]
                    const priorityStyle = priorityConfig[event.priority as keyof typeof priorityConfig]
                    const statusStyle = statusConfig[event.status as keyof typeof statusConfig]
                    const EventIcon = eventConfig?.icon || FileText
                    const duration = getEventDuration(event.startTime, event.endTime)

                    return (
                      <div
                        key={event.id}
                        className={`
                          p-4 rounded-lg border cursor-pointer transition-all duration-200
                          hover:shadow-md hover:border-gray-300
                          ${eventConfig?.bg} ${eventConfig?.border}
                          ${event.priority === 'critical' ? 'ring-2 ring-red-200' : ''}
                        `}
                        onClick={() => onEventClick?.(event)}
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex items-start gap-3 flex-1 min-w-0">
                            <div className={`p-2 rounded-lg ${eventConfig?.bg} ${eventConfig?.border} border`}>
                              <EventIcon className={`h-4 w-4 ${eventConfig?.color}`} />
                            </div>
                            
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 mb-1">
                                <h4 className="font-semibold text-gray-900 truncate">
                                  {event.title}
                                </h4>
                                {event.fileCode && (
                                  <Badge variant="outline" className="text-xs font-mono">
                                    {event.fileCode}
                                  </Badge>
                                )}
                              </div>
                              
                              <div className="flex items-center gap-4 text-sm text-gray-600 mb-2">
                                <div className="flex items-center gap-1">
                                  <Clock className="h-3 w-3" />
                                  <span>{formatEventTime(event.startTime, event.endTime)}</span>
                                  <span className="text-gray-400">({duration})</span>
                                </div>
                                
                                {event.location && (
                                  <div className="flex items-center gap-1">
                                    <MapPin className="h-3 w-3" />
                                    <span className="truncate">{event.location}</span>
                                  </div>
                                )}
                              </div>

                              {/* Participants */}
                              {event.participants.length > 0 && (
                                <div className="flex items-center gap-2 mb-2">
                                  <Users className="h-3 w-3 text-gray-400" />
                                  <div className="flex items-center gap-1">
                                    <div className="flex -space-x-1">
                                      {event.participants.slice(0, 3).map((participant, idx) => (
                                        <Avatar key={idx} className="h-5 w-5 border border-white">
                                          <AvatarFallback className="text-xs">
                                            {participant.avatar || participant.name.charAt(0)}
                                          </AvatarFallback>
                                        </Avatar>
                                      ))}
                                    </div>
                                    {event.participants.length > 3 && (
                                      <span className="text-xs text-gray-500 ml-1">
                                        +{event.participants.length - 3}
                                      </span>
                                    )}
                                  </div>
                                </div>
                              )}

                              {/* Notes preview */}
                              {event.notes && (
                                <p className="text-sm text-gray-600 line-clamp-2">
                                  {event.notes}
                                </p>
                              )}
                            </div>
                          </div>
                          
                          {/* Status and actions */}
                          <div className="flex flex-col items-end gap-2 ml-4">
                            <div className="flex items-center gap-2">
                              <Badge className={`${priorityStyle?.bg} ${priorityStyle?.color} text-xs`}>
                                {priorityStyle?.label}
                              </Badge>
                              <Badge className={`${statusStyle?.bg} ${statusStyle?.color} text-xs`}>
                                {event.status === 'completed' && <CheckCircle2 className="h-3 w-3 mr-1" />}
                                {statusStyle?.label}
                              </Badge>
                            </div>
                            
                            {event.billableHours > 0 && (
                              <div className="text-xs text-gray-500">
                                {event.billableHours}h • {event.estimatedValue}
                              </div>
                            )}
                            
                            <Button
                              variant="ghost"
                              size="sm"
                              className="h-6 w-6 p-0 opacity-0 group-hover:opacity-100"
                              onClick={(e) => {
                                e.stopPropagation()
                                // Handle event options menu
                              }}
                            >
                              <MoreHorizontal className="h-3 w-3" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                  
                  {/* Show more button */}
                  {!isExpanded && day.events.length > 3 && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => toggleDayExpansion(day.dateKey)}
                      className="w-full justify-center text-gray-600 hover:text-gray-900"
                    >
                      Show {day.events.length - 3} more event{day.events.length - 3 !== 1 ? 's' : ''}
                    </Button>
                  )}
                </div>
              </div>
            )
          })
        )}
      </div>
    </div>
  )
}