"use client"

import React, { useState, useEffect } from "react"
import { 
  Bell,
  X,
  Clock,
  Calendar,
  Users,
  MessageSquare,
  CheckCircle,
  AlertTriangle,
  Info,
  User,
  Settings,
  Volume2,
  VolumeX
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Switch } from "@/components/ui/switch"

interface Notification {
  id: string
  type: 'event_shared' | 'event_updated' | 'comment_added' | 'reminder' | 'deadline' | 'invitation' | 'mention'
  title: string
  message: string
  timestamp: Date
  read: boolean
  priority: 'low' | 'medium' | 'high' | 'urgent'
  eventId?: string
  userId?: string
  userName?: string
  userAvatar?: string
  actionUrl?: string
  metadata?: any
}

interface NotificationSystemProps {
  currentUser: any
  className?: string
}

const notificationTypes = {
  event_shared: { icon: Calendar, color: "text-blue-600", bg: "bg-blue-50" },
  event_updated: { icon: Clock, color: "text-purple-600", bg: "bg-purple-50" },
  comment_added: { icon: MessageSquare, color: "text-green-600", bg: "bg-green-50" },
  reminder: { icon: Bell, color: "text-yellow-600", bg: "bg-yellow-50" },
  deadline: { icon: AlertTriangle, color: "text-red-600", bg: "bg-red-50" },
  invitation: { icon: Users, color: "text-indigo-600", bg: "bg-indigo-50" },
  mention: { icon: User, color: "text-pink-600", bg: "bg-pink-50" }
}

// Mock notifications - in a real app, these would come from your backend/websocket
const mockNotifications: Notification[] = [
  {
    id: "notif-1",
    type: "event_shared",
    title: "Event Shared",
    message: "J. Mwangi shared 'Land Dispute Hearing' with you",
    timestamp: new Date(Date.now() - 5 * 60 * 1000), // 5 minutes ago
    read: false,
    priority: "medium",
    eventId: "CAL-001",
    userId: "jmwangi",
    userName: "J. Mwangi",
    userAvatar: "JM"
  },
  {
    id: "notif-2",
    type: "comment_added",
    title: "New Comment",
    message: "M. Wanjiku added a comment to 'Client Consultation'",
    timestamp: new Date(Date.now() - 15 * 60 * 1000), // 15 minutes ago
    read: false,
    priority: "low",
    eventId: "CAL-002",
    userId: "mwanjiku",
    userName: "M. Wanjiku",
    userAvatar: "MW"
  },
  {
    id: "notif-3",
    type: "deadline",
    title: "Deadline Reminder",
    message: "Court filing deadline in 2 hours - CIV-2024-001",
    timestamp: new Date(Date.now() - 30 * 60 * 1000), // 30 minutes ago
    read: false,
    priority: "urgent",
    eventId: "CAL-005"
  },
  {
    id: "notif-4",
    type: "event_updated",
    title: "Event Updated",
    message: "Time changed for 'Partners Meeting - Q4 Review'",
    timestamp: new Date(Date.now() - 45 * 60 * 1000), // 45 minutes ago
    read: true,
    priority: "medium",
    eventId: "CAL-003",
    userId: "lnjoroge",
    userName: "L. Njoroge",
    userAvatar: "LN"
  },
  {
    id: "notif-5",
    type: "mention",
    title: "You were mentioned",
    message: "D. Waweru mentioned you in 'Document Review' notes",
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
    read: true,
    priority: "medium",
    eventId: "CAL-004",
    userId: "dwaweru",
    userName: "D. Waweru",
    userAvatar: "DW"
  }
]

export const NotificationSystem: React.FC<NotificationSystemProps> = ({
  currentUser,
  className = ""
}) => {
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications)
  const [showPanel, setShowPanel] = useState(false)
  const [settings, setSettings] = useState({
    enabled: true,
    sound: true,
    desktop: true,
    email: false,
    eventShared: true,
    eventUpdated: true,
    comments: true,
    reminders: true,
    deadlines: true,
    mentions: true
  })

  const unreadCount = notifications.filter(n => !n.read).length
  
  // Simulate real-time notifications
  useEffect(() => {
    if (!settings.enabled) return

    const interval = setInterval(() => {
      // Simulate receiving a new notification occasionally
      if (Math.random() < 0.1) { // 10% chance every 30 seconds
        const newNotification: Notification = {
          id: `notif-${Date.now()}`,
          type: "comment_added",
          title: "New Activity",
          message: "There's new activity on your events",
          timestamp: new Date(),
          read: false,
          priority: "low"
        }
        
        setNotifications(prev => [newNotification, ...prev])
        
        // Play sound if enabled
        if (settings.sound) {
          // In a real app, you'd play an actual notification sound
          console.log("🔔 Notification sound")
        }
        
        // Show desktop notification if enabled
        if (settings.desktop && "Notification" in window) {
          new Notification(newNotification.title, {
            body: newNotification.message,
            icon: "/favicon.ico"
          })
        }
      }
    }, 30000) // Check every 30 seconds

    return () => clearInterval(interval)
  }, [settings])

  // Request desktop notification permission
  useEffect(() => {
    if (settings.desktop && "Notification" in window && Notification.permission === "default") {
      Notification.requestPermission()
    }
  }, [settings.desktop])

  const formatTimestamp = (timestamp: Date) => {
    const now = new Date()
    const diff = now.getTime() - timestamp.getTime()
    
    if (diff < 60 * 1000) return "Just now"
    if (diff < 60 * 60 * 1000) return `${Math.floor(diff / (60 * 1000))}m ago`
    if (diff < 24 * 60 * 60 * 1000) return `${Math.floor(diff / (60 * 60 * 1000))}h ago`
    return timestamp.toLocaleDateString()
  }

  const markAsRead = (notificationId: string) => {
    setNotifications(prev =>
      prev.map(n => n.id === notificationId ? { ...n, read: true } : n)
    )
  }

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })))
  }

  const deleteNotification = (notificationId: string) => {
    setNotifications(prev => prev.filter(n => n.id !== notificationId))
  }

  const clearAll = () => {
    setNotifications([])
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'border-l-red-500 bg-red-50/50'
      case 'high': return 'border-l-orange-500 bg-orange-50/50'
      case 'medium': return 'border-l-yellow-500 bg-yellow-50/50'
      default: return 'border-l-blue-500 bg-blue-50/50'
    }
  }

  return (
    <div className={`relative ${className}`}>
      {/* Notification Bell */}
      <Button
        variant="ghost"
        size="sm"
        onClick={() => setShowPanel(!showPanel)}
        className="relative h-8 w-8 p-0"
      >
        <Bell className="h-4 w-4" />
        {unreadCount > 0 && (
          <Badge className="absolute -top-1 -right-1 h-5 w-5 p-0 text-xs bg-red-500 text-white">
            {unreadCount > 9 ? '9+' : unreadCount}
          </Badge>
        )}
      </Button>

      {/* Notification Panel */}
      {showPanel && (
        <div className="absolute right-0 top-10 w-80 bg-white border border-gray-200 rounded-lg shadow-lg z-50 max-h-96 overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between p-3 border-b border-gray-200 bg-gray-50">
            <div className="flex items-center gap-2">
              <Bell className="h-4 w-4 text-gray-600" />
              <span className="font-medium text-gray-900">Notifications</span>
              {unreadCount > 0 && (
                <Badge variant="secondary" className="text-xs">
                  {unreadCount} new
                </Badge>
              )}
            </div>
            <div className="flex items-center gap-1">
              <Button
                variant="ghost"
                size="sm"
                onClick={markAllAsRead}
                disabled={unreadCount === 0}
                className="text-xs h-6 px-2"
              >
                Mark all read
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowPanel(false)}
                className="h-6 w-6 p-0"
              >
                <X className="h-3 w-3" />
              </Button>
            </div>
          </div>

          {/* Notifications List */}
          <div className="max-h-64 overflow-y-auto">
            {notifications.length === 0 ? (
              <div className="p-6 text-center text-gray-500">
                <Bell className="h-8 w-8 mx-auto mb-2 text-gray-300" />
                <p className="text-sm">No notifications</p>
              </div>
            ) : (
              notifications.map((notification) => {
                const config = notificationTypes[notification.type]
                const Icon = config.icon

                return (
                  <div
                    key={notification.id}
                    className={`
                      p-3 border-l-4 border-b border-gray-100 hover:bg-gray-50 cursor-pointer
                      ${getPriorityColor(notification.priority)}
                      ${!notification.read ? 'bg-blue-50/30' : ''}
                    `}
                    onClick={() => markAsRead(notification.id)}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`p-1.5 rounded-lg ${config.bg}`}>
                        <Icon className={`h-3 w-3 ${config.color}`} />
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <p className="text-sm font-medium text-gray-900 truncate">
                            {notification.title}
                          </p>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation()
                              deleteNotification(notification.id)
                            }}
                            className="h-4 w-4 p-0 opacity-0 hover:opacity-100"
                          >
                            <X className="h-3 w-3" />
                          </Button>
                        </div>
                        
                        <p className="text-xs text-gray-600 mt-1 line-clamp-2">
                          {notification.message}
                        </p>
                        
                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center gap-2">
                            {notification.userName && (
                              <div className="flex items-center gap-1">
                                <Avatar className="h-4 w-4">
                                  <AvatarFallback className="text-xs">
                                    {notification.userAvatar}
                                  </AvatarFallback>
                                </Avatar>
                                <span className="text-xs text-gray-500">
                                  {notification.userName}
                                </span>
                              </div>
                            )}
                          </div>
                          <span className="text-xs text-gray-400">
                            {formatTimestamp(notification.timestamp)}
                          </span>
                        </div>
                      </div>
                      
                      {!notification.read && (
                        <div className="w-2 h-2 bg-blue-500 rounded-full mt-1"></div>
                      )}
                    </div>
                  </div>
                )
              })
            )}
          </div>

          {/* Footer Actions */}
          {notifications.length > 0 && (
            <div className="p-2 border-t border-gray-200 bg-gray-50 flex justify-between">
              <Button
                variant="ghost"
                size="sm"
                onClick={clearAll}
                className="text-xs text-gray-600"
              >
                Clear all
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="text-xs text-gray-600"
              >
                <Settings className="h-3 w-3 mr-1" />
                Settings
              </Button>
            </div>
          )}
        </div>
      )}

      {/* Settings Modal - simplified for this example */}
      <div className="hidden">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <label className="font-medium">Enable Notifications</label>
            <Switch 
              checked={settings.enabled}
              onCheckedChange={(checked) => setSettings({...settings, enabled: checked})}
            />
          </div>
          <div className="flex items-center justify-between">
            <label className="font-medium">Sound</label>
            <Switch 
              checked={settings.sound}
              onCheckedChange={(checked) => setSettings({...settings, sound: checked})}
            />
          </div>
          <div className="flex items-center justify-between">
            <label className="font-medium">Desktop Notifications</label>
            <Switch 
              checked={settings.desktop}
              onCheckedChange={(checked) => setSettings({...settings, desktop: checked})}
            />
          </div>
        </div>
      </div>
    </div>
  )
}