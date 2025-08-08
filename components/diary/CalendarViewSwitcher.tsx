"use client"

import React, { useState } from "react"
import { 
  Calendar, 
  Grid3X3, 
  LayoutGrid, 
  List,
  ChevronLeft,
  ChevronRight,
  CalendarDays,
  Filter,
  Search,
  Settings
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export type CalendarView = 'day' | 'week' | 'month' | 'agenda'

interface CalendarViewSwitcherProps {
  currentView: CalendarView
  onViewChange: (view: CalendarView) => void
  currentDate: Date
  onDateChange: (date: Date) => void
  eventCount?: number
  onSearch?: (query: string) => void
  onFilter?: (filters: any) => void
  className?: string
}

const viewConfigs = {
  day: {
    icon: Calendar,
    label: 'Day',
    shortcut: 'D'
  },
  week: {
    icon: Grid3X3,
    label: 'Week',
    shortcut: 'W'
  },
  month: {
    icon: LayoutGrid,
    label: 'Month',
    shortcut: 'M'
  },
  agenda: {
    icon: List,
    label: 'Agenda',
    shortcut: 'A'
  }
}

export const CalendarViewSwitcher: React.FC<CalendarViewSwitcherProps> = ({
  currentView,
  onViewChange,
  currentDate,
  onDateChange,
  eventCount = 0,
  onSearch,
  onFilter,
  className = ""
}) => {
  const [searchQuery, setSearchQuery] = useState("")
  const [showFilters, setShowFilters] = useState(false)

  const handlePrevious = () => {
    const newDate = new Date(currentDate)
    
    switch (currentView) {
      case 'day':
        newDate.setDate(newDate.getDate() - 1)
        break
      case 'week':
        newDate.setDate(newDate.getDate() - 7)
        break
      case 'month':
        newDate.setMonth(newDate.getMonth() - 1)
        break
      case 'agenda':
        newDate.setDate(newDate.getDate() - 7) // Move by week for agenda
        break
    }
    
    onDateChange(newDate)
  }

  const handleNext = () => {
    const newDate = new Date(currentDate)
    
    switch (currentView) {
      case 'day':
        newDate.setDate(newDate.getDate() + 1)
        break
      case 'week':
        newDate.setDate(newDate.getDate() + 7)
        break
      case 'month':
        newDate.setMonth(newDate.getMonth() + 1)
        break
      case 'agenda':
        newDate.setDate(newDate.getDate() + 7) // Move by week for agenda
        break
    }
    
    onDateChange(newDate)
  }

  const handleToday = () => {
    onDateChange(new Date())
  }

  const handleSearch = (query: string) => {
    setSearchQuery(query)
    onSearch?.(query)
  }

  const formatDateRange = () => {
    const options: Intl.DateTimeFormatOptions = {
      month: 'long',
      year: 'numeric'
    }

    switch (currentView) {
      case 'day':
        return currentDate.toLocaleDateString('en-US', {
          weekday: 'long',
          month: 'long',
          day: 'numeric',
          year: 'numeric'
        })
      
      case 'week':
        const weekStart = new Date(currentDate)
        weekStart.setDate(currentDate.getDate() - currentDate.getDay())
        const weekEnd = new Date(weekStart)
        weekEnd.setDate(weekStart.getDate() + 6)
        
        if (weekStart.getMonth() === weekEnd.getMonth()) {
          return `${weekStart.toLocaleDateString('en-US', { month: 'long', day: 'numeric' })} - ${weekEnd.getDate()}, ${weekStart.getFullYear()}`
        } else {
          return `${weekStart.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - ${weekEnd.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}, ${weekStart.getFullYear()}`
        }
      
      case 'month':
        return currentDate.toLocaleDateString('en-US', options)
      
      case 'agenda':
        const agendaEnd = new Date(currentDate)
        agendaEnd.setDate(currentDate.getDate() + 30) // Next 30 days
        return `${currentDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - ${agendaEnd.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`
    }
  }

  const getWeekNumber = () => {
    const startOfYear = new Date(currentDate.getFullYear(), 0, 1)
    const pastDaysOfYear = (currentDate.getTime() - startOfYear.getTime()) / 86400000
    return Math.ceil((pastDaysOfYear + startOfYear.getDay() + 1) / 7)
  }

  return (
    <div className={`bg-white border-b border-gray-200 ${className}`}>
      {/* Main toolbar */}
      <div className="flex items-center justify-between p-4">
        {/* Left section - Navigation */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="sm"
              onClick={handlePrevious}
              className="h-8 w-8 p-0"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleNext}
              className="h-8 w-8 p-0"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handleToday}
              className="ml-2"
            >
              <CalendarDays className="h-4 w-4 mr-1" />
              Today
            </Button>
          </div>

          {/* Date display */}
          <div className="text-center">
            <h2 className="text-xl font-semibold text-gray-900">
              {formatDateRange()}
            </h2>
            {currentView === 'week' && (
              <p className="text-sm text-gray-600">
                Week {getWeekNumber()}
              </p>
            )}
          </div>
        </div>

        {/* Center section - Search */}
        {onSearch && (
          <div className="flex-1 max-w-md mx-8">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                type="text"
                placeholder="Search events..."
                value={searchQuery}
                onChange={(e) => handleSearch(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
        )}

        {/* Right section - View switcher and actions */}
        <div className="flex items-center gap-3">
          {/* Event count */}
          {eventCount > 0 && (
            <Badge variant="secondary" className="text-sm">
              {eventCount} event{eventCount !== 1 ? 's' : ''}
            </Badge>
          )}

          {/* Filter button */}
          {onFilter && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowFilters(!showFilters)}
              className={`h-8 w-8 p-0 ${showFilters ? 'bg-gray-100' : ''}`}
            >
              <Filter className="h-4 w-4" />
            </Button>
          )}

          {/* View switcher */}
          <div className="flex border border-gray-200 rounded-lg overflow-hidden">
            {Object.entries(viewConfigs).map(([view, config]) => {
              const Icon = config.icon
              const isActive = currentView === view
              
              return (
                <Button
                  key={view}
                  variant="ghost"
                  size="sm"
                  onClick={() => onViewChange(view as CalendarView)}
                  className={`h-8 px-3 rounded-none border-r border-gray-200 last:border-r-0 ${
                    isActive 
                      ? 'bg-blue-100 text-blue-700 border-blue-200' 
                      : 'hover:bg-gray-50'
                  }`}
                  title={`${config.label} view (${config.shortcut})`}
                >
                  <Icon className="h-4 w-4 sm:mr-1" />
                  <span className="hidden sm:inline">{config.label}</span>
                </Button>
              )
            })}
          </div>

          {/* Settings */}
          <Button
            variant="ghost"
            size="sm"
            className="h-8 w-8 p-0"
          >
            <Settings className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Filters panel */}
      {showFilters && onFilter && (
        <div className="border-t border-gray-200 p-4 bg-gray-50">
          <div className="flex items-center gap-4 flex-wrap">
            <div className="flex items-center gap-2">
              <label className="text-sm font-medium text-gray-700">Type:</label>
              <Select onValueChange={(value) => onFilter({ type: value })}>
                <SelectTrigger className="w-32 h-8">
                  <SelectValue placeholder="All" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="court">Court</SelectItem>
                  <SelectItem value="meeting">Meeting</SelectItem>
                  <SelectItem value="deadline">Deadline</SelectItem>
                  <SelectItem value="research">Research</SelectItem>
                  <SelectItem value="firm">Firm</SelectItem>
                  <SelectItem value="call">Call</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center gap-2">
              <label className="text-sm font-medium text-gray-700">Priority:</label>
              <Select onValueChange={(value) => onFilter({ priority: value })}>
                <SelectTrigger className="w-32 h-8">
                  <SelectValue placeholder="All" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Priorities</SelectItem>
                  <SelectItem value="critical">Critical</SelectItem>
                  <SelectItem value="urgent">Urgent</SelectItem>
                  <SelectItem value="attention">Attention</SelectItem>
                  <SelectItem value="planned">Planned</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center gap-2">
              <label className="text-sm font-medium text-gray-700">Status:</label>
              <Select onValueChange={(value) => onFilter({ status: value })}>
                <SelectTrigger className="w-32 h-8">
                  <SelectValue placeholder="All" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Statuses</SelectItem>
                  <SelectItem value="scheduled">Scheduled</SelectItem>
                  <SelectItem value="confirmed">Confirmed</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="cancelled">Cancelled</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setShowFilters(false)
                onFilter({})
              }}
              className="text-sm"
            >
              Clear Filters
            </Button>
          </div>
        </div>
      )}

      {/* Keyboard shortcuts hint */}
      <div className="hidden lg:block absolute top-4 right-4 text-xs text-gray-500">
        Press D/W/M/A to switch views
      </div>
    </div>
  )
}