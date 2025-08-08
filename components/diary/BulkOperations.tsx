"use client"

import React, { useState } from "react"
import { 
  CheckSquare, 
  Square, 
  Trash2, 
  Copy, 
  Calendar, 
  Clock,
  Users,
  Tag,
  Archive,
  Download,
  Upload,
  Filter,
  X,
  MoreHorizontal
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"

interface BulkOperationsProps {
  events: any[]
  selectedEvents: string[]
  onSelectionChange: (eventIds: string[]) => void
  onBulkAction: (action: string, eventIds: string[], params?: any) => void
  className?: string
}

const bulkActions = [
  { id: "delete", label: "Delete Events", icon: Trash2, color: "text-red-600", variant: "destructive" as const },
  { id: "duplicate", label: "Duplicate", icon: Copy, color: "text-blue-600", variant: "default" as const },
  { id: "reschedule", label: "Reschedule", icon: Calendar, color: "text-purple-600", variant: "default" as const },
  { id: "change-status", label: "Change Status", icon: CheckSquare, color: "text-green-600", variant: "default" as const },
  { id: "assign", label: "Assign to", icon: Users, color: "text-orange-600", variant: "default" as const },
  { id: "add-tags", label: "Add Tags", icon: Tag, color: "text-indigo-600", variant: "default" as const },
  { id: "archive", label: "Archive", icon: Archive, color: "text-gray-600", variant: "outline" as const },
  { id: "export", label: "Export", icon: Download, color: "text-teal-600", variant: "outline" as const }
]

const statusOptions = ["scheduled", "confirmed", "pending", "completed", "cancelled"]
const priorityOptions = ["critical", "urgent", "attention", "planned"]

export const BulkOperations: React.FC<BulkOperationsProps> = ({
  events,
  selectedEvents,
  onSelectionChange,
  onBulkAction,
  className = ""
}) => {
  const [showPanel, setShowPanel] = useState(false)
  const [activeAction, setActiveAction] = useState<string | null>(null)
  const [bulkParams, setBulkParams] = useState<any>({})

  const selectedCount = selectedEvents.length
  const allSelected = events.length > 0 && selectedEvents.length === events.length

  const handleSelectAll = () => {
    if (allSelected) {
      onSelectionChange([])
    } else {
      onSelectionChange(events.map(e => e.id))
    }
  }

  const handleEventSelection = (eventId: string, checked: boolean) => {
    if (checked) {
      onSelectionChange([...selectedEvents, eventId])
    } else {
      onSelectionChange(selectedEvents.filter(id => id !== eventId))
    }
  }

  const executeBulkAction = (actionId: string) => {
    if (selectedEvents.length === 0) return

    switch (actionId) {
      case "reschedule":
      case "change-status":
      case "assign":
      case "add-tags":
        setActiveAction(actionId)
        break
      default:
        onBulkAction(actionId, selectedEvents)
        setShowPanel(false)
        onSelectionChange([])
    }
  }

  const confirmParameterizedAction = () => {
    if (!activeAction || selectedEvents.length === 0) return
    
    onBulkAction(activeAction, selectedEvents, bulkParams)
    setActiveAction(null)
    setBulkParams({})
    setShowPanel(false)
    onSelectionChange([])
  }

  const getEventSummary = () => {
    const selected = events.filter(e => selectedEvents.includes(e.id))
    const types = [...new Set(selected.map(e => e.type))]
    const priorities = [...new Set(selected.map(e => e.priority))]
    
    return {
      types,
      priorities,
      totalHours: selected.reduce((sum, e) => sum + (e.billableHours || 0), 0),
      dateRange: selected.length > 0 ? {
        start: Math.min(...selected.map(e => new Date(e.date).getTime())),
        end: Math.max(...selected.map(e => new Date(e.date).getTime()))
      } : null
    }
  }

  const summary = getEventSummary()

  if (selectedEvents.length === 0 && !showPanel) {
    return (
      <div className={`flex items-center gap-2 ${className}`}>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setShowPanel(true)}
          className="text-gray-600"
        >
          <Filter className="h-4 w-4 mr-1" />
          Bulk Actions
        </Button>
      </div>
    )
  }

  return (
    <div className={`bg-white border border-gray-200 rounded-lg shadow-sm ${className}`}>
      {/* Selection Header */}
      <div className="flex items-center justify-between p-3 border-b border-gray-200 bg-gray-50">
        <div className="flex items-center gap-3">
          <Checkbox
            checked={allSelected}
            onCheckedChange={handleSelectAll}
            className="h-4 w-4"
          />
          <span className="text-sm font-medium text-gray-700">
            {selectedCount > 0 ? `${selectedCount} selected` : "Select events"}
          </span>
          
          {selectedCount > 0 && (
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="text-xs">
                {summary.types.join(", ")}
              </Badge>
              {summary.totalHours > 0 && (
                <Badge variant="outline" className="text-xs">
                  {summary.totalHours}h billable
                </Badge>
              )}
            </div>
          )}
        </div>

        <div className="flex items-center gap-1">
          {selectedCount > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onSelectionChange([])}
            >
              Clear
            </Button>
          )}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowPanel(!showPanel)}
          >
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Event List for Selection */}
      <div className="max-h-64 overflow-y-auto">
        {events.map((event) => (
          <div
            key={event.id}
            className={`flex items-center justify-between p-3 border-b border-gray-100 hover:bg-gray-50 ${
              selectedEvents.includes(event.id) ? 'bg-blue-50 border-blue-200' : ''
            }`}
          >
            <div className="flex items-center gap-3">
              <Checkbox
                checked={selectedEvents.includes(event.id)}
                onCheckedChange={(checked) => handleEventSelection(event.id, checked as boolean)}
                className="h-4 w-4"
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-sm truncate">{event.title}</span>
                  <Badge variant="secondary" className="text-xs">{event.type}</Badge>
                  <Badge 
                    variant={event.priority === 'critical' ? 'destructive' : 'outline'} 
                    className="text-xs"
                  >
                    {event.priority}
                  </Badge>
                </div>
                <div className="text-xs text-gray-600 mt-1">
                  {new Date(event.date).toLocaleDateString()} • {event.startTime} - {event.endTime}
                  {event.location && ` • ${event.location}`}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Bulk Actions Panel */}
      {showPanel && (
        <div className="p-3 border-t border-gray-200 bg-gray-50">
          {!activeAction ? (
            <div>
              <h4 className="text-sm font-medium text-gray-700 mb-2">Bulk Actions</h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                {bulkActions.map((action) => {
                  const Icon = action.icon
                  return (
                    <Button
                      key={action.id}
                      variant={action.variant}
                      size="sm"
                      onClick={() => executeBulkAction(action.id)}
                      disabled={selectedCount === 0}
                      className={`justify-start ${action.color}`}
                    >
                      <Icon className="h-4 w-4 mr-1" />
                      {action.label}
                    </Button>
                  )
                })}
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-medium text-gray-700">
                  {bulkActions.find(a => a.id === activeAction)?.label}
                </h4>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setActiveAction(null)}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>

              {activeAction === "reschedule" && (
                <div className="grid grid-cols-2 gap-2">
                  <Input
                    type="date"
                    value={bulkParams.newDate || ""}
                    onChange={(e) => setBulkParams({...bulkParams, newDate: e.target.value})}
                    placeholder="New date"
                  />
                  <Input
                    type="time"
                    value={bulkParams.newTime || ""}
                    onChange={(e) => setBulkParams({...bulkParams, newTime: e.target.value})}
                    placeholder="New time"
                  />
                </div>
              )}

              {activeAction === "change-status" && (
                <Select onValueChange={(value) => setBulkParams({...bulkParams, status: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    {statusOptions.map(status => (
                      <SelectItem key={status} value={status}>
                        {status.charAt(0).toUpperCase() + status.slice(1)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}

              {activeAction === "assign" && (
                <Select onValueChange={(value) => setBulkParams({...bulkParams, assignee: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Assign to..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="lnjoroge">L. Njoroge</SelectItem>
                    <SelectItem value="jmwangi">J. Mwangi</SelectItem>
                    <SelectItem value="mwanjiku">M. Wanjiku</SelectItem>
                    <SelectItem value="dwaweru">D. Waweru</SelectItem>
                  </SelectContent>
                </Select>
              )}

              {activeAction === "add-tags" && (
                <Input
                  value={bulkParams.tags || ""}
                  onChange={(e) => setBulkParams({...bulkParams, tags: e.target.value})}
                  placeholder="Enter tags (comma separated)"
                />
              )}

              <div className="flex gap-2 pt-2 border-t border-gray-200">
                <Button onClick={confirmParameterizedAction} size="sm">
                  Apply to {selectedCount} event{selectedCount !== 1 ? 's' : ''}
                </Button>
                <Button variant="outline" size="sm" onClick={() => setActiveAction(null)}>
                  Cancel
                </Button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}