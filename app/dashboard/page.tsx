"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import type { LegalCase, Document, Task, Urgency, Priority, InputChangeHandler, TextareaChangeHandler } from '@/types/legal'
import { URGENCY_ORDER, URGENCY_COLORS } from '@/types/legal'

import {
  Bell,
  User,
  Paperclip,
  FileText,
  CheckSquare,
  Clock,
  Unlock,
  Lock,
  Eye,
  Calendar,
  Users,
  Gavel,
  Search,
  Brain,
  Plus,
  AlertCircle,
  Upload,
  X,
  ArrowRight,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea" // Import Textarea
import { Checkbox } from "@/components/ui/checkbox" // Import Checkbox

// Enhanced legal case data with AI-driven suggestions
const legalCases = [
  {
    id: "CIV-2024-001",
    title: "Mwangi v. Kamau",
    type: "civil",
    color: "bg-blue-500",
    urgency: "critical",
    aiSuggestion: "Evidence submission deadline in 2 days",
    stage: "Discovery Phase",
    nextAction: "Submit witness statements",
    daysUntilDeadline: 2,
    procedureType: "Court Filing",
    lastActivity: "2024-07-10",
    assignedLawyer: "J. Mwangi",
    clientMeeting: true,
    isOverdue: true,
    court: "High Court",
    courtFileNumber: "HCCC No. 245/2024",
  },
  {
    id: "COM-2024-005",
    title: "ABC Ltd v. XYZ Corp",
    type: "commercial",
    color: "bg-green-500",
    urgency: "urgent",
    aiSuggestion: "Contract review pending client approval",
    stage: "Negotiation",
    nextAction: "Schedule client meeting",
    daysUntilDeadline: 5,
    procedureType: "Contract Review",
    lastActivity: "2024-07-11",
    assignedLawyer: "A. Kimani",
    clientMeeting: false,
    isOverdue: false,
    court: "Commercial Court",
    courtFileNumber: "CC No. 156/2024",
  },
  {
    id: "FAM-2024-006",
    title: "Divorce Petition",
    type: "family",
    color: "bg-purple-500",
    urgency: "attention",
    aiSuggestion: "Mediation scheduled - prepare documents",
    stage: "Mediation",
    nextAction: "Prepare settlement docs",
    daysUntilDeadline: 8,
    procedureType: "Family Court",
    lastActivity: "2024-07-09",
    assignedLawyer: "M. Wanjiku",
    clientMeeting: true,
    isOverdue: false,
    court: "Family Court",
    courtFileNumber: "FC No. 89/2024",
  },
  {
    id: "CRM-2024-007",
    title: "R v. Mutua",
    type: "criminal",
    color: "bg-red-500",
    urgency: "planned",
    aiSuggestion: "Case research in progress",
    stage: "Investigation",
    nextAction: "Review police reports",
    daysUntilDeadline: 15,
    procedureType: "Criminal Defense",
    lastActivity: "2024-07-08",
    assignedLawyer: "P. Mutua",
    clientMeeting: false,
    isOverdue: false,
    court: "Magistrate Court",
    courtFileNumber: "CR No. 78/2024",
  },
  {
    id: "CON-2024-008",
    title: "Constitutional Petition",
    type: "constitutional",
    color: "bg-yellow-500",
    urgency: "urgent",
    aiSuggestion: "Response filing deadline approaching",
    stage: "Response Phase",
    nextAction: "File constitutional response",
    daysUntilDeadline: 3,
    procedureType: "Constitutional Law",
    lastActivity: "2024-07-11",
    assignedLawyer: "L. Njoroge",
    clientMeeting: false,
    isOverdue: false,
    court: "Constitutional Court",
    courtFileNumber: "Petition No. 12/2024",
  },
  {
    id: "SUC-2024-003",
    title: "Estate of John Kimani",
    type: "succession",
    color: "bg-blue-500",
    urgency: "planned",
    aiSuggestion: "Routine update required",
    stage: "Administration",
    nextAction: "Update succession records",
    daysUntilDeadline: 20,
    procedureType: "Succession",
    lastActivity: "2024-07-05",
    assignedLawyer: "R. Kamau",
    clientMeeting: false,
    isOverdue: false,
    court: "High Court",
    courtFileNumber: "Succession No. 34/2024",
  },
  {
    id: "LAB-2024-009",
    title: "Employment Dispute",
    type: "labour",
    color: "bg-orange-500",
    urgency: "attention",
    aiSuggestion: "Tribunal hearing scheduled",
    stage: "Tribunal Proceedings",
    nextAction: "Prepare witness statements",
    daysUntilDeadline: 12,
    procedureType: "Labour Relations",
    lastActivity: "2024-07-06",
    assignedLawyer: "S. Ochieng",
    clientMeeting: true,
    isOverdue: false,
    court: "Employment & Labour Relations Court",
    courtFileNumber: "ELC No. 67/2024",
  },
  {
    id: "TAX-2024-010",
    title: "Tax Appeal Case",
    type: "tax",
    color: "bg-indigo-500",
    urgency: "urgent",
    aiSuggestion: "KRA response due soon",
    stage: "Appeal Process",
    nextAction: "File additional evidence",
    daysUntilDeadline: 7,
    procedureType: "Tax Law",
    lastActivity: "2024-07-07",
    assignedLawyer: "D. Waweru",
    clientMeeting: false,
    isOverdue: false,
    court: "Tax Appeals Tribunal",
    courtFileNumber: "TAT No. 23/2024",
  },
]

// Enhanced documents data with collaboration and AI indicators
const recentDocuments = [
  {
    id: "DOC-001",
    name: "Land Title Deed",
    preview: "Property registration for Plot LR 209/10/123",
    type: "deed",
    lastAccessed: "2024-07-12 09:30",
    fileConnections: ["CIV-2024-001", "Evidence Bundle"],
    collaborators: [
      { name: "J. Mwangi", action: "edited", time: "2 hours ago", avatar: "JM" },
      { name: "Client", action: "viewed", time: "1 day ago", avatar: "CL" },
    ],
    aiGenerated: false,
    fileSize: "2.4 MB",
    status: "active",
    urgency: "high",
  },
  {
    id: "DOC-002",
    name: "Commercial Contract",
    preview: "Supply agreement between ABC Ltd and XYZ Corp",
    type: "contract",
    lastAccessed: "2024-07-12 08:15",
    fileConnections: ["COM-2024-005", "Amendment Draft"],
    collaborators: [
      { name: "A. Kimani", action: "edited", time: "30 min ago", avatar: "AK" },
      { name: "Legal Team", action: "reviewed", time: "3 hours ago", avatar: "LT" },
      { name: "ABC Ltd CEO", action: "commented", time: "1 day ago", avatar: "AC" },
    ],
    aiGenerated: true,
    fileSize: "1.8 MB",
    status: "under_review",
    urgency: "medium",
  },
  {
    id: "DOC-003",
    name: "Divorce Decree",
    preview: "Final judgment dissolving marriage",
    type: "decree",
    lastAccessed: "2024-07-11 16:45",
    fileConnections: ["FAM-2024-006", "Financial Records"],
    collaborators: [
      { name: "M. Wanjiku", action: "finalized", time: "1 day ago", avatar: "MW" },
      { name: "Court Registry", action: "stamped", time: "2 days ago", avatar: "CR" },
    ],
    aiGenerated: false,
    fileSize: "956 KB",
    status: "finalized",
    urgency: "low",
  },
  {
    id: "DOC-004",
    name: "Fraud Investigation Report",
    preview: "Police report on financial misconduct case",
    type: "report",
    lastAccessed: "2024-07-11 14:20",
    fileConnections: ["CRM-2024-007", "Case Law Database"],
    collaborators: [
      { name: "P. Mutua", action: "analyzed", time: "1 day ago", avatar: "PM" },
      { name: "Research Assistant", action: "compiled", time: "2 days ago", avatar: "RA" },
    ],
    aiGenerated: true,
    fileSize: "3.2 MB",
    status: "analysis",
    urgency: "medium",
  },
  {
    id: "DOC-005",
    name: "Constitutional Brief",
    preview: "Legal arguments for constitutional petition",
    type: "brief",
    lastAccessed: "2024-07-11 11:30",
    fileConnections: ["CON-2024-008", "Legal Precedents"],
    collaborators: [
      { name: "L. Njoroge", action: "drafted", time: "6 hours ago", avatar: "LN" },
      { name: "Senior Partner", action: "reviewed", time: "1 day ago", avatar: "SP" },
    ],
    aiGenerated: true,
    fileSize: "4.1 MB",
    status: "draft",
    urgency: "high",
  },
  {
    id: "DOC-006",
    name: "Will Testament",
    preview: "Last will and testament of John Kimani",
    type: "will",
    lastAccessed: "2024-07-10 15:00",
    fileConnections: ["SUC-2024-003", "Estate Documents"],
    collaborators: [
      { name: "R. Kamau", action: "updated", time: "2 days ago", avatar: "RK" },
      { name: "Notary Public", action: "witnessed", time: "1 week ago", avatar: "NP" },
    ],
    aiGenerated: false,
    fileSize: "1.2 MB",
    status: "executed",
    urgency: "low",
  },
  {
    id: "DOC-007",
    name: "Employment Contract",
    preview: "Standard employment agreement template",
    type: "contract",
    lastAccessed: "2024-07-10 12:00",
    fileConnections: ["HR-2024-001", "Legal Templates"],
    collaborators: [{ name: "HR Manager", action: "reviewed", time: "3 days ago", avatar: "HR" }],
    aiGenerated: true,
    fileSize: "1.1 MB",
    status: "template",
    urgency: "low",
  },
  {
    id: "DOC-008",
    name: "Court Filing Motion",
    preview: "Motion to dismiss filed in commercial case",
    type: "motion",
    lastAccessed: "2024-07-09 16:30",
    fileConnections: ["COM-2024-005", "Court Documents"],
    collaborators: [
      { name: "A. Kimani", action: "filed", time: "4 days ago", avatar: "AK" },
      { name: "Court Clerk", action: "received", time: "4 days ago", avatar: "CC" },
    ],
    aiGenerated: false,
    fileSize: "800 KB",
    status: "filed",
    urgency: "medium",
  },
]

// Enhanced task data with assignment and ownership features
const tasks = [
  {
    id: "TASK-001",
    title: "Submit evidence documentation",
    description:
      "Compile and submit all evidence documentation for land dispute case including witness statements and property records",
    fileCode: "CIV-2024-001",
    fileName: "Mwangi v. Kamau",
    deadline: "2024-07-10",
    timeRemaining: "2 days overdue",
    assignedTo: "J. Mwangi",
    assignedToFull: "John Mwangi",
    assignedBy: "L. Njoroge",
    assignedByFull: "Lucy Njoroge",
    taskType: "Filing",
    category: "Court Filing",
    urgency: "critical",
    priority: "high",
    status: "overdue",
    progress: 85,
    estimatedHours: 4,
    actualHours: 3.5,
    isOverdue: true,
    context: "Land dispute case requires immediate evidence submission",
    tags: ["evidence", "court", "urgent"],
    createdDate: "2024-07-01",
    lastUpdated: "2024-07-11",
    court: "High Court",
    clientName: "Peter Mwangi",
    assignmentDate: "2024-07-01",
    notifications: {
      assigned: true,
      statusChanged: false,
      reminder: true,
    },
    comments: [
      {
        id: "C001",
        author: "J. Mwangi",
        content: "Working on witness statements compilation",
        timestamp: "2024-07-11 14:30",
        type: "progress",
      },
    ],
  },
  {
    id: "TASK-002",
    title: "Review contract amendments",
    description:
      "Comprehensive review of commercial contract amendments focusing on liability clauses and payment terms",
    fileCode: "COM-2024-005",
    fileName: "ABC Ltd v. XYZ Corp",
    deadline: "2024-07-13",
    timeRemaining: "1 day left",
    assignedTo: "A. Kimani",
    assignedToFull: "Alice Kimani",
    assignedBy: "D. Waweru",
    assignedByFull: "David Waweru",
    taskType: "Review",
    category: "Contract Review",
    urgency: "urgent",
    priority: "high",
    status: "in_progress",
    progress: 60,
    estimatedHours: 6,
    actualHours: 4,
    isOverdue: false,
    context: "Commercial dispute contract modifications pending",
    tags: ["contract", "review", "commercial"],
    createdDate: "2024-07-05",
    lastUpdated: "2024-07-12",
    court: "Commercial Court",
    clientName: "ABC Limited",
    assignmentDate: "2024-07-05",
    notifications: {
      assigned: true,
      statusChanged: true,
      reminder: false,
    },
    comments: [
      {
        id: "C002",
        author: "A. Kimani",
        content: "Liability clauses reviewed, working on payment terms",
        timestamp: "2024-07-12 10:15",
        type: "progress",
      },
    ],
  },
  {
    id: "TASK-003",
    title: "Prepare settlement documents",
    description: "Draft comprehensive settlement agreement including asset division and custody arrangements",
    fileCode: "FAM-2024-006",
    fileName: "Divorce Petition",
    deadline: "2024-07-15",
    timeRemaining: "3 days left",
    assignedTo: "M. Wanjiku",
    assignedToFull: "Mary Wanjiku",
    assignedBy: "L. Njoroge",
    assignedByFull: "Lucy Njoroge",
    taskType: "Drafting",
    category: "Document Preparation",
    urgency: "attention",
    priority: "medium",
    status: "in_progress",
    progress: 40,
    estimatedHours: 8,
    actualHours: 3,
    isOverdue: false,
    context: "Divorce case settlement documentation required",
    tags: ["settlement", "family", "drafting"],
    createdDate: "2024-07-08",
    lastUpdated: "2024-07-12",
    court: "Family Court",
    clientName: "Sarah Njeri",
    assignmentDate: "2024-07-08",
    notifications: {
      assigned: true,
      statusChanged: false,
      reminder: false,
    },
    comments: [],
  },
  {
    id: "TASK-004",
    title: "Schedule client consultation",
    description: "Arrange and prepare for initial client consultation regarding fraud case defense strategy",
    fileCode: "CRM-2024-007",
    fileName: "R v. Mutua",
    deadline: "2024-07-20",
    timeRemaining: "8 days left",
    assignedTo: "P. Mutua",
    assignedToFull: "Paul Mutua",
    assignedBy: "J. Mwangi",
    assignedByFull: "John Mwangi",
    taskType: "Meeting",
    category: "Client Relations",
    urgency: "planned",
    priority: "low",
    status: "pending",
    progress: 0,
    estimatedHours: 2,
    actualHours: 0,
    isOverdue: false,
    context: "Fraud case client meeting preparation",
    tags: ["consultation", "criminal", "meeting"],
    createdDate: "2024-07-10",
    lastUpdated: "2024-07-10",
    court: "Magistrate Court",
    clientName: "James Mutua",
    assignmentDate: "2024-07-10",
    notifications: {
      assigned: true,
      statusChanged: false,
      reminder: false,
    },
    comments: [],
  },
  {
    id: "TASK-005",
    title: "File constitutional response",
    description: "Prepare and file comprehensive response to constitutional petition with supporting legal arguments",
    fileCode: "CON-2024-008",
    fileName: "Constitutional Petition",
    deadline: "2024-07-14",
    timeRemaining: "2 days left",
    assignedTo: "L. Njoroge",
    assignedToFull: "Lucy Njoroge",
    assignedBy: "D. Waweru",
    assignedByFull: "David Waweru",
    taskType: "Filing",
    category: "Constitutional Law",
    urgency: "urgent",
    priority: "critical",
    status: "in_progress",
    progress: 75,
    estimatedHours: 12,
    actualHours: 9,
    isOverdue: false,
    context: "Constitutional petition response deadline approaching",
    tags: ["constitutional", "filing", "urgent"],
    createdDate: "2024-07-02",
    lastUpdated: "2024-07-12",
    court: "Constitutional Court",
    clientName: "Civil Rights Organization",
    assignmentDate: "2024-07-02",
    notifications: {
      assigned: true,
      statusChanged: true,
      reminder: true,
    },
    comments: [
      {
        id: "C003",
        author: "L. Njoroge",
        content: "Legal arguments drafted, reviewing precedents",
        timestamp: "2024-07-12 16:45",
        type: "progress",
      },
    ],
  },
]

// Team members with enhanced role-based permissions
const teamMembers = [
  {
    id: "lnjoroge",
    name: "L. Njoroge",
    fullName: "Lucy Njoroge",
    role: "Senior Partner",
    avatar: "LN",
    permissions: {
      canAssignTasks: true,
      canViewAllTasks: true,
      canUpdateTaskStatus: true,
      canDeleteTasks: true,
    },
    currentUser: true, // Simulating current logged-in user
  },
  {
    id: "mwanjiku",
    name: "M. Wanjiku",
    fullName: "Mary Wanjiku",
    role: "Associate",
    avatar: "MW",
    permissions: {
      canAssignTasks: true,
      canViewAllTasks: false,
      canUpdateTaskStatus: true,
      canDeleteTasks: false,
    },
  },
  {
    id: "jmwangi",
    name: "J. Mwangi",
    fullName: "John Mwangi",
    role: "Partner",
    avatar: "JM",
    permissions: {
      canAssignTasks: true,
      canViewAllTasks: true,
      canUpdateTaskStatus: true,
      canDeleteTasks: true,
    },
  },
  {
    id: "akimani",
    name: "A. Kimani",
    fullName: "Alice Kimani",
    role: "Associate",
    avatar: "AK",
    permissions: {
      canAssignTasks: true,
      canViewAllTasks: false,
      canUpdateTaskStatus: true,
      canDeleteTasks: false,
    },
  },
  {
    id: "pmutua",
    name: "P. Mutua",
    fullName: "Paul Mutua",
    role: "Senior Associate",
    avatar: "PM",
    permissions: {
      canAssignTasks: true,
      canViewAllTasks: false,
      canUpdateTaskStatus: true,
      canDeleteTasks: false,
    },
  },
  {
    id: "dwaweru",
    name: "D. Waweru",
    fullName: "David Waweru",
    role: "Partner",
    avatar: "DW",
    permissions: {
      canAssignTasks: true,
      canViewAllTasks: true,
      canUpdateTaskStatus: true,
      canDeleteTasks: true,
    },
  },
]

// Get current user
const currentUser = teamMembers.find((member) => member.currentUser) || teamMembers[0]

// Filter tasks assigned to current user
const assignedToMeTasks = tasks.filter((task) => task.assignedTo === currentUser.name)

// Legal Calendar Events Data
const calendarEvents = [
  {
    id: "CAL-001",
    type: "court",
    title: "Land Dispute Hearing",
    fileCode: "CIV-2024-001",
    date: "2024-07-12",
    time: "09:00",
    location: "High Court Room 3",
    priority: "critical",
    aiReminder: "24h, 2h before",
    notes: "Bring original title deed and witness statements. Judge prefers concise arguments.",
    attendees: ["J. Mwangi", "Client", "Opposing Counsel"],
    linkedFiles: ["DOC-001", "Evidence Bundle"],
    status: "confirmed",
  },
  {
    id: "CAL-002",
    type: "meeting",
    title: "Client Consultation",
    fileCode: "COM-2024-005",
    date: "2024-07-13",
    time: "14:30",
    location: "Conference Room A",
    priority: "urgent",
    aiReminder: "1h before",
    notes: "Review contract amendments and discuss settlement options. Client concerned about liability clauses.",
    attendees: ["A. Kimani", "ABC Ltd CEO", "Legal Team"],
    linkedFiles: ["DOC-002", "Amendment Draft"],
    status: "confirmed",
  },
  {
    id: "CAL-003",
    type: "deadline",
    title: "Constitutional Brief Filing",
    fileCode: "CON-2024-008",
    date: "2024-07-14",
    time: "17:00",
    location: "Court Registry",
    priority: "urgent",
    aiReminder: "48h, 24h, 4h before",
    notes: "Final deadline for constitutional petition response. No extensions possible.",
    attendees: ["L. Njoroge"],
    linkedFiles: ["DOC-005", "Legal Precedents"],
    status: "pending",
  },
  {
    id: "CAL-004",
    type: "research",
    title: "Fraud Case Research",
    fileCode: "CRM-2024-007",
    date: "2024-07-15",
    time: "10:00",
    location: "Law Library",
    priority: "attention",
    aiReminder: "2h before",
    notes: "Research similar fraud cases and sentencing guidelines. Focus on financial misconduct precedents.",
    attendees: ["P. Mutua", "Research Assistant"],
    linkedFiles: ["DOC-004", "Case Law Database"],
    status: "scheduled",
  },
  {
    id: "CAL-005",
    type: "court",
    title: "Divorce Mediation",
    fileCode: "FAM-2024-006",
    date: "2024-07-16",
    time: "11:00",
    location: "Family Court Mediation Center",
    priority: "attention",
    aiReminder: "24h, 1h before",
    notes: "Mediation session for asset division. Prepare financial statements and custody proposal.",
    attendees: ["M. Wanjiku", "Client", "Mediator", "Spouse"],
    linkedFiles: ["DOC-003", "Financial Records"],
    status: "confirmed",
  },
]

// Sort tasks by urgency (overdue first, then by urgency level) and take top 3
const sortedTasks = [...assignedToMeTasks]
  .sort((a, b) => {
    if (a.isOverdue && !b.isOverdue) return -1
    if (!a.isOverdue && b.isOverdue) return 1

    return URGENCY_ORDER[a.urgency as Urgency] - URGENCY_ORDER[b.urgency as Urgency]
  })
  .slice(0, 3) // Limit to top 3 tasks

// Get upcoming events (next 5 days)
const upcomingEvents = calendarEvents
  .filter((event) => new Date(event.date) >= new Date())
  .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
  .slice(0, 4)

// Urgency color mapping (for dashboard tasks card)
const dashboardUrgencyColors = {
  critical: "border-l-red-500",
  urgent: "border-l-orange-500",
  attention: "border-l-yellow-500",
  planned: "border-l-blue-500",
}

// Task type badge colors (for dashboard tasks card)
const dashboardTaskTypeBadges = {
  Filing: "bg-red-100 text-red-700",
  Review: "bg-orange-100 text-orange-700",
  Drafting: "bg-yellow-100 text-yellow-700",
  Meeting: "bg-blue-100 text-blue-700",
  Admin: "bg-gray-100 text-gray-700",
}

// Calendar event type icons and colors
const eventTypeConfig = {
  court: {
    icon: Gavel,
    color: "text-red-600",
    bg: "bg-red-100",
  },
  meeting: {
    icon: Users,
    color: "text-blue-600",
    bg: "bg-blue-100",
  },
  deadline: {
    icon: AlertCircle,
    color: "text-orange-600",
    bg: "bg-orange-100",
  },
  research: {
    icon: Search,
    color: "text-purple-600",
    bg: "bg-purple-100",
  },
}

// Priority colors for calendar events
const calendarPriorityColors = {
  critical: "border-l-red-500 bg-red-50/50",
  urgent: "border-l-orange-500 bg-orange-50/50",
  attention: "border-l-yellow-500 bg-yellow-50/50",
  planned: "border-l-blue-500 bg-blue-50/50",
}

// Unique values for select options in the New File Modal
const fileTypes = [
  "Civil",
  "Commercial",
  "Family",
  "Criminal",
  "Constitutional",
  "Succession",
  "Labour",
  "Tax",
  "Conveyancing",
  "Intellectual Property",
  "Environmental",
  "Arbitration",
  "Mediation",
  "Pro Bono",
]
const urgencyLevels = ["critical", "urgent", "attention", "planned"]
const assignedLawyers = [...new Set(legalCases.map((case_) => case_.assignedLawyer))]
const courts = [...new Set(legalCases.map((case_) => case_.court))]
const jurisdictions = ["Kenya", "Uganda", "Tanzania", "Rwanda", "Other"] // Example jurisdictions

// Priority levels for tasks
const taskPriorityLevels = [
  { value: "critical", label: "Critical", color: "text-red-600" },
  { value: "urgent", label: "Urgent", color: "text-orange-600" },
  { value: "attention", label: "Attention", color: "text-yellow-600" },
  { value: "planned", label: "Planned", color: "text-blue-600" },
]

// Task status options
const taskStatusOptions = [
  { value: "pending", label: "Pending", color: "bg-gray-100 text-gray-700" },
  { value: "in_progress", label: "In Progress", color: "bg-blue-100 text-blue-700" },
  { value: "pending_review", label: "Pending Review", color: "bg-yellow-100 text-yellow-700" },
  { value: "completed", label: "Completed", color: "bg-green-100 text-green-700" },
  { value: "overdue", label: "Overdue", color: "bg-red-100 text-red-700" },
]

interface NewFileModalProps {
  onClose: () => void
}

const NewFileModal: React.FC<NewFileModalProps> = ({ onClose }) => {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState<"upload" | "create">("create")
  const [isCreating, setIsCreating] = useState(false)
  const [newFile, setNewFile] = useState({
    title: "", // File Name / Title
    type: "",
    urgency: "",
    assignedLawyer: "",
    client: "", // Client Name
    clientEmail: "",
    clientPhone: "",
    clientAddress: "",
    clientElectronicSignature: false,
    clientEssentialDocumentsFile: null as File | null,
    legalCostPayable: "",
    depositRequestNote: "",
    supportingDocumentsFile: null as File | null,
    jurisdiction: "",
    court: "",
    courtFileNumber: "",
    firmFileNumberOpposing: "",
    firmFileNumberProposing: "",
    dateOpened: new Date().toISOString().split("T")[0],
    estimatedValue: "",
    isCaseFiled: false,
    clientSignatureFile: null as File | null,
  })
  const [selectedFile, setSelectedFile] = useState<File | null>(null)

  const handleInputChange: InputChangeHandler = (e) => {
    const { name, value } = e.target
    setNewFile((prev) => ({ ...prev, [name]: value }))
  }

  const handleTextareaChange: TextareaChangeHandler = (e) => {
    const { name, value } = e.target
    setNewFile((prev) => ({ ...prev, [name]: value }))
  }

  const handleSelectChange = (name: string, value: string) => {
    setNewFile((prev) => ({ ...prev, [name]: value }))
  }

  const handleCheckboxChange = (name: string, checked: boolean) => {
    setNewFile((prev) => ({ ...prev, [name]: checked }))
  }

  const handleFileUploadChange = (name: string, file: File | null) => {
    setNewFile((prev) => ({ ...prev, [name]: file }))
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0])
    }
  }

  const generateFileId = () => {
    const typePrefix = newFile.type.toUpperCase().substring(0, 3)
    const year = new Date().getFullYear()
    const randomNum = Math.floor(Math.random() * 900) + 100
    return `${typePrefix}-${year}-${randomNum.toString().padStart(3, "0")}`
  }

  const handleCreateFile = async () => {
    if (!isCreateFormValid()) return

    setIsCreating(true)

    try {
      // Simulate API call delay
      await new Promise((resolve) => setTimeout(resolve, 1000))

      // Generate new file ID
      const newFileId = generateFileId()

      // In a real application, you would send newFile data to your backend here
      console.log("New File Data:", { ...newFile, id: newFileId })

      // Close modal
      onClose()

      // Navigate to the new file page
      router.push(`/file/${newFileId}`)
    } catch (error) {
      console.error("Error creating file:", error)
      alert("Error creating file. Please try again.")
    } finally {
      setIsCreating(false)
    }
  }

  const handleUploadDocument = () => {
    // In a real application, you would handle the file upload here
    if (selectedFile) {
      console.log("Uploading file:", selectedFile.name)
      alert(`Document "${selectedFile.name}" uploaded! (Simulated)`)
      onClose()
    } else {
      alert("Please select a file to upload.")
    }
  }

  const isCreateFormValid = () => {
    const isNonEmptyString = (str: string) => typeof str === "string" && str.trim() !== ""
    const isValidEmail = (email: string) => isNonEmptyString(email) && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    const isValidPhone = (phone: string) => isNonEmptyString(phone) && /^\+?[0-9\s\-()]\{7,20\}$/.test(phone)
    const isFileSelected = (file: File | null) => file !== null
    const isPositiveNumberString = (str: string) => {
      const num = Number(str)
      return isNonEmptyString(str) && !isNaN(num) && num >= 0
    }

    // Check all mandatory fields
    if (
      !isNonEmptyString(newFile.title) ||
      !isNonEmptyString(newFile.type) ||
      !isNonEmptyString(newFile.urgency) ||
      !isNonEmptyString(newFile.assignedLawyer) ||
      !isNonEmptyString(newFile.client) ||
      !isValidEmail(newFile.clientEmail) ||
      !isValidPhone(newFile.clientPhone) ||
      !isNonEmptyString(newFile.clientAddress) ||
      !isFileSelected(newFile.clientEssentialDocumentsFile) ||
      !isPositiveNumberString(newFile.legalCostPayable) ||
      !isNonEmptyString(newFile.jurisdiction) ||
      !isNonEmptyString(newFile.firmFileNumberOpposing) ||
      !isNonEmptyString(newFile.firmFileNumberProposing) ||
      !isFileSelected(newFile.supportingDocumentsFile) ||
      !isNonEmptyString(newFile.dateOpened) ||
      !isPositiveNumberString(newFile.estimatedValue)
    ) {
      return false
    }

    // Conditional validation for court details
    if (newFile.isCaseFiled) {
      if (!isNonEmptyString(newFile.court) || !isNonEmptyString(newFile.courtFileNumber)) {
        return false
      }
    }

    // Conditional validation for client signature
    if (newFile.clientElectronicSignature) {
      if (!isFileSelected(newFile.clientSignatureFile)) {
        return false
      }
    }

    return true
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-2 sm:p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" onClick={onClose} />

      {/* Modal */}
      <div className="relative bg-white rounded-lg shadow-2xl w-full max-w-xs sm:max-w-md md:max-w-lg lg:max-w-2xl mx-auto border border-gray-200 max-h-[95vh] sm:max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-3 sm:p-4 border-b border-gray-200 sticky top-0 bg-white z-10">
          <h3 className="text-h3 text-gray-900">Create New File</h3>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="h-7 w-7 sm:h-8 sm:w-8 p-0 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
          >
            <X className="h-3 w-3 sm:h-4 sm:w-4 text-gray-600" />
          </Button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-gray-200">
          <button
            className={`flex-1 py-2 sm:py-3 text-center text-button ${
              activeTab === "create" ? "text-blue-600 border-b-2 border-blue-600" : "text-gray-600 hover:text-gray-800"
            }`}
            onClick={() => setActiveTab("create")}
          >
            Create New File
          </button>
          <button
            className={`flex-1 py-2 sm:py-3 text-center text-button ${
              activeTab === "upload" ? "text-blue-600 border-b-2 border-blue-600" : "text-gray-600 hover:text-gray-800"
            }`}
            onClick={() => setActiveTab("upload")}
          >
            Upload Document
          </button>
        </div>

        {/* Content */}
        <div className="p-3 sm:p-4 space-y-3 sm:space-y-4">
          {activeTab === "create" && (
            <>
              {/* File Name / Title */}
              <div>
                <label className="block text-label text-gray-700 mb-1">File Name / Title</label>
                <Input
                  name="title"
                  placeholder="Enter file name or title"
                  value={newFile.title}
                  onChange={handleInputChange}
                  className="w-full text-input border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                />
              </div>

              {/* File Type & Urgency */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <div>
                  <label className="block text-label text-gray-700 mb-1">File Type</label>
                  <Select value={newFile.type} onValueChange={(value) => handleSelectChange("type", value)}>
                    <SelectTrigger className="w-full text-input border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500">
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent className="z-[101]">
                      {fileTypes.map((type) => (
                        <SelectItem key={type} value={type}>
                          <span className="capitalize">{type}</span>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="block text-label text-gray-700 mb-1">Urgency</label>
                  <Select value={newFile.urgency} onValueChange={(value) => handleSelectChange("urgency", value)}>
                    <SelectTrigger className="w-full text-input border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500">
                      <SelectValue placeholder="Select urgency" />
                    </SelectTrigger>
                    <SelectContent className="z-[101]">
                      {urgencyLevels.map((urgency) => (
                        <SelectItem key={urgency} value={urgency}>
                          <span className="capitalize">{urgency}</span>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Assigned Lawyer & Jurisdiction */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <div>
                  <label className="block text-label text-gray-700 mb-1">Assigned Lawyer</label>
                  <Select
                    value={newFile.assignedLawyer}
                    onValueChange={(value) => handleSelectChange("assignedLawyer", value)}
                  >
                    <SelectTrigger className="w-full text-input border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500">
                      <SelectValue placeholder="Select lawyer" />
                    </SelectTrigger>
                    <SelectContent className="z-[101]">
                      {assignedLawyers.map((lawyer) => (
                        <SelectItem key={lawyer} value={lawyer}>
                          {lawyer}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="block text-label text-gray-700 mb-1">Jurisdiction</label>
                  <Select
                    value={newFile.jurisdiction}
                    onValueChange={(value) => handleSelectChange("jurisdiction", value)}
                  >
                    <SelectTrigger className="w-full text-input border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500">
                      <SelectValue placeholder="Select jurisdiction" />
                    </SelectTrigger>
                    <SelectContent className="z-[101]">
                      {jurisdictions.map((jurisdiction) => (
                        <SelectItem key={jurisdiction} value={jurisdiction}>
                          {jurisdiction}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Firm File Numbers */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <div>
                  <label className="block text-label text-gray-700 mb-1">
                    Firm File Number (Opposing)
                  </label>
                  <Input
                    name="firmFileNumberOpposing"
                    placeholder="Enter opposing party's file number"
                    value={newFile.firmFileNumberOpposing}
                    onChange={handleInputChange}
                    className="w-full text-input border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-label text-gray-700 mb-1">
                    Firm File Number (Proposing)
                  </label>
                  <Input
                    name="firmFileNumberProposing"
                    placeholder="Enter proposing party's file number"
                    value={newFile.firmFileNumberProposing}
                    onChange={handleInputChange}
                    className="w-full text-input border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  />
                </div>
              </div>

              {/* Client Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <div>
                  <label className="block text-label text-gray-700 mb-1">Client Name</label>
                  <Input
                    name="client"
                    placeholder="Enter client name"
                    value={newFile.client}
                    onChange={handleInputChange}
                    className="w-full text-input border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-label text-gray-700 mb-1">Client Email</label>
                  <Input
                    name="clientEmail"
                    type="email"
                    placeholder="Enter client email"
                    value={newFile.clientEmail}
                    onChange={handleInputChange}
                    className="w-full text-input border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <div>
                  <label className="block text-label text-gray-700 mb-1">Client Phone</label>
                  <Input
                    name="clientPhone"
                    type="tel"
                    placeholder="Enter client phone number"
                    value={newFile.clientPhone}
                    onChange={handleInputChange}
                    className="w-full text-input border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-label text-gray-700 mb-1">Client Address</label>
                  <Input
                    name="clientAddress"
                    placeholder="Enter client address"
                    value={newFile.clientAddress}
                    onChange={handleInputChange}
                    className="w-full text-input border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  />
                </div>
              </div>

              {/* Client Essential Documents */}
              <div>
                <label className="block text-label text-gray-700 mb-1">
                  Client Essential Documents
                </label>
                <Input
                  type="file"
                  name="clientEssentialDocumentsFile"
                  onChange={(e) => handleFileUploadChange("clientEssentialDocumentsFile", e.target.files?.[0] || null)}
                  className="w-full text-input border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                />
                {newFile.clientEssentialDocumentsFile && (
                  <p className="text-caption text-gray-500 mt-1">Selected: {newFile.clientEssentialDocumentsFile.name}</p>
                )}
              </div>

              {/* Legal Cost Payable & Deposit Request Note */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <div>
                  <label className="block text-label text-gray-700 mb-1">
                    Legal Cost Payable (KSh)
                  </label>
                  <Input
                    name="legalCostPayable"
                    placeholder="e.g., 500,000"
                    value={newFile.legalCostPayable}
                    onChange={handleInputChange}
                    className="w-full text-input border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-label text-gray-700 mb-1">
                    Deposit Request Note
                  </label>
                  <Textarea
                    name="depositRequestNote"
                    placeholder="Any notes regarding deposit requests"
                    value={newFile.depositRequestNote}
                    onChange={handleTextareaChange}
                    className="w-full text-input border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 min-h-[60px] sm:min-h-[80px]"
                  />
                </div>
              </div>

              {/* Supporting Documents */}
              <div>
                <label className="block text-label text-gray-700 mb-1">Supporting Documents</label>
                <Input
                  type="file"
                  name="supportingDocumentsFile"
                  onChange={(e) => handleFileUploadChange("supportingDocumentsFile", e.target.files?.[0] || null)}
                  className="w-full text-input border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                />
                {newFile.supportingDocumentsFile && (
                  <p className="text-caption text-gray-500 mt-1">Selected: {newFile.supportingDocumentsFile.name}</p>
                )}
              </div>

              {/* Is Case Filed? Checkbox */}
              <div className="flex items-center">
                <Checkbox
                  id="isCaseFiled"
                  name="isCaseFiled"
                  checked={newFile.isCaseFiled}
                  onCheckedChange={(checked) => handleCheckboxChange("isCaseFiled", Boolean(checked))}
                  className="mr-2"
                />
                <label htmlFor="isCaseFiled" className="text-label text-gray-700">
                  Is this case filed in court?
                </label>
              </div>

              {/* Court & Court File Number (Conditional) */}
              {newFile.isCaseFiled && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <div>
                    <label className="block text-label text-gray-700 mb-1">Court</label>
                    <Select value={newFile.court} onValueChange={(value) => handleSelectChange("court", value)}>
                      <SelectTrigger className="w-full text-input border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500">
                        <SelectValue placeholder="Select court" />
                      </SelectTrigger>
                      <SelectContent className="z-[101]">
                        {courts.map((court) => (
                          <SelectItem key={court} value={court}>
                            {court}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="block text-label text-gray-700 mb-1">
                      Court File Number (Required)
                    </label>
                    <Input
                      name="courtFileNumber"
                      placeholder="e.g., HCCC No. 123/2024"
                      value={newFile.courtFileNumber}
                      onChange={handleInputChange}
                      className="w-full text-input border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                    />
                  </div>
                </div>
              )}

              {/* Client Electronic Signature & Upload */}
              <div className="flex items-center">
                <Checkbox
                  id="clientElectronicSignature"
                  name="clientElectronicSignature"
                  checked={newFile.clientElectronicSignature}
                  onCheckedChange={(checked) => handleCheckboxChange("clientElectronicSignature", Boolean(checked))}
                  className="mr-2"
                />
                <label htmlFor="clientElectronicSignature" className="text-label text-gray-700">
                  Client Electronic Signature Obtained
                </label>
              </div>
              {newFile.clientElectronicSignature && (
                <div>
                  <label className="block text-label text-gray-700 mb-1">
                    Upload Client Signature
                  </label>
                  <Input
                    type="file"
                    name="clientSignatureFile"
                    onChange={(e) => handleFileUploadChange("clientSignatureFile", e.target.files?.[0] || null)}
                    className="w-full text-input border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  />
                  {newFile.clientSignatureFile && (
                    <p className="text-caption text-gray-500 mt-1">Selected: {newFile.clientSignatureFile.name}</p>
                  )}
                </div>
              )}

              {/* Date Opened & Estimated Value */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <div>
                  <label className="block text-label text-gray-700 mb-1">Date Opened</label>
                  <Input
                    type="date"
                    name="dateOpened"
                    value={newFile.dateOpened}
                    onChange={handleInputChange}
                    className="w-full text-input border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-label text-gray-700 mb-1">
                    Estimated Value (KSh)
                  </label>
                  <Input
                    name="estimatedValue"
                    placeholder="e.g., 2,500,000"
                    value={newFile.estimatedValue}
                    onChange={handleInputChange}
                    className="w-full text-input border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  />
                </div>
              </div>

              {/* Submit Button - Enhanced Responsive Design */}
              <div className="flex justify-end pt-2 sm:pt-4">
                <Button
                  onClick={handleCreateFile}
                  disabled={!isCreateFormValid() || isCreating}
                  className={`w-full sm:w-auto px-4 sm:px-6 py-2 sm:py-2.5 rounded-md disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-xs sm:text-sm font-medium min-h-[40px] sm:min-h-[44px] transition-all duration-200
                  ${isCreating ? "bg-gray-900" : isCreateFormValid() ? "bg-blue-600 hover:bg-blue-700 text-white" : "bg-gray-400 text-gray-700 cursor-not-allowed"}
                `}
                >
                  {isCreating ? (
                    <>
                      <div className="w-3 h-3 sm:w-4 sm:h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span className="hidden sm:inline text-white font-medium">Creating File...</span>
                      <span className="sm:hidden text-white font-medium">Creating...</span>
                    </>
                  ) : isCreateFormValid() ? (
                    <>
                      <ArrowRight className="h-3 w-3 sm:h-4 sm:w-4 text-white" />
                      <span className="hidden sm:inline text-white font-medium">Create File</span>
                      <span className="sm:hidden text-white font-medium">Create</span>
                    </>
                  ) : (
                    <span className="text-caption text-gray-600">Fill all fields</span>
                  )}
                </Button>
              </div>
            </>
          )}

          {activeTab === "upload" && (
            <div className="flex flex-col items-center justify-center p-4 sm:p-8 border border-dashed border-gray-300 rounded-lg bg-gray-50/50 h-48 sm:h-64">
              <Upload className="h-8 w-8 sm:h-12 sm:w-12 text-gray-400 mb-3 sm:mb-4" />
              <p className="text-gray-600 mb-3 sm:mb-4 text-center text-xs sm:text-sm">
                Drag & drop your document here, or click to upload
              </p>
              <Input type="file" onChange={handleFileChange} className="max-w-xs text-xs sm:text-sm" />
              {selectedFile && <p className="text-xs sm:text-sm text-gray-700 mt-2">Selected: {selectedFile.name}</p>}
              <Button
                onClick={handleUploadDocument}
                disabled={!selectedFile}
                className="mt-4 sm:mt-6 bg-gray-900 hover:bg-gray-800 text-white px-4 sm:px-6 py-2 rounded-md disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 text-input"
              >
                <Upload className="h-3 w-3 sm:h-4 sm:w-4 text-white" />
                <span className="text-white font-medium">Upload Document</span>
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

interface AssignTaskModalProps {
  tasks: typeof tasks
  teamMembers: typeof teamMembers
  priorityLevels: typeof taskPriorityLevels
  onClose: () => void
}

const AssignTaskModal: React.FC<AssignTaskModalProps> = ({ tasks, teamMembers, priorityLevels, onClose }) => {
  const [selectedTaskId, setSelectedTaskId] = useState("")
  const [assignedTo, setAssignedTo] = useState("")
  const [deadline, setDeadline] = useState("")
  const [priority, setPriority] = useState("")

  const handleAssignTask = () => {
    if (selectedTaskId && assignedTo && deadline && priority) {
      const taskToAssign = tasks.find((task) => task.id === selectedTaskId)
      const assigneeName = teamMembers.find((member) => member.id === assignedTo)?.name || assignedTo

      console.log("Assigning Task:", {
        taskId: selectedTaskId,
        taskTitle: taskToAssign?.description,
        assignedTo: assigneeName,
        deadline,
        priority,
        assignedBy: currentUser.fullName,
      })
      alert(`Task "${taskToAssign?.description}" assigned to ${assigneeName}! (Simulated)`)
      onClose()
    }
  }

  const isFormValid = () => {
    return selectedTaskId !== "" && assignedTo !== "" && deadline !== "" && priority !== ""
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" onClick={onClose} />

      {/* Modal */}
      <div className="relative bg-white rounded-lg shadow-2xl w-full max-w-md mx-auto border border-gray-200 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200 sticky top-0 bg-white z-10">
          <h3 className="text-lg font-semibold text-gray-900">Assign Task</h3>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="h-8 w-8 p-0 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
          >
            <X className="h-4 w-4 text-gray-600" />
          </Button>
        </div>

        {/* Content */}
        <div className="p-4 space-y-4">
          {/* Select Task */}
          <div>
            <label className="block text-label text-gray-700 mb-1">Select Task</label>
            <Select value={selectedTaskId} onValueChange={setSelectedTaskId}>
              <SelectTrigger className="w-full border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500">
                <SelectValue placeholder="Choose a task to assign" />
              </SelectTrigger>
              <SelectContent className="z-[101]">
                {tasks.map((task) => (
                  <SelectItem key={task.id} value={task.id}>
                    {task.description} ({task.fileCode})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Assign To */}
          <div>
            <label className="block text-label text-gray-700 mb-1">Assign To</label>
            <Select value={assignedTo} onValueChange={setAssignedTo}>
              <SelectTrigger className="w-full border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500">
                <SelectValue placeholder="Select assignee" />
              </SelectTrigger>
              <SelectContent className="z-[101]">
                {teamMembers
                  .filter((member) => member.id !== currentUser.id)
                  .map((member) => (
                    <SelectItem key={member.id} value={member.id}>
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white text-xs font-medium">
                          {member.avatar}
                        </div>
                        <div>
                          <div className="font-medium">{member.fullName}</div>
                          <div className="text-caption text-gray-500">{member.role}</div>
                        </div>
                      </div>
                    </SelectItem>
                  ))}
              </SelectContent>
            </Select>
          </div>

          {/* Deadline */}
          <div>
            <label className="block text-label text-gray-700 mb-1">Deadline</label>
            <Input
              type="date"
              value={deadline}
              onChange={(e) => setDeadline(e.target.value)}
              min={new Date().toISOString().split("T")[0]}
              className="w-full border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
            />
          </div>

          {/* Priority */}
          <div>
            <label className="block text-label text-gray-700 mb-1">Priority</label>
            <Select value={priority} onValueChange={setPriority}>
              <SelectTrigger className="w-full border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500">
                <SelectValue placeholder="Select priority" />
              </SelectTrigger>
              <SelectContent className="z-[101]">
                {priorityLevels.map((p) => (
                  <SelectItem key={p.value} value={p.value}>
                    <div className="flex items-center gap-2">
                      <div className={`w-3 h-3 rounded-full ${p.color.replace("text-", "bg-")}`} />
                      <span className={p.color}>{p.label}</span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Submit Button */}
          <div className="flex justify-end pt-2">
            <Button
              onClick={handleAssignTask}
              disabled={!isFormValid()}
              className="bg-gray-900 hover:bg-gray-800 text-white px-6 py-2 rounded-md disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              <ArrowRight className="h-4 w-4 text-white" />
              <span className="text-white font-medium">Assign Task</span>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function DenningDashboard() {
  const [showNewFileModal, setShowNewFileModal] = useState(false)
  const [showAssignTaskModal, setShowAssignTaskModal] = useState(false)

  const router = useRouter()

  return (
    <div className="h-screen bg-white overflow-hidden relative flex flex-col">
      {/* Background Elements - Black & White Theme */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-32 left-32 w-96 h-96 bg-gradient-to-r from-black/10 to-gray-800/15 rounded-full blur-3xl" />
        <div className="absolute bottom-32 right-32 w-[500px] h-[500px] bg-gradient-to-r from-gray-900/8 to-black/12 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-gradient-to-r from-gray-600/10 to-gray-800/10 rounded-full blur-3xl" />
        <div className="absolute top-20 right-1/4 w-80 h-80 bg-gradient-to-r from-white/20 to-gray-300/15 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-1/4 w-72 h-72 bg-gradient-to-r from-gray-700/12 to-black/8 rounded-full blur-3xl" />
      </div>

      {/* Header - Fixed at top */}
      <header className="flex-shrink-0 h-14 sm:h-16 bg-white/30 backdrop-blur-md border-b border-gray-300/30 flex items-center justify-between px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex-1" />
        <h1 className="text-h1 text-gray-900">Denning</h1>
        <div className="flex-1 flex justify-end items-center gap-2 sm:gap-4">
          <Button
            variant="ghost"
            size="sm"
            className="h-8 w-8 sm:h-10 sm:w-10 p-0 bg-white/20 backdrop-blur-sm border border-gray-300/30 hover:bg-white/40 transition-all duration-300 relative"
          >
            <Bell className="h-4 w-4 sm:h-5 sm:w-5 text-gray-800" />
            {/* Notification badge for assigned tasks */}
            {assignedToMeTasks.filter((task) => task.notifications.assigned && task.status !== "completed").length >
              0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
                {assignedToMeTasks.filter((task) => task.notifications.assigned && task.status !== "completed").length}
              </span>
            )}
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="h-8 w-8 sm:h-10 sm:w-10 p-0 bg-white/20 backdrop-blur-sm border border-gray-300/30 hover:bg-white/40 transition-all duration-300"
          >
            <User className="h-4 w-4 sm:h-5 sm:w-5 text-gray-800" />
          </Button>
        </div>
      </header>

      {/* Scrollable Main Content Area */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden relative z-10 scroll-smooth">
        <div className="dashboard-grid-expanded px-4 sm:px-6 lg:px-8 py-4 sm:py-6 min-h-full pb-8">
          {/* Files Card - Top Left */}
          <div className="files-area lg:col-start-1 lg:row-start-1">
            <Link href="/files" className="block h-full" onClick={(e) => e.stopPropagation()}>
              <Card className="bg-white/25 backdrop-blur-md border border-gray-300/25 shadow-xl shadow-black/10 hover:bg-white/35 transition-all duration-300 h-[420px] sm:h-[460px] lg:h-[500px] flex flex-col cursor-pointer">
                <CardHeader className="pb-3 flex-shrink-0">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-h3 flex items-center gap-3">
                      <Paperclip className="h-5 w-5 text-gray-700" />
                      <span className="text-gray-900">Files</span>
<div title="AI-Powered Suggestions"><Brain className="h-4 w-4 text-blue-600" /></div>
                    </CardTitle>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-8 w-8 p-0 bg-white/20 backdrop-blur-sm border border-gray-300/25 hover:bg-white/40 transition-all duration-300"
                        onClick={(e) => {
                          e.preventDefault()
                          window.location.href = "/files"
                        }}
                      >
                        <Search className="h-4 w-4 text-gray-700" />
                      </Button>
                      <Button
                        size="default"
                        className="bg-gray-900 hover:bg-gray-800 text-white text-button h-9 px-4 border border-gray-700/30 transition-all duration-300"
                        onClick={(e) => {
                          e.preventDefault()
                          e.stopPropagation()
                          setShowNewFileModal(true)
                        }}
                      >
                        <span className="text-white font-medium">New File</span>
                      </Button>
                    </div>
                  </div>

                  {/* AI Insights Summary */}
                  <div className="mt-2 p-2 bg-gradient-to-r from-blue-50/80 to-purple-50/80 backdrop-blur-sm rounded-lg border border-blue-200/30">
                    <div className="flex items-center gap-2 mb-1">
                      <Brain className="h-3 w-3 text-blue-600" />
                      <span className="text-caption font-medium text-gray-800">AI Insights</span>
                    </div>
                    <div className="text-caption text-gray-700">
                      2 files need immediate attention • 1 overdue deadline • 3 upcoming actions
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="p-2 pb-4 flex-1 overflow-y-auto min-h-0 scrolling-card-content">
                  {/* Bento Grid Layout for Files */}
                  <div className="space-y-3">
                    {legalCases
                      .sort((a, b) => {
                        return URGENCY_ORDER[a.urgency as Urgency] - URGENCY_ORDER[b.urgency as Urgency]
                      })
                      .map((case_, index) => {
                        const urgencyColors = URGENCY_COLORS

                        return (
                          <div
                            key={case_.id}
                            data-file-item
                            className={`mini-card bg-white/70 backdrop-blur-sm border border-gray-200/30 hover:bg-white/90 cursor-pointer group border-l-4 ${urgencyColors[case_.urgency as Urgency]} w-full`}
                            onClick={(e) => {
                              e.preventDefault()
                              e.stopPropagation()
                              window.location.href = `/file/${case_.id}`
                            }}
                          >
                            <div className="mini-card-content">
                              <div className={`w-2.5 h-2.5 rounded-full ${case_.color} shadow-sm flex-shrink-0`} />
                              <div className="mini-card-text">
                                <div className="mini-card-title">{case_.title}</div>
                                <div className="mini-card-subtitle">
                                  {case_.id} • {case_.stage} • {case_.assignedLawyer}
                                </div>
                              </div>
                            </div>
                            <div className="mini-card-actions">
                              <Button
                                variant="ghost"
                                size="sm"
                                className="h-6 w-6 p-0 bg-white/30 hover:bg-white/50"
                                title="View File"
                                onClick={(e) => {
                                  e.preventDefault()
                                  e.stopPropagation()
                                  window.location.href = `/file/${case_.id}`
                                }}
                              >
                                <Eye className="h-3 w-3 text-gray-600" />
                              </Button>
                            </div>
                          </div>
                        )
                      })}
                  </div>
                </CardContent>
              </Card>
            </Link>
          </div>

          {/* Enhanced Documents Card - Spans from Analytics to Daily Schedule height */}
          <div className="documents-area lg:col-start-1 lg:row-start-2">
            <Link href="/documents" className="block h-full">
              <Card className="bg-white/25 backdrop-blur-md border border-gray-300/25 shadow-xl shadow-black/10 hover:bg-white/35 transition-all duration-300 h-[520px] sm:h-[580px] lg:h-[640px] flex flex-col">
                <CardHeader className="pb-3 flex-shrink-0">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-h3 flex items-center gap-3">
                      <FileText className="h-5 w-5 text-gray-700" />
                      <span className="text-gray-900">Documents</span>
                      <span className="text-xs bg-gray-100/50 text-gray-600 px-2 py-1 rounded-full">Recent</span>
                    </CardTitle>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-8 w-8 p-0 bg-white/20 backdrop-blur-sm border border-gray-300/25 hover:bg-white/40 transition-all duration-300"
                      >
                        <Search className="h-4 w-4 text-gray-700" />
                      </Button>
                      <Button
                        size="default"
                        className="bg-gray-900 hover:bg-gray-800 text-white text-button h-9 px-4 border border-gray-700/30 transition-all duration-300"
                        onClick={(e) => {
                          e.preventDefault()
                          window.location.href = "/draft"
                        }}
                      >
                        <span className="text-white font-medium">Draft Doc</span>
                      </Button>
                    </div>
                  </div>

                  {/* Document Stats Summary */}
                  <div className="mt-2 p-2 bg-gradient-to-r from-green-50/80 to-blue-50/80 backdrop-blur-sm rounded-lg border border-green-200/30">
                    <div className="flex items-center gap-2 mb-1">
                      <FileText className="h-3 w-3 text-green-600" />
                      <span className="text-caption font-medium text-gray-800">Document Overview</span>
                    </div>
                    <div className="text-caption text-gray-700 flex items-center gap-3">
                      <span>📄 {recentDocuments.length} total</span>
                      <span>🤖 {recentDocuments.filter((doc) => doc.aiGenerated).length} AI-generated</span>
                      <span>⚡ {recentDocuments.filter((doc) => doc.urgency === "high").length} urgent</span>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="p-2 pb-4 flex-1 overflow-y-auto min-h-0 scrolling-card-content">
                  {/* Enhanced Bento Grid Layout for Documents with better variety */}
                  <div className="space-y-3">
                    {recentDocuments
                      .sort((a, b) => new Date(b.lastAccessed).getTime() - new Date(a.lastAccessed).getTime())
                      .map((doc, index) => {
                        const statusColors = {
                          active: "bg-green-100 text-green-700",
                          under_review: "bg-orange-100 text-orange-700",
                          draft: "bg-blue-100 text-blue-700",
                          finalized: "bg-purple-100 text-purple-700",
                          analysis: "bg-yellow-100 text-yellow-700",
                          executed: "bg-gray-100 text-gray-700",
                          template: "bg-cyan-100 text-cyan-700",
                          filed: "bg-indigo-100 text-indigo-700",
                        }

                        const urgencyIndicators = {
                          critical: "border-l-red-400",
                          urgent: "border-l-orange-400", 
                          attention: "border-l-yellow-400",
                          planned: "border-l-green-400",
                        }

                        return (
                          <div
                            key={doc.id}
                            className={`mini-card bg-white/70 backdrop-blur-sm border border-gray-200/30 hover:bg-white/90 cursor-pointer group border-l-4 ${urgencyIndicators[doc.urgency as Urgency]} w-full`}
                          >
                            <div className="mini-card-content">
                              <div className="w-2.5 h-2.5 rounded-full bg-gray-500 shadow-sm flex-shrink-0" />
                              <div className="mini-card-text">
                                <div className="mini-card-title">{doc.name}</div>
                                <div className="mini-card-subtitle">
                                  {doc.status.replace("_", " ")} • {doc.fileSize} • {doc.collaborators[0]?.name}
                                </div>
                              </div>
                            </div>
                            <div className="mini-card-actions">
                              <Button
                                variant="ghost"
                                size="sm"
                                className="h-6 w-6 p-0 bg-white/30 hover:bg-white/50"
                                title="View Document"
                              >
                                <Eye className="h-3 w-3 text-gray-600" />
                              </Button>
                            </div>
                          </div>
                        )
                      })}
                  </div>
                </CardContent>
              </Card>
            </Link>
          </div>

          {/* Enhanced Tasks Card - Center Top with Assignment Features */}
          <div className="tasks-area lg:col-start-2 lg:row-start-1">
            <div
              role="button"
              tabIndex={0}
              onClick={() => router.push("/tasks")}
              onKeyDown={(e) => e.key === "Enter" && router.push("/tasks")}
              className="block h-full"
            >
              <Card className="bg-white/30 backdrop-blur-md border border-gray-300/30 shadow-xl shadow-black/10 hover:bg-white/40 transition-all duration-300 h-[420px] sm:h-[460px] lg:h-[500px] flex flex-col cursor-pointer">
                <CardHeader className="pb-4 flex-shrink-0">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-h3 flex items-center gap-3">
                      <CheckSquare className="h-5 w-5 text-gray-700" />
                      <span className="text-gray-900">My Tasks</span>
                      {assignedToMeTasks.filter((task) => task.status !== "completed").length > 0 && (
                        <span className="bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full text-caption font-medium">
                          {assignedToMeTasks.filter((task) => task.status !== "completed").length} active
                        </span>
                      )}
                    </CardTitle>
                    <Button
                      size="default"
                      className="bg-gray-900 hover:bg-gray-800 text-white text-button h-9 px-4 border border-gray-700/30 transition-all duration-300"
                      onClick={(e) => {
                        e.preventDefault()
                        e.stopPropagation()
                        setShowAssignTaskModal(true)
                      }}
                    >
                      <span className="text-white font-medium">Assign</span>
                    </Button>
                  </div>

                  {/* Task Assignment Summary */}
                  <div className="mt-2 p-2 bg-gradient-to-r from-purple-50/80 to-blue-50/80 backdrop-blur-sm rounded-lg border border-purple-200/30">
                    <div className="flex items-center gap-2 mb-1">
                      <CheckSquare className="h-3 w-3 text-purple-600" />
                      <span className="text-caption font-medium text-gray-800">Assignment Overview</span>
                    </div>
                    <div className="text-caption text-gray-700 flex items-center gap-3">
                      <span>📋 {assignedToMeTasks.length} assigned to me</span>
                      <span>⚡ {assignedToMeTasks.filter((task) => task.isOverdue).length} overdue</span>
                      <span>
                        🔄 {assignedToMeTasks.filter((task) => task.status === "in_progress").length} in progress
                      </span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-2 pb-4 space-y-3 flex-1 overflow-y-auto min-h-0 scrolling-card-content">
                  {sortedTasks.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-full text-center py-8">
                      <CheckSquare className="h-12 w-12 text-gray-400 mb-4" />
                      <p className="text-gray-600 font-medium">No tasks assigned to you</p>
                      <p className="text-gray-500 text-sm">Tasks assigned to you will appear here</p>
                    </div>
                  ) : (
                    sortedTasks.map((task, index) => (
                      <div
                        key={task.id}
                        role="button"
                        tabIndex={0}
                        onClick={(e) => {
                          e.stopPropagation()
                          router.push(`/task/${task.id}`)
                        }}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            router.push(`/task/${task.id}`)
                          }
                        }}
                        className="block"
                      >
                        <div
                          className={`mini-card bg-white/70 backdrop-blur-sm border border-gray-200/30 hover:bg-white/90 group border-l-4 ${dashboardUrgencyColors[task.urgency as Urgency]}`}
                        >
                          <div className="mini-card-content">
                            <div className="mini-card-text">
                              <div className="mini-card-title">{task.description}</div>
                              <div className="mini-card-subtitle">
                                {task.fileCode} • {task.assignedByFull} • {task.timeRemaining}
                              </div>
                            </div>
                          </div>
                          <div className="mini-card-actions">
                            <Button variant="ghost" size="sm" className="h-6 w-6 p-0 bg-white/30 hover:bg-white/50">
                              <Eye className="h-3 w-3 text-gray-600" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Analytics Overview Card - Center Bottom */}
          <div className="analytics-area lg:col-start-2 lg:row-start-2">
            <Card className="bg-white/25 backdrop-blur-md border border-gray-300/25 shadow-xl shadow-black/10 hover:bg-white/35 transition-all duration-300 flex flex-col h-[520px] sm:h-[580px] lg:h-[640px]">
              <CardHeader className="pb-3">
                <CardTitle className="text-h3 flex items-center gap-3">
                  <div className="flex items-center justify-center w-8 h-8 bg-white/30 backdrop-blur-sm rounded-full border border-gray-300/40 shadow-lg">
                    <div className="w-3 h-3 bg-gray-800 rounded-sm" />
                  </div>
                  <span className="text-gray-900">Analytics Overview</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-2 pb-4 flex-1 overflow-y-auto scrolling-card-content">
                {/* Single Column of 3 Rectangular Cards */}
                <div className="space-y-3 sm:space-y-4">
                  {/* Files Open Section */}
                  <div className="bg-white/70 backdrop-blur-sm border border-gray-200/30 rounded-lg hover:bg-white/90 transition-all duration-300 cursor-pointer group p-4 sm:p-5 lg:p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 bg-white/40 backdrop-blur-sm rounded-full border border-gray-300/50 shadow-md group-hover:scale-110 transition-transform duration-300">
                          <Unlock className="h-5 w-5 sm:h-6 sm:w-6 text-gray-800" />
                        </div>
                        <div>
                          <div className="text-sm sm:text-base font-semibold text-gray-700">Files Open</div>
                          <div className="text-caption text-gray-500">Currently active cases</div>
                        </div>
                      </div>
                      <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-blue-600">8</div>
                    </div>
                  </div>

                  {/* Files Closed Section */}
                  <div className="bg-white/70 backdrop-blur-sm border border-gray-200/30 rounded-lg hover:bg-white/90 transition-all duration-300 cursor-pointer group p-4 sm:p-5 lg:p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 bg-white/40 backdrop-blur-sm rounded-full border border-gray-300/50 shadow-md group-hover:scale-110 transition-transform duration-300">
                          <Lock className="h-5 w-5 sm:h-6 sm:w-6 text-gray-800" />
                        </div>
                        <div>
                          <div className="text-sm sm:text-base font-semibold text-gray-700">Files Closed</div>
                          <div className="text-caption text-gray-500">Completed this month</div>
                        </div>
                      </div>
                      <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-green-600">12</div>
                    </div>
                  </div>

                  {/* Billable Hours Monthly Section */}
                  <div className="bg-white/70 backdrop-blur-sm border border-gray-200/30 rounded-lg hover:bg-white/90 transition-all duration-300 cursor-pointer group p-4 sm:p-5 lg:p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 bg-white/40 backdrop-blur-sm rounded-full border border-gray-300/50 shadow-md group-hover:scale-110 transition-transform duration-300">
                          <Clock className="h-5 w-5 sm:h-6 sm:w-6 text-gray-800" />
                        </div>
                        <div>
                          <div className="text-sm sm:text-base font-semibold text-gray-700">Billable Hours</div>
                          <div className="text-caption text-gray-500">Monthly total</div>
                        </div>
                      </div>
                      <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-purple-600">156</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Daily Schedule Card - Right Column Full Height */}
          <div className="schedule-area lg:col-start-3 lg:row-span-2">
            <Link href="/diary" className="block h-full">
              <Card className="bg-white/25 backdrop-blur-md border border-gray-300/25 shadow-xl shadow-black/10 hover:bg-white/35 transition-all duration-300 flex flex-col h-full">
                <CardHeader className="pb-3 flex-shrink-0">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-h3 flex items-center gap-3">
                      <Calendar className="h-5 w-5 text-gray-700" />
                      <span className="text-gray-900">Diary</span>
<div title="AI-Powered"><Brain className="h-4 w-4 text-blue-600" /></div>
                    </CardTitle>
                    <div className="flex items-center gap-1">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-7 w-7 p-0 bg-white/20 backdrop-blur-sm border border-gray-300/25 hover:bg-white/40 transition-all duration-300"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <Eye className="h-3 w-3 text-gray-700" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-7 w-7 p-0 bg-white/20 backdrop-blur-sm border border-gray-300/25 hover:bg-white/40 transition-all duration-300"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <Plus className="h-3 w-3 text-gray-700" />
                      </Button>
                    </div>
                  </div>

                  {/* Today's Overview Stats */}
                  <div className="mt-2 p-2 bg-white/20 backdrop-blur-sm rounded-lg border border-gray-200/50">
                    <div className="text-xs font-medium text-gray-800 mb-1.5">📅 Friday, July 4, 2025</div>
                    <div className="text-xs text-gray-600 flex items-center gap-3">
                      <span>🏛️ 2 Court</span>
                      <span>👥 3 Meetings</span>
                      <span>⚡ 1 Deadline</span>
                    </div>
                    <div className="text-xs text-green-700 font-medium mt-1">
                      🟢 Available: 11:30 AM - 1:30 PM | 3:30 PM - 5:00 PM
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="p-2 pb-4 flex-1 flex flex-col gap-y-2 min-h-0 overflow-y-auto scrolling-card-content">
                  {/* Critical Events */}
                  <div className="space-y-2 flex-grow">
                    <div className="text-sm font-semibold text-red-700 mb-2">⚡ CRITICAL EVENTS</div>

                    {/* Court Mention */}
                    <div className="p-2 rounded-lg bg-red-50/80 backdrop-blur-sm border border-red-200/50 border-l-4 border-l-red-500">
                      <div className="flex items-center justify-between flex-wrap">
                        <div className="text-xs font-medium text-gray-800">🏛️ 9:00 AM - Court Mention</div>
                        <div className="text-xs text-red-600 font-medium">🚨 Must attend</div>
                      </div>
                      <div className="text-xs text-gray-600 mt-1">[CIV-001] Mwangi v. Kamau (45 min)</div>
                      <div className="text-caption text-gray-500">📍 High Court, Court 10</div>
                    </div>

                    {/* Deadline */}
                    <div className="p-2 rounded-lg bg-red-50/80 backdrop-blur-sm border border-red-200/50 border-l-4 border-l-red-500">
                      <div className="flex items-center justify-between flex-wrap">
                        <div className="text-xs font-medium text-gray-800">⚠️ 5:00 PM - DEADLINE</div>
                        <div className="text-xs text-red-600 font-medium">📤 Ready</div>
                      </div>
                      <div className="text-xs text-gray-600 mt-1">File defence [CIV-001] - STATUTORY</div>
                    </div>
                  </div>

                  {/* Client Engagements */}
                  <div className="space-y-2 flex-grow">
                    <div className="text-sm font-semibold text-blue-700 mb-2">👥 CLIENT ENGAGEMENTS</div>

                    <div className="p-2 rounded-lg bg-blue-50/80 backdrop-blur-sm border border-blue-200/50 border-l-4 border-l-blue-500">
                      <div className="flex items-center justify-between flex-wrap">
                        <div className="text-xs font-medium text-gray-800">👥 10:30 AM - New Client</div>
                        <div className="text-xs text-green-600 font-medium">💰 KSh 15K</div>
                      </div>
                      <div className="text-xs text-gray-600 mt-1">Estate Planning (1.5 hrs)</div>
                      <div className="text-caption text-gray-500">📍 Conference Room A</div>
                    </div>

                    <div className="p-2 rounded-lg bg-blue-50/80 backdrop-blur-sm border border-blue-200/50 border-l-4 border-l-blue-500">
                      <div className="flex items-center justify-between flex-wrap">
                        <div className="text-xs font-medium text-gray-800">📞 4:00 PM - Client Call</div>
                        <div className="text-xs text-gray-600 mt-1">[FAM-006] Mrs. Njeri (30 min)</div>
                      </div>
                    </div>
                  </div>

                  {/* Available Time Slots */}
                  <div className="space-y-2 flex-grow">
                    <div className="text-sm font-semibold text-green-700 mb-2">🟢 AVAILABLE SLOTS</div>

                    <div className="p-2 rounded-lg bg-green-50/80 backdrop-blur-sm border border-green-200/50 border-l-4 border-l-green-500">
                      <div className="flex items-center justify-between flex-wrap">
                        <div className="text-xs font-medium text-gray-800">✅ 11:30 AM - 1:30 PM</div>
                        <div className="text-xs text-green-600 mt-1">2 hours free - Perfect for document review</div>
                      </div>
                    </div>

                    <div className="p-2 rounded-lg bg-green-50/80 backdrop-blur-sm border border-green-200/50 border-l-4 border-l-green-500">
                      <div className="flex items-center justify-between flex-wrap">
                        <div className="text-xs font-medium text-gray-800">✅ 3:30 PM - 4:00 PM</div>
                        <div className="text-xs text-green-600 mt-1">30 min - Good for quick calls</div>
                      </div>
                    </div>
                  </div>

                  {/* Day Overview */}
                  <div className="p-2 bg-gray-50/80 backdrop-blur-sm rounded-lg border border-gray-200/50">
                    <div className="text-sm font-semibold text-gray-700 mb-2">📊 DAY OVERVIEW</div>
                    <div className="text-xs text-gray-600 space-y-1">
                      <div>⏰ 8:30 AM - 7:30 PM (11 hours total)</div>
                      <div>💰 Billable: 4 hours | 💼 Firm: 3 hours</div>
                      <div>🚨 Critical items: 3 (2 court, 1 deadline)</div>
                    </div>
                  </div>

                  {/* AI Insights */}
                  <div className="p-2 bg-gradient-to-r from-blue-50/80 to-purple-50/80 backdrop-blur-sm rounded-lg border border-blue-200/30">
                    <div className="flex items-center gap-2 mb-2">
                      <Brain className="h-3 w-3 text-blue-600" />
                      <span className="text-sm font-semibold text-gray-800">🤖 AI Brief</span>
                    </div>
                    <div className="text-caption text-gray-700 space-y-1">
                      <div>• Busy day: 8 items, 2 free slots available</div>
                      <div>• Critical: Court + deadline - both on track</div>
                      <div>• Best slot: 11:30 AM (2 hrs uninterrupted)</div>
                      <div>• Alert: Leave 15 min early for High Court</div>
                    </div>
                  </div>

                  {/* Quick Availability Status */}
                  <div className="p-2 bg-white/30 backdrop-blur-sm rounded-lg border border-gray-200/50">
                    <div className="text-sm font-semibold text-gray-700 mb-2">📱 Availability Status</div>
                    <div className="space-y-1">
                      <div>
                        <div className="text-xs text-red-600">🔴 BUSY NOW: Partners meeting until 9:30 AM</div>
                      </div>
                      <div>
                        <div className="text-xs text-green-600">🟢 BEST SLOT: 11:30 AM - 1:30 PM (2 hrs)</div>
                      </div>
                      <div>
                        <div className="text-xs text-orange-600">⚠️ AVOID: 2:30-4:30 PM (back-to-back)</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          </div>
        </div>
      </div>

      {showNewFileModal && <NewFileModal onClose={() => setShowNewFileModal(false)} />}
      {showAssignTaskModal && (
        <AssignTaskModal
          tasks={tasks}
          teamMembers={teamMembers}
          priorityLevels={taskPriorityLevels}
          onClose={() => setShowAssignTaskModal(false)}
        />
      )}
    </div>
  )
}
