"use client"

import { useRouter } from "next/navigation"

import type React from "react"
import { useState, useRef, useEffect } from "react"
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  Plus,
  Bell,
  User,
  Users,
  FileText,
  Camera,
  Brain,
  Search,
  Trash2,
  AlertCircle,
  Gavel,
  Building,
  Phone,
  BookOpen,
  X,
  Save,
  Upload,
  Download,
  Eye,
  Zap,
  Target,
  TrendingUp,
  Activity,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { WeeklyEngagementOverview } from "@/components/diary/WeeklyEngagementOverview"
import { CalendarViewSwitcher, type CalendarView } from "@/components/diary/CalendarViewSwitcher"
import { DayView } from "@/components/diary/DayView"
import { MonthView } from "@/components/diary/MonthView"
import { AgendaView } from "@/components/diary/AgendaView"
import { NotesSystem } from "@/components/diary/NotesSystem"
import { AttachmentsSystem } from "@/components/diary/AttachmentsSystem"
import { CollaborationSystem } from "@/components/diary/CollaborationSystem"
import { QuickEventCreator } from "@/components/diary/QuickEventCreator"
import { BulkOperations } from "@/components/diary/BulkOperations"
import { NotificationSystem } from "@/components/diary/NotificationSystem"
import { AnalyticsDashboard } from "@/components/diary/AnalyticsDashboard"

// Enhanced calendar events data with rich details
const calendarEvents = [
  {
    id: "CAL-001",
    type: "court",
    title: "Land Dispute Hearing",
    fileCode: "CIV-2024-001",
    date: "2025-07-04", // Changed to 2025-07-04 (Thursday)
    startTime: "09:00",
    endTime: "09:45", // 45 min duration
    location: "High Court Room 3",
    venue: "High Court, Court 10", // Specific venue for display
    priority: "critical",
    status: "confirmed",
    participants: [
      { name: "J. Mwangi", role: "Lead Counsel", avatar: "JM", type: "internal" },
      { name: "Peter Mwangi", role: "Client", avatar: "PM", type: "client" },
      { name: "Judge Kamau", role: "Presiding Judge", avatar: "JK", type: "external" },
      { name: "Opposing Counsel", role: "Defense", avatar: "OC", type: "external" },
    ],
    notes: "Bring original title deed and witness statements. Judge prefers concise arguments.",
    preparation: ["Review case file thoroughly", "Prepare opening statement"],
    attachments: [{ id: "ATT-001", name: "Title_Deed_Original.pdf", type: "document", size: "2.4 MB" }],
    aiSuggestions: ["Review similar land dispute cases from last 6 months"],
    billableHours: 0.75,
    estimatedValue: "KSh 150,000",
    reminders: ["24h before", "2h before"],
    collaborators: ["J. Mwangi"],
    tags: ["land dispute", "high court", "critical"],
    linkedFiles: ["CIV-2024-001"],
    outcome: "",
    followUp: [],
  },
  {
    id: "CAL-002",
    type: "meeting",
    title: "Client Consultation - Estate Planning",
    fileCode: "EST-2024-012",
    date: "2025-07-04", // Changed to 2025-07-04 (Thursday)
    startTime: "11:30",
    endTime: "13:00", // 1.5 hrs duration
    location: "Conference Room A",
    venue: "Denning & Associates Office",
    priority: "urgent",
    status: "confirmed",
    participants: [
      { name: "M. Wanjiku", role: "Estate Lawyer", avatar: "MW", type: "internal" },
      { name: "Sarah Njeri", role: "Client", avatar: "SN", type: "client" },
      { name: "John Njeri", role: "Spouse", avatar: "JN", type: "client" },
    ],
    notes: "New client seeking comprehensive estate planning. High net worth individual with complex asset portfolio.",
    preparation: ["Prepare estate planning questionnaire"],
    attachments: [{ id: "ATT-004", name: "Estate_Planning_Questionnaire.pdf", type: "document", size: "856 KB" }],
    aiSuggestions: ["Consider trust structures for tax optimization"],
    billableHours: 1.5,
    estimatedValue: "KSh 75,000",
    reminders: ["1h before"],
    collaborators: ["M. Wanjiku"],
    tags: ["estate planning", "new client", "high value"],
    linkedFiles: ["EST-2024-012"],
    outcome: "",
    followUp: [],
  },
  {
    id: "CAL-003",
    type: "firm", // Changed type to firm
    title: "Partners Meeting - Q4 Review",
    fileCode: "FIRM-2024-001",
    date: "2025-07-04", // Changed to 2025-07-04 (Thursday)
    startTime: "14:00",
    endTime: "15:00", // 1 hr duration
    location: "Boardroom",
    venue: "Denning & Associates Office",
    priority: "attention",
    status: "confirmed",
    participants: [
      { name: "L. Njoroge", role: "Senior Partner", avatar: "LN", type: "internal" },
      { name: "J. Mwangi", role: "Partner", avatar: "JM", type: "internal" },
      { name: "D. Waweru", role: "Partner", avatar: "DW", type: "internal" },
      { name: "M. Wanjiku", role: "Associate", avatar: "MW", type: "internal" },
    ],
    notes: "Monthly partners meeting to discuss firm performance, new business opportunities, and strategic planning.",
    preparation: ["Review monthly financial reports"],
    attachments: [{ id: "ATT-010", name: "Monthly_Financial_Report.xlsx", type: "document", size: "1.9 MB" }],
    aiSuggestions: ["Analyze billing trends and efficiency"],
    billableHours: 0,
    estimatedValue: "N/A",
    reminders: ["1h before"],
    collaborators: ["All Partners"],
    tags: ["partners meeting", "firm business", "strategic"],
    linkedFiles: ["FIRM-2024-001"],
    outcome: "",
    followUp: [],
  },
  {
    id: "CAL-004",
    type: "document_work", // New type
    title: "Document Review - Commercial Agreement",
    fileCode: "COM-2024-005",
    date: "2025-07-04", // Changed to 2025-07-04 (Thursday)
    startTime: "16:00",
    endTime: "16:45", // 45 min duration
    location: "Office",
    venue: "Remote",
    priority: "attention",
    status: "scheduled",
    participants: [{ name: "A. Kimani", role: "Associate", avatar: "AK", type: "internal" }],
    notes: "Review commercial contract amendments focusing on liability clauses and payment terms.",
    preparation: ["Review contract amendments"],
    attachments: [{ id: "ATT-002", name: "Commercial_Contract.pdf", type: "document", size: "1.8 MB" }],
    aiSuggestions: ["Consider trust structures for tax optimization"],
    billableHours: 0.75,
    estimatedValue: "KSh 40,000",
    reminders: ["2h before"],
    collaborators: ["A. Kimani"],
    tags: ["document review", "commercial"],
    linkedFiles: ["COM-2024-005"],
    outcome: "",
    followUp: [],
  },
  {
    id: "CAL-005",
    type: "deadline",
    title: "File defence [CIV-001]",
    fileCode: "CIV-2024-001",
    date: "2025-07-04", // Changed to 2025-07-04 (Thursday)
    startTime: "17:00",
    endTime: "17:00", // Instant deadline
    location: "Court Registry",
    venue: "Constitutional Court Registry",
    priority: "critical",
    status: "pending",
    participants: [
      { name: "L. Njoroge", role: "Filing Counsel", avatar: "LN", type: "internal" },
      { name: "Court Clerk", role: "Registry Officer", avatar: "CC", type: "external" },
    ],
    notes:
      "Final deadline for constitutional petition response. No extensions possible. Ensure all documents are properly formatted and signed.",
    preparation: ["Final review of response document"],
    attachments: [{ id: "ATT-008", name: "Constitutional_Response_Final.pdf", type: "document", size: "4.8 MB" }],
    aiSuggestions: ["Double-check all procedural requirements"],
    billableHours: 1.0,
    estimatedValue: "KSh 25,000",
    reminders: ["48h before", "24h before"],
    collaborators: ["L. Njoroge"],
    tags: ["constitutional", "filing", "deadline"],
    linkedFiles: ["CON-2024-008"],
    outcome: "",
    followUp: [],
  },
  // Events for other days in the week of July 4, 2025 (assuming July 1st is Monday for display purposes)
  {
    id: "CAL-006",
    type: "meeting",
    title: "Team Standup",
    fileCode: "FIRM-2025-002",
    date: "2025-07-01", // Monday (for display)
    startTime: "09:00",
    endTime: "09:30",
    location: "Office",
    venue: "Main Office",
    priority: "planned",
    status: "confirmed",
    participants: [{ name: "All Team", role: "Internal", avatar: "AT", type: "internal" }],
    notes: "Daily standup meeting.",
    preparation: [],
    attachments: [],
    aiSuggestions: [],
    billableHours: 0,
    estimatedValue: "N/A",
    reminders: [],
    collaborators: [],
    tags: ["firm", "meeting"],
    linkedFiles: [],
    outcome: "",
    followUp: [],
  },
  {
    id: "CAL-007",
    type: "research",
    title: "Case Law Review",
    fileCode: "CRM-2024-007",
    date: "2025-07-02", // Tuesday (for display)
    startTime: "10:00",
    endTime: "12:00",
    location: "Library",
    venue: "Online Database",
    priority: "attention",
    status: "scheduled",
    participants: [{ name: "Research Assistant", role: "Legal Researcher", avatar: "RA", type: "internal" }],
    notes: "Review recent criminal case law.",
    preparation: [],
    attachments: [],
    aiSuggestions: [],
    billableHours: 2,
    estimatedValue: "KSh 30,000",
    reminders: [],
    collaborators: [],
    tags: ["research", "criminal"],
    linkedFiles: [],
    outcome: "",
    followUp: [],
  },
  {
    id: "CAL-008",
    type: "call",
    title: "Client Follow-up Call",
    fileCode: "FAM-2024-006",
    date: "2025-07-05", // Friday (for display)
    startTime: "10:00",
    endTime: "10:30",
    location: "Office",
    venue: "Phone Call",
    priority: "planned",
    status: "scheduled",
    participants: [{ name: "M. Wanjiku", role: "Family Lawyer", avatar: "MW", type: "internal" }],
    notes: "Follow up on divorce mediation progress.",
    preparation: [],
    attachments: [],
    aiSuggestions: [],
    billableHours: 0.5,
    estimatedValue: "KSh 10,000",
    reminders: [],
    collaborators: [],
    tags: ["family law", "client call"],
    linkedFiles: [],
    outcome: "",
    followUp: [],
  },
]

// Time slots for the weekly view (7 AM to 7 PM)
const timeSlots = [
  "07:00",
  "08:00",
  "09:00",
  "10:00",
  "11:00",
  "12:00",
  "13:00",
  "14:00",
  "15:00",
  "16:00",
  "17:00",
  "18:00",
  "19:00",
]

// Days of the week (adjusted for display, assuming July 1st is Monday)
const daysOfWeek = [
  { name: "Monday", date: 1, key: "monday" },
  { name: "Tuesday", date: 2, key: "tuesday" },
  { name: "Wednesday", date: 3, key: "wednesday" },
  { name: "Thursday", date: 4, key: "thursday" }, // This will be July 4th for display
  { name: "Friday", date: 5, key: "friday" },
  { name: "Saturday", date: 6, key: "saturday" },
  { name: "Sunday", date: 7, key: "sunday" },
]

// Event type configurations
const eventTypeConfig = {
  court: {
    icon: Gavel,
    color: "text-red-600",
    bg: "bg-gray-50",
    border: "border-gray-200",
    label: "Court",
  },
  meeting: {
    icon: Users,
    color: "text-blue-600",
    bg: "bg-gray-50",
    border: "border-gray-200",
    label: "Meeting",
  },
  deadline: {
    icon: AlertCircle,
    color: "text-orange-600",
    bg: "bg-gray-50",
    border: "border-gray-200",
    label: "Deadline",
  },
  research: {
    icon: BookOpen,
    color: "text-purple-600",
    bg: "bg-gray-50",
    border: "border-gray-200",
    label: "Research",
  },
  firm: {
    icon: Building,
    color: "text-gray-600",
    bg: "bg-gray-50",
    border: "border-gray-200",
    label: "Firm",
  },
  call: {
    icon: Phone,
    color: "text-green-600",
    bg: "bg-gray-50",
    border: "border-gray-200",
    label: "Call",
  },
  document_work: {
    // New type for document work
    icon: FileText,
    color: "text-orange-600",
    bg: "bg-gray-50",
    border: "border-gray-200",
    label: "Document Work",
  },
}

// Priority colors
const priorityColors = {
  critical: "border-l-red-500 bg-red-50/50",
  urgent: "border-l-orange-500 bg-orange-50/50",
  attention: "border-l-yellow-500 bg-yellow-50/50",
  planned: "border-l-blue-500 bg-blue-50/50",
}

// Team members for collaboration
const teamMembers = [
  { id: "lnjoroge", name: "L. Njoroge", fullName: "Lucy Njoroge", role: "Senior Partner", avatar: "LN" },
  { id: "jmwangi", name: "J. Mwangi", fullName: "John Mwangi", role: "Partner", avatar: "JM" },
  { id: "mwanjiku", name: "M. Wanjiku", fullName: "Mary Wanjiku", role: "Associate", avatar: "MW" },
  { id: "dwaweru", name: "D. Waweru", fullName: "David Waweru", role: "Partner", avatar: "DW" },
  { id: "pmutua", name: "P. Mutua", fullName: "Paul Mutua", role: "Senior Associate", avatar: "PM" },
]

interface EventModalProps {
  event?: (typeof calendarEvents)[0] | null
  isOpen: boolean
  onClose: () => void
  onSave: (eventData: any) => void
  selectedDate?: string
  selectedTime?: string
}

const EventModal: React.FC<EventModalProps> = ({ event, isOpen, onClose, onSave, selectedDate, selectedTime }) => {
  const [activeTab, setActiveTab] = useState("details")
  const [eventData, setEventData] = useState(
    event || {
      id: "",
      type: "meeting",
      title: "",
      fileCode: "",
      date: selectedDate || "",
      startTime: selectedTime || "",
      endTime: "",
      location: "",
      venue: "",
      priority: "planned",
      status: "scheduled",
      participants: [],
      notes: "",
      preparation: [],
      attachments: [],
      aiSuggestions: [],
      billableHours: 0,
      estimatedValue: "",
      reminders: [],
      collaborators: [],
      tags: [],
      linkedFiles: [],
      outcome: "",
      followUp: [],
    },
  )

  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleInputChange = (field: string, value: any) => setEventData((prev) => ({ ...prev, [field]: value }))

  const handleAddParticipant = () => {
    const newParticipant = { name: "", role: "", avatar: "", type: "client" }
    setEventData((prev) => ({
      ...prev,
      participants: [...prev.participants, newParticipant],
    }))
  }

  const handleRemoveParticipant = (index: number) =>
    setEventData((prev) => ({
      ...prev,
      participants: prev.participants.filter((_, i) => i !== index),
    }))

  const handleParticipantChange = (index: number, field: string, value: string) =>
    setEventData((prev) => ({
      ...prev,
      participants: prev.participants.map((p, i) => (i === index ? { ...p, [field]: value } : p)),
    }))

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (files) {
      const newAttachments = Array.from(files).map((file) => ({
        id: `ATT-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        name: file.name,
        type: file.type.includes("image") ? "images" : "document",
        size: `${(file.size / 1024 / 1024).toFixed(1)} MB`,
      }))

      setEventData((prev) => ({
        ...prev,
        attachments: [...prev.attachments, ...newAttachments],
      }))
    }
  }

  const handleRemoveAttachment = (attachmentId: string) =>
    setEventData((prev) => ({
      ...prev,
      attachments: prev.attachments.filter((att) => att.id !== attachmentId),
    }))

  const handleSave = () => {
    onSave(eventData)
    onClose()
  }

  if (!isOpen) return null

  const EventIcon = eventTypeConfig[eventData.type as keyof typeof eventTypeConfig]?.icon || Users

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" onClick={onClose} />

      <div className="relative bg-white rounded-lg shadow-2xl w-full max-w-4xl mx-auto border border-gray-200 max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-white sticky top-0 z-10">
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-lg ${eventTypeConfig[eventData.type as keyof typeof eventTypeConfig]?.bg || "bg-gray-100"}`}>
              <EventIcon className={`h-5 w-5 ${eventTypeConfig[eventData.type as keyof typeof eventTypeConfig]?.color || "text-gray-600"}`} />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">{event ? "Edit Event" : "New Event"}</h3>
              <p className="text-body text-gray-500">
                {eventData.date} {eventData.startTime && `at ${eventData.startTime}`}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleSave}
              className="bg-gray-900 text-white hover:bg-gray-800"
            >
              <Save className="h-4 w-4 mr-2" />
              Save
            </Button>
            <Button variant="ghost" size="sm" onClick={onClose} className="h-8 w-8 p-0">
              <X className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1">
          <div className="border-b border-gray-200 px-4">
            <TabsList className="grid w-full grid-cols-6">
              <TabsTrigger value="details">Details</TabsTrigger>
              <TabsTrigger value="notes">Notes</TabsTrigger>
              <TabsTrigger value="attachments">Files</TabsTrigger>
              <TabsTrigger value="collaboration">Team</TabsTrigger>
              <TabsTrigger value="participants">Participants</TabsTrigger>
              <TabsTrigger value="ai">AI Assist</TabsTrigger>
            </TabsList>
          </div>

          <div className="overflow-y-auto max-h-[calc(90vh-200px)]">
            <TabsContent value="details" className="p-4 space-y-4">
              {/* Basic Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-body font-medium text-gray-700 mb-1">Event Title</label>
                  <Input
                    value={eventData.title}
                    onChange={(e) => handleInputChange("title", e.target.value)}
                    placeholder="Enter event title"
                  />
                </div>
                <div>
                  <label className="block text-body font-medium text-gray-700 mb-1">File Code</label>
                  <Input
                    value={eventData.fileCode}
                    onChange={(e) => handleInputChange("fileCode", e.target.value)}
                    placeholder="e.g., CIV-2024-001"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-body font-medium text-gray-700 mb-1">Event Type</label>
                  <Select value={eventData.type} onValueChange={(value) => handleInputChange("type", value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.entries(eventTypeConfig).map(([key, config]) => (
                        <SelectItem key={key} value={key}>
                          <div className="flex items-center gap-2">
                            <config.icon className={`h-4 w-4 ${config.color}`} />
                            {config.label}
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="block text-body font-medium text-gray-700 mb-1">Priority</label>
                  <Select value={eventData.priority} onValueChange={(value) => handleInputChange("priority", value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="critical">Critical</SelectItem>
                      <SelectItem value="urgent">Urgent</SelectItem>
                      <SelectItem value="attention">Attention</SelectItem>
                      <SelectItem value="planned">Planned</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="block text-body font-medium text-gray-700 mb-1">Status</label>
                  <Select value={eventData.status} onValueChange={(value) => handleInputChange("status", value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="scheduled">Scheduled</SelectItem>
                      <SelectItem value="confirmed">Confirmed</SelectItem>
                      <SelectItem value="pending">Pending</SelectItem>
                      <SelectItem value="completed">Completed</SelectItem>
                      <SelectItem value="cancelled">Cancelled</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Date and Time */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-body font-medium text-gray-700 mb-1">Date</label>
                  <Input
                    type="date"
                    value={eventData.date}
                    onChange={(e) => handleInputChange("date", e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-body font-medium text-gray-700 mb-1">Start Time</label>
                  <Input
                    type="time"
                    value={eventData.startTime}
                    onChange={(e) => handleInputChange("startTime", e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-body font-medium text-gray-700 mb-1">End Time</label>
                  <Input
                    type="time"
                    value={eventData.endTime}
                    onChange={(e) => handleInputChange("endTime", e.target.value)}
                  />
                </div>
              </div>

              {/* Location */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-body font-medium text-gray-700 mb-1">Location</label>
                  <Input
                    value={eventData.location}
                    onChange={(e) => handleInputChange("location", e.target.value)}
                    placeholder="e.g., Conference Room A"
                  />
                </div>
                <div>
                  <label className="block text-body font-medium text-gray-700 mb-1">Venue</label>
                  <Input
                    value={eventData.venue}
                    onChange={(e) => handleInputChange("venue", e.target.value)}
                    placeholder="e.g., High Court Building"
                  />
                </div>
              </div>

              {/* Billing */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-body font-medium text-gray-700 mb-1">Billable Hours</label>
                  <Input
                    type="number"
                    step="0.5"
                    value={eventData.billableHours}
                    onChange={(e) => handleInputChange("billableHours", Number.parseFloat(e.target.value) || 0)}
                    placeholder="0.0"
                  />
                </div>
                <div>
                  <label className="block text-body font-medium text-gray-700 mb-1">Estimated Value (KSh)</label>
                  <Input
                    value={eventData.estimatedValue}
                    onChange={(e) => handleInputChange("estimatedValue", e.target.value)}
                    placeholder="e.g., 50,000"
                  />
                </div>
              </div>
            </TabsContent>

            <TabsContent value="participants" className="p-4 space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-lg font-medium text-gray-900">Participants</h4>
                <Button onClick={handleAddParticipant} size="sm">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Participant
                </Button>
              </div>

              <div className="space-y-3">
                {eventData.participants.map((participant, index) => (
                  <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className="text-caption">
                        {participant.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")
                          .toUpperCase() || "UN"}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-2">
                      <Input
                        value={participant.name}
                        onChange={(e) => handleParticipantChange(index, "name", e.target.value)}
                        placeholder="Name"
                      />
                      <Input
                        value={participant.role}
                        onChange={(e) => handleParticipantChange(index, "role", e.target.value)}
                        placeholder="Role"
                      />
                      <Select
                        value={participant.type}
                        onValueChange={(value) => handleParticipantChange(index, "type", value)}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="internal">Internal</SelectItem>
                          <SelectItem value="client">Client</SelectItem>
                          <SelectItem value="external">External</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleRemoveParticipant(index)}
                      className="text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="notes" className="p-4">
              <div className="text-center text-gray-500 py-8">
                <p>Notes system integration coming soon</p>
              </div>
            </TabsContent>

            <TabsContent value="attachments" className="p-4">
              <div className="text-center text-gray-500 py-8">
                <p>Attachments system integration coming soon</p>
              </div>
            </TabsContent>

            <TabsContent value="collaboration" className="p-4">
              <div className="text-center text-gray-500 py-8">
                <p>Collaboration system integration coming soon</p>
              </div>
            </TabsContent>

            <TabsContent value="ai" className="p-4 space-y-4">
              <div className="flex items-center gap-2 mb-4">
                <Brain className="h-5 w-5 text-blue-600" />
                <h4 className="text-lg font-medium text-gray-900">AI Assistant</h4>
              </div>

              {/* AI Suggestions */}
              <div className="space-y-3">
                <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <h5 className="font-medium text-blue-900 mb-2">Smart Suggestions</h5>
                  <div className="space-y-2">
                    {eventData.aiSuggestions.map((suggestion, index) => (
                      <div key={index} className="flex items-start gap-2">
                        <Zap className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                        <p className="text-body text-blue-800">{suggestion}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* AI Analysis */}
                <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                  <h5 className="font-medium text-purple-900 mb-2">Event Analysis</h5>
                  <div className="space-y-2 text-body text-purple-800">
                    <div className="flex items-center gap-2">
                      <Target className="h-4 w-4" />
                      <span>Optimal duration: 1.5-2 hours based on event type</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <TrendingUp className="h-4 w-4" />
                      <span>Success rate for similar events: 85%</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Activity className="h-4 w-4" />
                      <span>Recommended preparation time: 2 hours</span>
                    </div>
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <Button variant="outline" className="justify-start bg-transparent">
                    <Brain className="h-4 w-4 mr-2" />
                    Generate Agenda
                  </Button>
                  <Button variant="outline" className="justify-start bg-transparent">
                    <FileText className="h-4 w-4 mr-2" />
                    Draft Preparation Notes
                  </Button>
                  <Button variant="outline" className="justify-start bg-transparent">
                    <Search className="h-4 w-4 mr-2" />
                    Find Similar Cases
                  </Button>
                  <Button variant="outline" className="justify-start bg-transparent">
                    <Calendar className="h-4 w-4 mr-2" />
                    Suggest Follow-up
                  </Button>
                </div>
              </div>
            </TabsContent>
          </div>
        </Tabs>
      </div>
    </div>
  )
}

export default function DiaryPage() {
  const router = useRouter()
  const currentYear = 2025
  const [currentWeek, setCurrentWeek] = useState(27) // Week 27 for July 2025
  const [currentMonth, setCurrentMonth] = useState("July")
  const [selectedEvent, setSelectedEvent] = useState<(typeof calendarEvents)[0] | null>(null)
  const [isEventModalOpen, setIsEventModalOpen] = useState(false)
  const [calendarView, setCalendarView] = useState<CalendarView>('week')
  const [currentDate, setCurrentDate] = useState(new Date(2025, 6, 4)) // July 4, 2025
  const [searchQuery, setSearchQuery] = useState("")
  const [filters, setFilters] = useState<any>({})
  const [selectedEvents, setSelectedEvents] = useState<string[]>([])
  const [showQuickCreator, setShowQuickCreator] = useState(false)
  const [showAnalytics, setShowAnalytics] = useState(false)
  
  // Mock current user
  const currentUser = {
    id: 'current-user',
    name: 'Current User',
    email: 'user@denning.co.ke',
    role: 'associate' as const,
    initials: 'CU',
    isOnline: true
  }

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Only handle shortcuts when not in input/textarea
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return
      }

      // View switching shortcuts
      if (!e.ctrlKey && !e.metaKey && !e.altKey) {
        switch (e.key.toLowerCase()) {
          case 'd':
            e.preventDefault()
            setCalendarView('day')
            break
          case 'w':
            e.preventDefault()
            setCalendarView('week')
            break
          case 'm':
            e.preventDefault()
            setCalendarView('month')
            break
          case 'a':
            e.preventDefault()
            setCalendarView('agenda')
            break
          case 'n':
            e.preventDefault()
            handleNewEvent()
            break
          case 't':
            e.preventDefault()
            setCurrentDate(new Date())
            break
        }
      }

      // Navigation shortcuts with Ctrl/Cmd
      if (e.ctrlKey || e.metaKey) {
        switch (e.key) {
          case 'f':
            e.preventDefault()
            // Focus search input
            const searchInput = document.querySelector('input[placeholder*="Search"]') as HTMLInputElement
            searchInput?.focus()
            break
        }
      }

      // Close modal with Escape
      if (e.key === 'Escape') {
        if (isEventModalOpen) {
          setIsEventModalOpen(false)
        }
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isEventModalOpen, calendarView])

  const handleNewEvent = (date?: string, time?: string) => {
    setSelectedEvent(null)
    // Removed update of selectedDayDate for new event context
    setIsEventModalOpen(true)
  }

  const handleSaveEvent = (eventData: any) => {
    // In a real app, this would save to backend and update calendarEvents state
    console.log("Saving event:", eventData)
    // For demonstration, we'll just log and close.
    // In a real app, you'd add/update event in calendarEvents and re-filter selectedDayEvents
  }

  // Removed handleDayBarClick function

  const filteredEvents = calendarEvents.filter(event => {
    // Apply search filter
    if (searchQuery && !event.title.toLowerCase().includes(searchQuery.toLowerCase()) && 
        !event.notes.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false
    }
    
    // Apply type filter
    if (filters.type && filters.type !== 'all' && event.type !== filters.type) {
      return false
    }
    
    // Apply priority filter
    if (filters.priority && filters.priority !== 'all' && event.priority !== filters.priority) {
      return false
    }
    
    // Apply status filter
    if (filters.status && filters.status !== 'all' && event.status !== filters.status) {
      return false
    }
    
    return true
  })

  return (
    <div className="h-screen bg-white overflow-hidden relative flex flex-col">
      {/* Enhanced Header with Calendar View Switcher */}
      <CalendarViewSwitcher
        currentView={calendarView}
        onViewChange={setCalendarView}
        currentDate={currentDate}
        onDateChange={setCurrentDate}
        eventCount={filteredEvents.length}
        onSearch={setSearchQuery}
        onFilter={setFilters}
      />

      {/* Notification System */}
      <div className="absolute top-4 right-4 z-20">
        <NotificationSystem currentUser={currentUser} />
      </div>

      {/* Quick Event Creator */}
      {showQuickCreator && (
        <div className="fixed inset-0 z-40 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" onClick={() => setShowQuickCreator(false)} />
          <QuickEventCreator
            selectedDate={currentDate.toISOString().split('T')[0]}
            selectedTime="09:00"
            onCreateEvent={handleSaveEvent}
            onClose={() => setShowQuickCreator(false)}
            recentEvents={filteredEvents.slice(0, 5)}
            className="relative z-50 max-w-2xl w-full"
          />
        </div>
      )}

      {/* Bulk Operations */}
      {selectedEvents.length > 0 && (
        <div className="sticky top-16 z-30 mx-4 md:mx-6 mb-4">
          <BulkOperations
            events={filteredEvents}
            selectedEvents={selectedEvents}
            onSelectionChange={setSelectedEvents}
            onBulkAction={(action, eventIds, params) => {
              console.log('Bulk action:', action, eventIds, params)
              // Handle bulk operations here
              setSelectedEvents([])
            }}
          />
        </div>
      )}

      {/* Main Calendar Content */}
      <div className="flex-1 overflow-auto relative z-10 p-4 md:p-6">
        {showAnalytics ? (
          <AnalyticsDashboard
            events={filteredEvents}
            className="max-w-6xl mx-auto"
          />
        ) : calendarView === 'week' ? (
          <WeeklyEngagementOverview
            events={filteredEvents}
            currentWeek={currentWeek}
            currentMonth={currentMonth}
            currentYear={currentYear}
            daysOfWeek={daysOfWeek}
            onEventClick={(event) => {
              setSelectedEvent(event as any)
              setIsEventModalOpen(true)
            }}
            onDayClick={(date) => {
              console.log("Day clicked:", date)
            }}
            className="max-w-6xl mx-auto"
          />
        ) : calendarView === 'day' ? (
          <DayView
            date={currentDate}
            events={filteredEvents}
            onEventClick={(event) => {
              setSelectedEvent(event as any)
              setIsEventModalOpen(true)
            }}
            onTimeSlotClick={(time) => {
              const dateString = currentDate.toISOString().split('T')[0]
              handleNewEvent(dateString, time)
            }}
            className="max-w-6xl mx-auto"
          />
        ) : calendarView === 'month' ? (
          <MonthView
            date={currentDate}
            events={filteredEvents}
            onEventClick={(event) => {
              setSelectedEvent(event as any)
              setIsEventModalOpen(true)
            }}
            onDateClick={(date) => {
              setCurrentDate(date)
            }}
            onMonthChange={(date) => {
              setCurrentDate(date)
            }}
            className="max-w-6xl mx-auto"
          />
        ) : calendarView === 'agenda' ? (
          <AgendaView
            startDate={currentDate}
            events={filteredEvents}
            onEventClick={(event) => {
              setSelectedEvent(event as any)
              setIsEventModalOpen(true)
            }}
            onDateChange={(date) => {
              setCurrentDate(date)
            }}
            className="max-w-6xl mx-auto"
          />
        ) : null}
      </div>

      {/* Floating Actions */}
      <div className="fixed bottom-6 right-6 flex flex-col gap-3 z-30">
        {/* Analytics toggle */}
        <Button
          variant={showAnalytics ? "default" : "outline"}
          className="h-12 w-12 rounded-full bg-white shadow-lg border-gray-200 hover:bg-gray-50"
          onClick={() => setShowAnalytics(!showAnalytics)}
          title="Toggle Analytics Dashboard"
        >
          <Activity className={`h-5 w-5 ${showAnalytics ? 'text-white' : 'text-gray-600'}`} />
        </Button>
        
        {/* Quick create button */}
        <Button
          variant="outline"
          className="h-12 w-12 rounded-full bg-white shadow-lg border-gray-200 hover:bg-gray-50"
          onClick={() => setShowQuickCreator(true)}
          title="Quick Create Event"
        >
          <Zap className="h-5 w-5 text-gray-600" />
        </Button>
        {/* Help button */}
        <Button
          variant="outline"
          className="h-12 w-12 rounded-full bg-white shadow-lg border-gray-200 hover:bg-gray-50"
          title="Keyboard shortcuts: D(day) W(week) M(month) A(agenda) N(new) T(today) Ctrl+F(search)"
        >
          <span className="text-lg font-bold text-gray-600">?</span>
        </Button>
        
        {/* Add event button */}
        <Button
          className="h-14 w-14 rounded-full bg-gray-900 hover:bg-gray-800 shadow-lg"
          onClick={() => handleNewEvent("2025-07-04", "09:00")}
          title="Add new event (N)"
        >
          <Plus className="h-6 w-6" />
        </Button>
      </div>

      {/* Event Modal */}
      <EventModal
        event={selectedEvent}
        isOpen={isEventModalOpen}
        onClose={() => setIsEventModalOpen(false)}
        onSave={handleSaveEvent}
        selectedDate={"2025-07-04"} // Default to July 4th for new events
        selectedTime={"09:00"} // Default time for new events
      />
    </div>
  )
}
