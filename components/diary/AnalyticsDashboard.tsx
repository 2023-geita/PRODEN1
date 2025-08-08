"use client"

import React, { useMemo } from "react"
import { 
  TrendingUp,
  TrendingDown,
  Activity,
  Clock,
  Calendar,
  Users,
  DollarSign,
  Target,
  BarChart3,
  PieChart,
  AlertCircle,
  CheckCircle,
  Star,
  Award
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

interface AnalyticsDashboardProps {
  events: any[]
  dateRange?: { start: Date; end: Date }
  className?: string
}

interface MetricCard {
  title: string
  value: string | number
  change?: number
  trend: 'up' | 'down' | 'neutral'
  icon: any
  color: string
  description?: string
}

export const AnalyticsDashboard: React.FC<AnalyticsDashboardProps> = ({
  events,
  dateRange,
  className = ""
}) => {
  const analytics = useMemo(() => {
    const now = new Date()
    const startOfWeek = new Date(now.setDate(now.getDate() - now.getDay()))
    const endOfWeek = new Date(now.setDate(now.getDate() - now.getDay() + 6))
    
    // Filter events for current period
    const currentWeekEvents = events.filter(event => {
      const eventDate = new Date(event.date)
      return eventDate >= startOfWeek && eventDate <= endOfWeek
    })

    // Previous week for comparison
    const prevWeekStart = new Date(startOfWeek)
    prevWeekStart.setDate(prevWeekStart.getDate() - 7)
    const prevWeekEnd = new Date(endOfWeek)
    prevWeekEnd.setDate(prevWeekEnd.getDate() - 7)
    
    const prevWeekEvents = events.filter(event => {
      const eventDate = new Date(event.date)
      return eventDate >= prevWeekStart && eventDate <= prevWeekEnd
    })

    // Calculate metrics
    const totalEvents = currentWeekEvents.length
    const totalBillableHours = currentWeekEvents.reduce((sum, e) => sum + (e.billableHours || 0), 0)
    const completedEvents = currentWeekEvents.filter(e => e.status === 'completed').length
    const criticalEvents = currentWeekEvents.filter(e => e.priority === 'critical').length
    
    const prevTotalEvents = prevWeekEvents.length
    const prevBillableHours = prevWeekEvents.reduce((sum, e) => sum + (e.billableHours || 0), 0)
    const prevCompletedEvents = prevWeekEvents.filter(e => e.status === 'completed').length

    // Calculate changes
    const eventsChange = prevTotalEvents > 0 ? ((totalEvents - prevTotalEvents) / prevTotalEvents) * 100 : 0
    const hoursChange = prevBillableHours > 0 ? ((totalBillableHours - prevBillableHours) / prevBillableHours) * 100 : 0
    const completionChange = prevCompletedEvents > 0 ? ((completedEvents - prevCompletedEvents) / prevCompletedEvents) * 100 : 0

    // Event type distribution
    const eventTypes = currentWeekEvents.reduce((acc, event) => {
      acc[event.type] = (acc[event.type] || 0) + 1
      return acc
    }, {} as Record<string, number>)

    // Priority distribution
    const priorities = currentWeekEvents.reduce((acc, event) => {
      acc[event.priority] = (acc[event.priority] || 0) + 1
      return acc
    }, {} as Record<string, number>)

    // Daily activity
    const dailyActivity = Array.from({ length: 7 }, (_, i) => {
      const date = new Date(startOfWeek)
      date.setDate(date.getDate() + i)
      const dayEvents = currentWeekEvents.filter(e => 
        new Date(e.date).toDateString() === date.toDateString()
      )
      return {
        day: date.toLocaleDateString('en-US', { weekday: 'short' }),
        events: dayEvents.length,
        hours: dayEvents.reduce((sum, e) => sum + (e.billableHours || 0), 0)
      }
    })

    // Performance metrics
    const completionRate = totalEvents > 0 ? (completedEvents / totalEvents) * 100 : 0
    const avgHoursPerEvent = totalEvents > 0 ? totalBillableHours / totalEvents : 0
    const criticalPercent = totalEvents > 0 ? (criticalEvents / totalEvents) * 100 : 0

    return {
      totalEvents,
      totalBillableHours,
      completedEvents,
      criticalEvents,
      eventsChange,
      hoursChange,
      completionChange,
      eventTypes,
      priorities,
      dailyActivity,
      completionRate,
      avgHoursPerEvent,
      criticalPercent
    }
  }, [events])

  const metricCards: MetricCard[] = [
    {
      title: "Total Events",
      value: analytics.totalEvents,
      change: analytics.eventsChange,
      trend: analytics.eventsChange > 0 ? 'up' : analytics.eventsChange < 0 ? 'down' : 'neutral',
      icon: Calendar,
      color: "text-blue-600 bg-blue-50",
      description: "Events this week"
    },
    {
      title: "Billable Hours",
      value: `${analytics.totalBillableHours.toFixed(1)}h`,
      change: analytics.hoursChange,
      trend: analytics.hoursChange > 0 ? 'up' : analytics.hoursChange < 0 ? 'down' : 'neutral',
      icon: Clock,
      color: "text-green-600 bg-green-50",
      description: "Hours logged"
    },
    {
      title: "Completion Rate",
      value: `${analytics.completionRate.toFixed(0)}%`,
      change: analytics.completionChange,
      trend: analytics.completionChange > 0 ? 'up' : analytics.completionChange < 0 ? 'down' : 'neutral',
      icon: CheckCircle,
      color: "text-purple-600 bg-purple-50",
      description: "Events completed"
    },
    {
      title: "Critical Events",
      value: analytics.criticalEvents,
      trend: analytics.criticalPercent > 30 ? 'up' : 'neutral',
      icon: AlertCircle,
      color: "text-red-600 bg-red-50",
      description: `${analytics.criticalPercent.toFixed(0)}% of total`
    }
  ]

  const eventTypeColors: Record<string, string> = {
    court: "bg-red-100 text-red-800",
    meeting: "bg-blue-100 text-blue-800",
    deadline: "bg-orange-100 text-orange-800",
    research: "bg-purple-100 text-purple-800",
    firm: "bg-gray-100 text-gray-800",
    call: "bg-green-100 text-green-800",
    document_work: "bg-amber-100 text-amber-800"
  }

  const priorityColors: Record<string, string> = {
    critical: "bg-red-500",
    urgent: "bg-orange-500",
    attention: "bg-yellow-500",
    planned: "bg-blue-500"
  }

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Analytics Dashboard</h2>
          <p className="text-gray-600">Insights into your legal practice performance</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <BarChart3 className="h-4 w-4 mr-1" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {metricCards.map((metric, index) => {
          const Icon = metric.icon
          const TrendIcon = metric.trend === 'up' ? TrendingUp : metric.trend === 'down' ? TrendingDown : Activity

          return (
            <div key={index} className="bg-white border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div className={`p-2 rounded-lg ${metric.color}`}>
                  <Icon className="h-5 w-5" />
                </div>
                {metric.change !== undefined && (
                  <div className={`flex items-center text-xs ${
                    metric.trend === 'up' ? 'text-green-600' : 
                    metric.trend === 'down' ? 'text-red-600' : 'text-gray-600'
                  }`}>
                    <TrendIcon className="h-3 w-3 mr-1" />
                    {Math.abs(metric.change).toFixed(1)}%
                  </div>
                )}
              </div>
              
              <div className="mt-3">
                <div className="text-2xl font-bold text-gray-900">{metric.value}</div>
                <div className="text-sm text-gray-600">{metric.title}</div>
                {metric.description && (
                  <div className="text-xs text-gray-500 mt-1">{metric.description}</div>
                )}
              </div>
            </div>
          )
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Daily Activity Chart */}
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Daily Activity</h3>
            <Activity className="h-5 w-5 text-gray-400" />
          </div>
          
          <div className="space-y-3">
            {analytics.dailyActivity.map((day, index) => {
              const maxEvents = Math.max(...analytics.dailyActivity.map(d => d.events))
              const width = maxEvents > 0 ? (day.events / maxEvents) * 100 : 0
              
              return (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-8 text-xs text-gray-600 font-medium">{day.day}</div>
                  <div className="flex-1 bg-gray-100 rounded-full h-2 relative">
                    <div 
                      className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${width}%` }}
                    />
                  </div>
                  <div className="text-xs text-gray-600 w-12 text-right">
                    {day.events} ({day.hours.toFixed(1)}h)
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Event Type Distribution */}
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Event Types</h3>
            <PieChart className="h-5 w-5 text-gray-400" />
          </div>
          
          <div className="space-y-2">
            {Object.entries(analytics.eventTypes)
              .sort(([,a], [,b]) => (b as number) - (a as number))
              .map(([type, count], index) => (
                <div key={type} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Badge className={`text-xs ${eventTypeColors[type] || 'bg-gray-100 text-gray-800'}`}>
                      {type.replace('_', ' ')}
                    </Badge>
                  </div>
                  <div className="text-sm font-medium text-gray-900">{count as number}</div>
                </div>
              ))}
          </div>
        </div>
      </div>

      {/* Priority Distribution & Performance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Priority Breakdown */}
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Priority Levels</h3>
            <Target className="h-5 w-5 text-gray-400" />
          </div>
          
          <div className="space-y-3">
            {Object.entries(analytics.priorities)
              .sort(([,a], [,b]) => (b as number) - (a as number))
              .map(([priority, count]) => {
                const total = Object.values(analytics.priorities).reduce((sum, c) => Number(sum) + Number(c), 0) as number
                const percentage = total > 0 ? (Number(count) / total) * 100 : 0
                
                return (
                  <div key={priority} className="flex items-center gap-3">
                    <div className="flex items-center gap-2 w-20">
                      <div className={`w-3 h-3 rounded-full ${priorityColors[priority] || 'bg-gray-400'}`} />
                      <span className="text-xs font-medium capitalize">{priority}</span>
                    </div>
                    <div className="flex-1 bg-gray-100 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${priorityColors[priority] || 'bg-gray-400'}`}
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                    <div className="text-xs text-gray-600 w-12 text-right">
                      {count as number} ({percentage.toFixed(0)}%)
                    </div>
                  </div>
                )
              })}
          </div>
        </div>

        {/* Performance Insights */}
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Performance Insights</h3>
            <Award className="h-5 w-5 text-gray-400" />
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
              <div className="flex items-center gap-2">
                <Star className="h-4 w-4 text-green-600" />
                <span className="text-sm font-medium text-green-900">Avg Hours/Event</span>
              </div>
              <span className="text-sm font-bold text-green-900">
                {analytics.avgHoursPerEvent.toFixed(1)}h
              </span>
            </div>
            
            <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-blue-600" />
                <span className="text-sm font-medium text-blue-900">Success Rate</span>
              </div>
              <span className="text-sm font-bold text-blue-900">
                {analytics.completionRate.toFixed(0)}%
              </span>
            </div>
            
            <div className="flex items-center justify-between p-3 bg-orange-50 rounded-lg">
              <div className="flex items-center gap-2">
                <AlertCircle className="h-4 w-4 text-orange-600" />
                <span className="text-sm font-medium text-orange-900">Critical Workload</span>
              </div>
              <span className="text-sm font-bold text-orange-900">
                {analytics.criticalPercent.toFixed(0)}%
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-center justify-between">
          <div>
            <h4 className="font-semibold text-gray-900">Optimize Your Practice</h4>
            <p className="text-sm text-gray-600 mt-1">
              Based on your analytics, here are some recommendations
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              View Trends
            </Button>
            <Button size="sm">
              Get Insights
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}