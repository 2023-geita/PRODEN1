"use client"

import React from "react"
import { 
  Gavel, 
  Users, 
  AlertCircle, 
  BookOpen, 
  Building, 
  Phone, 
  FileText,
  Clock,
  MapPin,
  User
} from "lucide-react"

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

interface EventTooltipProps {
  event: EventData
  isVisible: boolean
  position: { x: number; y: number }
  onClose: () => void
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
  critical: "text-red-600",
  urgent: "text-orange-600",
  attention: "text-yellow-600",
  planned: "text-blue-600"
}

export const EventTooltip: React.FC<EventTooltipProps> = ({ 
  event, 
  isVisible, 
  position, 
  onClose 
}) => {
  if (!isVisible) return null

  const eventConfig = eventTypeConfig[event.type as keyof typeof eventTypeConfig]
  const EventIcon = eventConfig?.icon || FileText
  const priorityColor = priorityColors[event.priority as keyof typeof priorityColors]

  // Calculate duration
  const startHour = parseInt(event.startTime.split(":")[0])
  const startMinute = parseInt(event.startTime.split(":")[1])
  const endHour = parseInt(event.endTime.split(":")[0])
  const endMinute = parseInt(event.endTime.split(":")[1])
  const durationMinutes = (endHour * 60 + endMinute) - (startHour * 60 + startMinute)
  const duration = durationMinutes >= 60 
    ? `${Math.floor(durationMinutes / 60)}h ${durationMinutes % 60}m`
    : `${durationMinutes}m`

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 z-40" 
        onClick={onClose}
        aria-hidden="true"
      />
      
      {/* Tooltip */}
      <div
        className="fixed z-50 w-80 bg-white rounded-lg shadow-xl border border-gray-200 p-4 transform transition-all duration-200"
        style={{
          left: Math.min(position.x, window.innerWidth - 320 - 16),
          top: Math.min(position.y, window.innerHeight - 300 - 16)
        }}
        role="tooltip"
        aria-labelledby="tooltip-title"
      >
        {/* Header */}
        <div className="flex items-start gap-3 mb-3">
          <div className={`p-2 rounded-lg ${eventConfig?.bg} ${eventConfig?.border} border`}>
            <EventIcon className={`h-4 w-4 ${eventConfig?.color}`} />
          </div>
          <div className="flex-1 min-w-0">
            <h4 id="tooltip-title" className="font-semibold text-gray-900 text-sm leading-tight mb-1">
              {event.title}
            </h4>
            <div className="flex items-center gap-2 text-xs text-gray-600">
              <span className={`font-medium ${priorityColor}`}>
                {event.priority.toUpperCase()}
              </span>
              <span>•</span>
              <span>{eventConfig?.label}</span>
              {event.fileCode && (
                <>
                  <span>•</span>
                  <span className="font-mono">{event.fileCode}</span>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Time and Duration */}
        <div className="flex items-center gap-2 mb-3 text-sm text-gray-700">
          <Clock className="h-4 w-4 text-gray-400" />
          <span>{event.startTime} - {event.endTime}</span>
          <span className="text-gray-400">({duration})</span>
        </div>

        {/* Location */}
        {event.location && (
          <div className="flex items-center gap-2 mb-3 text-sm text-gray-700">
            <MapPin className="h-4 w-4 text-gray-400" />
            <span>{event.location}</span>
            {event.venue && event.venue !== event.location && (
              <span className="text-gray-500">• {event.venue}</span>
            )}
          </div>
        )}

        {/* Participants */}
        {event.participants && event.participants.length > 0 && (
          <div className="mb-3">
            <div className="flex items-center gap-2 mb-2 text-sm text-gray-600">
              <User className="h-4 w-4 text-gray-400" />
              <span>Participants ({event.participants.length})</span>
            </div>
            <div className="space-y-1">
              {event.participants.slice(0, 3).map((participant, index) => (
                <div key={index} className="flex items-center gap-2 text-xs text-gray-600">
                  <div className="w-6 h-6 bg-gray-200 rounded-full flex items-center justify-center text-xs font-medium">
                    {participant.avatar}
                  </div>
                  <span>{participant.name}</span>
                  <span className="text-gray-400">• {participant.role}</span>
                </div>
              ))}
              {event.participants.length > 3 && (
                <div className="text-xs text-gray-500 ml-8">
                  +{event.participants.length - 3} more
                </div>
              )}
            </div>
          </div>
        )}

        {/* Notes */}
        {event.notes && (
          <div className="mb-3">
            <p className="text-sm text-gray-700 line-clamp-3">
              {event.notes}
            </p>
          </div>
        )}

        {/* Footer */}
        <div className="pt-3 border-t border-gray-100 flex justify-between items-center text-xs text-gray-500">
          <div className="flex items-center gap-3">
            {event.billableHours > 0 && (
              <span>{event.billableHours}h billable</span>
            )}
            {event.estimatedValue && event.estimatedValue !== "N/A" && (
              <span>{event.estimatedValue}</span>
            )}
          </div>
          <span className="capitalize">{event.status}</span>
        </div>
      </div>
    </>
  )
}