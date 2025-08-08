"use client"

import React, { useState } from "react"
import { 
  Plus, 
  Gavel, 
  Users, 
  AlertCircle, 
  BookOpen, 
  Building, 
  Phone, 
  FileText,
  Clock,
  Calendar,
  MapPin,
  Zap,
  Copy
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"

interface EventTemplate {
  id: string
  name: string
  type: string
  icon: any
  duration: number // in minutes
  defaultPriority: string
  suggestedLocation: string
  suggestedParticipants: string[]
  prepTime: number // in minutes
  color: string
}

interface QuickEventCreatorProps {
  selectedDate?: string
  selectedTime?: string
  onCreateEvent: (eventData: any) => void
  onClose: () => void
  recentEvents?: any[]
  className?: string
}

const eventTemplates: EventTemplate[] = [
  {
    id: "court-hearing",
    name: "Court Hearing",
    type: "court",
    icon: Gavel,
    duration: 60,
    defaultPriority: "critical",
    suggestedLocation: "High Court",
    suggestedParticipants: ["Client", "Opposing Counsel", "Judge"],
    prepTime: 120,
    color: "bg-red-50 border-red-200 text-red-700"
  },
  {
    id: "client-meeting",
    name: "Client Meeting",
    type: "meeting",
    icon: Users,
    duration: 90,
    defaultPriority: "urgent",
    suggestedLocation: "Conference Room A",
    suggestedParticipants: ["Client"],
    prepTime: 30,
    color: "bg-blue-50 border-blue-200 text-blue-700"
  },
  {
    id: "case-research",
    name: "Case Research",
    type: "research",
    icon: BookOpen,
    duration: 120,
    defaultPriority: "attention",
    suggestedLocation: "Library",
    suggestedParticipants: ["Research Assistant"],
    prepTime: 15,
    color: "bg-purple-50 border-purple-200 text-purple-700"
  },
  {
    id: "document-review",
    name: "Document Review",
    type: "document_work",
    icon: FileText,
    duration: 45,
    defaultPriority: "attention",
    suggestedLocation: "Office",
    suggestedParticipants: [],
    prepTime: 10,
    color: "bg-amber-50 border-amber-200 text-amber-700"
  },
  {
    id: "client-call",
    name: "Client Call",
    type: "call",
    icon: Phone,
    duration: 30,
    defaultPriority: "planned",
    suggestedLocation: "Office",
    suggestedParticipants: ["Client"],
    prepTime: 5,
    color: "bg-green-50 border-green-200 text-green-700"
  },
  {
    id: "deadline-filing",
    name: "Court Filing",
    type: "deadline",
    icon: AlertCircle,
    duration: 30,
    defaultPriority: "critical",
    suggestedLocation: "Court Registry",
    suggestedParticipants: ["Court Clerk"],
    prepTime: 60,
    color: "bg-orange-50 border-orange-200 text-orange-700"
  }
]

export const QuickEventCreator: React.FC<QuickEventCreatorProps> = ({
  selectedDate,
  selectedTime,
  onCreateEvent,
  onClose,
  recentEvents = [],
  className = ""
}) => {
  const [quickTitle, setQuickTitle] = useState("")
  const [selectedTemplate, setSelectedTemplate] = useState<EventTemplate | null>(null)
  const [customDuration, setCustomDuration] = useState("")

  const formatTime = (time: string) => {
    const [hour, minute] = time.split(':').map(Number)
    const period = hour >= 12 ? 'PM' : 'AM'
    const displayHour = hour === 0 ? 12 : hour > 12 ? hour - 12 : hour
    return `${displayHour}:${minute.toString().padStart(2, '0')} ${period}`
  }

  const calculateEndTime = (startTime: string, durationMinutes: number) => {
    const [hour, minute] = startTime.split(':').map(Number)
    const totalMinutes = hour * 60 + minute + durationMinutes
    const endHour = Math.floor(totalMinutes / 60) % 24
    const endMinute = totalMinutes % 60
    return `${endHour.toString().padStart(2, '0')}:${endMinute.toString().padStart(2, '0')}`
  }

  const handleQuickCreate = () => {
    if (!quickTitle.trim()) return

    const startTime = selectedTime || "09:00"
    const duration = customDuration ? parseInt(customDuration) : 60
    const endTime = calculateEndTime(startTime, duration)

    const eventData = {
      id: `EVENT-${Date.now()}`,
      title: quickTitle,
      type: "meeting",
      date: selectedDate || new Date().toISOString().split('T')[0],
      startTime,
      endTime,
      location: "",
      venue: "",
      priority: "planned",
      status: "scheduled",
      participants: [],
      notes: "",
      fileCode: "",
      billableHours: duration / 60,
      estimatedValue: ""
    }

    onCreateEvent(eventData)
    setQuickTitle("")
    onClose()
  }

  const handleTemplateCreate = (template: EventTemplate) => {
    const startTime = selectedTime || "09:00"
    const endTime = calculateEndTime(startTime, template.duration)

    const eventData = {
      id: `EVENT-${Date.now()}`,
      title: template.name,
      type: template.type,
      date: selectedDate || new Date().toISOString().split('T')[0],
      startTime,
      endTime,
      location: template.suggestedLocation,
      venue: template.suggestedLocation,
      priority: template.defaultPriority,
      status: "scheduled",
      participants: template.suggestedParticipants.map(name => ({
        name,
        role: name === "Client" ? "Client" : "Participant",
        avatar: name.charAt(0),
        type: name === "Client" ? "client" : "external"
      })),
      notes: `Preparation time: ${template.prepTime} minutes`,
      fileCode: "",
      billableHours: template.duration / 60,
      estimatedValue: ""
    }

    onCreateEvent(eventData)
    onClose()
  }

  const handleDuplicateEvent = (event: any) => {
    const newEvent = {
      ...event,
      id: `EVENT-${Date.now()}`,
      title: `${event.title} (Copy)`,
      date: selectedDate || new Date().toISOString().split('T')[0],
      startTime: selectedTime || event.startTime,
      endTime: selectedTime ? calculateEndTime(selectedTime, 60) : event.endTime,
      status: "scheduled"
    }

    onCreateEvent(newEvent)
    onClose()
  }

  return (
    <div className={`bg-white border border-gray-200 rounded-lg shadow-lg p-4 ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Quick Create Event</h3>
          <p className="text-sm text-gray-600">
            {selectedDate && selectedTime ? (
              <>
                {new Date(selectedDate).toLocaleDateString('en-US', { 
                  weekday: 'short', month: 'short', day: 'numeric' 
                })} at {formatTime(selectedTime)}
              </>
            ) : (
              "Create a new event quickly"
            )}
          </p>
        </div>
        <Button variant="ghost" size="sm" onClick={onClose}>×</Button>
      </div>

      {/* Quick Title Input */}
      <div className="mb-4">
        <div className="flex gap-2">
          <Input
            placeholder="Event title..."
            value={quickTitle}
            onChange={(e) => setQuickTitle(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleQuickCreate()}
            className="flex-1"
          />
          <Input
            type="number"
            placeholder="60"
            value={customDuration}
            onChange={(e) => setCustomDuration(e.target.value)}
            className="w-20"
            title="Duration (minutes)"
          />
          <Button onClick={handleQuickCreate} disabled={!quickTitle.trim()}>
            <Plus className="h-4 w-4 mr-1" />
            Create
          </Button>
        </div>
      </div>

      {/* Event Templates */}
      <div className="mb-4">
        <h4 className="text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
          <Zap className="h-4 w-4" />
          Quick Templates
        </h4>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
          {eventTemplates.map((template) => {
            const Icon = template.icon
            return (
              <Button
                key={template.id}
                variant="outline"
                size="sm"
                onClick={() => handleTemplateCreate(template)}
                className={`h-auto p-3 justify-start text-left ${template.color} border hover:opacity-80`}
              >
                <div className="flex items-start gap-2">
                  <Icon className="h-4 w-4 mt-0.5 flex-shrink-0" />
                  <div className="min-w-0">
                    <div className="font-medium text-xs truncate">{template.name}</div>
                    <div className="text-xs opacity-75 mt-1">
                      {template.duration}m • {template.defaultPriority}
                    </div>
                  </div>
                </div>
              </Button>
            )
          })}
        </div>
      </div>

      {/* Recent Events for Duplication */}
      {recentEvents.length > 0 && (
        <div>
          <h4 className="text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
            <Copy className="h-4 w-4" />
            Duplicate Recent
          </h4>
          <div className="space-y-2 max-h-32 overflow-y-auto">
            {recentEvents.slice(0, 3).map((event) => (
              <div
                key={event.id}
                className="flex items-center justify-between p-2 bg-gray-50 rounded border hover:bg-gray-100 cursor-pointer"
                onClick={() => handleDuplicateEvent(event)}
              >
                <div className="flex items-center gap-2 min-w-0 flex-1">
                  <div className="text-sm font-medium truncate">{event.title}</div>
                  <Badge variant="secondary" className="text-xs">{event.type}</Badge>
                </div>
                <Copy className="h-3 w-3 text-gray-400 flex-shrink-0" />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}