"use client"

import React, { useState, useCallback } from "react"
import { EventTooltip } from "./EventTooltip"
import "./diary.css"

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

interface EngagementBarProps {
  events: EventData[]
  date: string
  className?: string
  onEventClick?: (event: EventData) => void
}

// Event type color mapping
const eventTypeColors = {
  court: "#dc2626", // red-600
  meeting: "#2563eb", // blue-600
  deadline: "#ea580c", // orange-600
  research: "#9333ea", // purple-600
  firm: "#4b5563", // gray-600
  call: "#16a34a", // green-600
  document_work: "#d97706" // amber-600
}

// Priority intensity multipliers
const priorityIntensity = {
  critical: 1.0,
  urgent: 0.8,
  attention: 0.6,
  planned: 0.4
}

export const EngagementBar: React.FC<EngagementBarProps> = ({
  events,
  date,
  className = "",
  onEventClick
}) => {
  const [hoveredEvent, setHoveredEvent] = useState<EventData | null>(null)
  const [tooltipPosition, setTooltipPosition] = useState({ x: 0, y: 0 })

  // Working hours: 7 AM to 7 PM (12 hours = 720 minutes)
  const workingHoursStart = 7 * 60 // 7 AM in minutes
  const workingHoursEnd = 19 * 60 // 7 PM in minutes
  const totalWorkingMinutes = workingHoursEnd - workingHoursStart

  // Create time segments (15-minute intervals)
  const segmentDuration = 15 // minutes
  const totalSegments = totalWorkingMinutes / segmentDuration
  const segments = Array.from({ length: totalSegments }, (_, index) => {
    const startMinutes = workingHoursStart + (index * segmentDuration)
    const endMinutes = startMinutes + segmentDuration
    return {
      index,
      startMinutes,
      endMinutes,
      events: [] as EventData[]
    }
  })

  // Assign events to segments
  events.forEach(event => {
    const [startHour, startMinute] = event.startTime.split(":").map(Number)
    const [endHour, endMinute] = event.endTime.split(":").map(Number)
    
    const eventStart = startHour * 60 + startMinute
    const eventEnd = endHour * 60 + endMinute

    segments.forEach(segment => {
      // Check if event overlaps with this segment
      if (eventStart < segment.endMinutes && eventEnd > segment.startMinutes) {
        segment.events.push(event)
      }
    })
  })

  const handleMouseEnter = useCallback((event: EventData, mouseEvent: React.MouseEvent) => {
    setHoveredEvent(event)
    setTooltipPosition({
      x: mouseEvent.clientX + 10,
      y: mouseEvent.clientY - 10
    })
  }, [])

  const handleMouseLeave = useCallback(() => {
    setHoveredEvent(null)
  }, [])

  const handleClick = useCallback((event: EventData) => {
    onEventClick?.(event)
  }, [onEventClick])

  // Calculate visual properties for each segment
  const getSegmentVisuals = (segment: typeof segments[0]) => {
    if (segment.events.length === 0) {
      return {
        height: "2px",
        opacity: 0.1,
        background: "#e5e7eb" // gray-200
      }
    }

    // Calculate engagement intensity based on event count and priorities
    const totalIntensity = segment.events.reduce((sum, event) => {
      const priority = priorityIntensity[event.priority as keyof typeof priorityIntensity] || 0.4
      return sum + priority
    }, 0)

    // Normalize intensity and map to height (2px to 12px on mobile, 2px to 24px on desktop)
    const normalizedIntensity = Math.min(totalIntensity, 3) / 3 // Cap at 3 for visual purposes
    const minHeight = 2
    const maxHeight = 12 // Will be overridden by CSS for larger screens
    const height = Math.max(minHeight, Math.round(minHeight + (maxHeight - minHeight) * normalizedIntensity))

    // Determine dominant color (most important event type)
    const dominantEvent = segment.events.reduce((prev, current) => {
      const prevPriority = priorityIntensity[prev.priority as keyof typeof priorityIntensity] || 0.4
      const currentPriority = priorityIntensity[current.priority as keyof typeof priorityIntensity] || 0.4
      return currentPriority > prevPriority ? current : prev
    })

    const baseColor = eventTypeColors[dominantEvent.type as keyof typeof eventTypeColors] || "#4b5563"
    const opacity = 0.3 + (normalizedIntensity * 0.7) // 0.3 to 1.0

    return {
      height: `${height}px`,
      opacity,
      background: baseColor,
      events: segment.events
    }
  }

  return (
    <div className={`relative ${className}`}>
      {/* Main engagement bar */}
      <div className="flex items-end h-6 md:h-8 lg:h-10 gap-0.5 md:gap-1">
        {segments.map(segment => {
          const visuals = getSegmentVisuals(segment)
          const hasEvents = segment.events.length > 0

          return (
            <div
              key={segment.index}
              className={`flex-1 engagement-bar-segment ${
                hasEvents 
                  ? "cursor-pointer hover:scale-y-110 hover:opacity-90" 
                  : ""
              }`}
              style={{
                height: visuals.height,
                background: visuals.background,
                opacity: visuals.opacity,
                minWidth: "2px",
                borderRadius: "1px"
              }}
              onMouseEnter={hasEvents ? (e) => {
                // Show tooltip for the most important event in this segment
                const dominantEvent = segment.events.reduce((prev, current) => {
                  const prevPriority = priorityIntensity[prev.priority as keyof typeof priorityIntensity] || 0.4
                  const currentPriority = priorityIntensity[current.priority as keyof typeof priorityIntensity] || 0.4
                  return currentPriority > prevPriority ? current : prev
                })
                handleMouseEnter(dominantEvent, e)
              } : undefined}
              onMouseLeave={hasEvents ? handleMouseLeave : undefined}
              onClick={hasEvents ? () => {
                const dominantEvent = segment.events.reduce((prev, current) => {
                  const prevPriority = priorityIntensity[prev.priority as keyof typeof priorityIntensity] || 0.4
                  const currentPriority = priorityIntensity[current.priority as keyof typeof priorityIntensity] || 0.4
                  return currentPriority > prevPriority ? current : prev
                })
                handleClick(dominantEvent)
              } : undefined}
              aria-label={hasEvents ? `${segment.events.length} event${segment.events.length > 1 ? 's' : ''} at ${Math.floor(segment.startMinutes / 60)}:${(segment.startMinutes % 60).toString().padStart(2, '0')}` : undefined}
              role={hasEvents ? "button" : undefined}
              tabIndex={hasEvents ? 0 : -1}
              onKeyDown={hasEvents ? (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  const dominantEvent = segment.events.reduce((prev, current) => {
                    const prevPriority = priorityIntensity[prev.priority as keyof typeof priorityIntensity] || 0.4
                    const currentPriority = priorityIntensity[current.priority as keyof typeof priorityIntensity] || 0.4
                    return currentPriority > prevPriority ? current : prev
                  })
                  handleClick(dominantEvent)
                }
              } : undefined}
            />
          )
        })}
      </div>

      {/* Time markers (shown only on larger screens) */}
      <div className="hidden md:flex justify-between mt-1 text-xs text-gray-400 px-0.5">
        <span>7 AM</span>
        <span>1 PM</span>
        <span>7 PM</span>
      </div>

      {/* Event Tooltip */}
      {hoveredEvent && (
        <EventTooltip
          event={hoveredEvent}
          isVisible={true}
          position={tooltipPosition}
          onClose={handleMouseLeave}
        />
      )}
    </div>
  )
}