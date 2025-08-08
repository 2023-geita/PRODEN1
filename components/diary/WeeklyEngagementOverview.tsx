"use client"

import React, { useState } from "react"
import { DayEngagementCard } from "./DayEngagementCard"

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

interface WeeklyEngagementOverviewProps {
  events: EventData[]
  currentWeek?: number
  currentMonth?: string
  currentYear?: number
  daysOfWeek: Array<{
    name: string
    date: number
    key: string
  }>
  onEventClick?: (event: EventData) => void
  onDayClick?: (date: string) => void
  className?: string
}

export const WeeklyEngagementOverview: React.FC<WeeklyEngagementOverviewProps> = ({
  events,
  currentWeek = 27,
  currentMonth = "July",
  currentYear = 2025,
  daysOfWeek,
  onEventClick,
  onDayClick,
  className = ""
}) => {
  const [selectedDay, setSelectedDay] = useState<string | null>(null)

  // Get today's date for highlighting
  const today = new Date()
  const todayDateString = today.toISOString().split('T')[0]

  const handleDayClick = (date: string) => {
    setSelectedDay(date)
    onDayClick?.(date)
  }

  // Calculate weekly summary
  const weeklyStats = {
    totalEvents: events.length,
    criticalEvents: events.filter(e => e.priority === 'critical').length,
    urgentEvents: events.filter(e => e.priority === 'urgent').length,
    totalBillableHours: events.reduce((sum, event) => sum + (event.billableHours || 0), 0),
    courtDays: new Set(events.filter(e => e.type === 'court').map(e => e.date)).size,
    busiestDay: (() => {
      const dayEventCounts = daysOfWeek.map(day => {
        const fullDate = `${currentYear}-${String(currentMonth === 'July' ? 7 : 1).padStart(2, '0')}-${String(day.date).padStart(2, '0')}`
        const dayEvents = events.filter(e => e.date === fullDate)
        return { day: day.name, count: dayEvents.length, date: fullDate }
      })
      return dayEventCounts.reduce((max, current) => current.count > max.count ? current : max, dayEventCounts[0])
    })()
  }

  return (
    <div className={`space-y-4 md:space-y-6 ${className}`}>
      {/* Weekly Summary Header */}
      <div className="bg-white border border-gray-200 rounded-lg p-4 md:p-6 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg md:text-xl font-semibold text-gray-900 mb-1">
              Week {currentWeek} Overview
            </h2>
            <p className="text-sm text-gray-600">
              {currentMonth} {currentYear} • {weeklyStats.totalEvents} events scheduled
            </p>
          </div>
          
          {/* Quick Stats */}
          <div className="flex flex-wrap gap-3 md:gap-4 text-sm">
            {weeklyStats.criticalEvents > 0 && (
              <div className="flex items-center gap-2 bg-red-50 text-red-700 px-3 py-1.5 rounded-full">
                <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                <span>{weeklyStats.criticalEvents} critical</span>
              </div>
            )}
            {weeklyStats.urgentEvents > 0 && (
              <div className="flex items-center gap-2 bg-orange-50 text-orange-700 px-3 py-1.5 rounded-full">
                <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                <span>{weeklyStats.urgentEvents} urgent</span>
              </div>
            )}
            {weeklyStats.totalBillableHours > 0 && (
              <div className="flex items-center gap-2 bg-green-50 text-green-700 px-3 py-1.5 rounded-full">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span>{weeklyStats.totalBillableHours}h billable</span>
              </div>
            )}
            {weeklyStats.courtDays > 0 && (
              <div className="flex items-center gap-2 bg-blue-50 text-blue-700 px-3 py-1.5 rounded-full">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span>{weeklyStats.courtDays} court day{weeklyStats.courtDays !== 1 ? 's' : ''}</span>
              </div>
            )}
          </div>
        </div>

        {/* Activity Insight */}
        {weeklyStats.busiestDay.count > 0 && (
          <div className="mt-4 p-3 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-700">
              <span className="font-medium">{weeklyStats.busiestDay.day}</span> is your busiest day with{' '}
              <span className="font-medium">{weeklyStats.busiestDay.count} events</span>
              {weeklyStats.totalBillableHours > 0 && (
                <span> • Average {(weeklyStats.totalBillableHours / weeklyStats.totalEvents).toFixed(1)}h per event</span>
              )}
            </p>
          </div>
        )}
      </div>

      {/* Daily Engagement Cards */}
      <div className="space-y-3 md:space-y-4">
        {daysOfWeek.map((day) => {
          const fullDate = `${currentYear}-${String(currentMonth === 'July' ? 7 : 1).padStart(2, '0')}-${String(day.date).padStart(2, '0')}`
          const eventsForDay = events.filter((event) => event.date === fullDate)
          const isToday = fullDate === todayDateString
          const isSelected = selectedDay === fullDate

          return (
            <DayEngagementCard
              key={day.key}
              dayName={day.name}
              date={day.date}
              fullDate={fullDate}
              events={eventsForDay}
              isToday={isToday}
              isSelected={isSelected}
              onEventClick={onEventClick}
              onDayClick={handleDayClick}
            />
          )
        })}
      </div>

      {/* Weekly Insights Footer */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-4 md:p-6">
        <div className="flex items-start gap-3">
          <div className="p-2 bg-blue-100 rounded-lg">
            <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
          </div>
          <div className="flex-1">
            <h3 className="font-medium text-blue-900 mb-1">Weekly Insights</h3>
            <div className="space-y-1 text-sm text-blue-800">
              {weeklyStats.totalEvents === 0 ? (
                <p>No events scheduled this week. Consider planning ahead for upcoming deadlines.</p>
              ) : (
                <>
                  <p>• Week intensity: {weeklyStats.totalEvents >= 20 ? 'Very High' : weeklyStats.totalEvents >= 15 ? 'High' : weeklyStats.totalEvents >= 10 ? 'Moderate' : 'Light'}</p>
                  {weeklyStats.criticalEvents > 0 && (
                    <p>• {weeklyStats.criticalEvents} critical event{weeklyStats.criticalEvents !== 1 ? 's' : ''} require immediate attention</p>
                  )}
                  {weeklyStats.totalBillableHours > 0 && (
                    <p>• Revenue potential: {weeklyStats.totalBillableHours} billable hours planned</p>
                  )}
                  {weeklyStats.courtDays > 0 && (
                    <p>• Court preparation needed for {weeklyStats.courtDays} day{weeklyStats.courtDays !== 1 ? 's' : ''}</p>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}