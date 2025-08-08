"use client"

import {
  ArrowLeft,
  Bell,
  User,
  FileText,
  DollarSign,
  Clock,
  CheckSquare,
  StickyNote,
  Brain,
  Send,
  Download,
  Eye,
  Edit,
  Plus,
  AlertTriangle,
  Calendar,
  CheckCircle,
  Timer,
  BookOpen,
  Target,
  Flag,
  Zap,
  Activity,
  X,
  ArrowRight,
} from "lucide-react"
import type { DocumentStatus, Urgency } from '@/types/legal'
import { URGENCY_COLORS } from '@/types/legal'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import Link from "next/link"
import { useState } from "react"

// Constitutional case documents in procedural order
const caseDocuments = [
  {
    id: "DOC-001",
    name: "Constitutional Petition",
    type: "petition",
    status: "filed",
    date: "2024-06-15",
    stage: "Initial Filing",
    order: 1,
    description: "Petition challenging the constitutionality of the Public Order Act",
    fileSize: "2.8 MB",
    pages: 45,
    author: "L. Njoroge",
    isRequired: true,
    nextAction: "Await service confirmation",
    urgency: "completed",
    aiGenerated: false,
  },
  {
    id: "DOC-002",
    name: "Certificate of Service",
    type: "service",
    status: "filed",
    date: "2024-06-18",
    stage: "Service",
    order: 2,
    description: "Proof of service on the Attorney General and other respondents",
    fileSize: "450 KB",
    pages: 3,
    author: "Court Bailiff",
    isRequired: true,
    nextAction: "Complete",
    urgency: "completed",
    aiGenerated: false,
  },
  {
    id: "DOC-003",
    name: "Respondent's Response",
    type: "response",
    status: "received",
    date: "2024-07-01",
    stage: "Response Phase",
    order: 3,
    description: "Attorney General's response to constitutional petition",
    fileSize: "3.2 MB",
    pages: 52,
    author: "State Law Office",
    isRequired: true,
    nextAction: "Review and prepare reply",
    urgency: "attention",
    aiGenerated: false,
  },
  {
    id: "DOC-004",
    name: "Petitioner's Reply",
    type: "reply",
    status: "draft",
    date: "2024-07-10",
    stage: "Reply Phase",
    order: 4,
    description: "Reply to respondent's response - addressing constitutional arguments",
    fileSize: "1.8 MB",
    pages: 28,
    author: "L. Njoroge",
    isRequired: true,
    nextAction: "Complete drafting by July 14",
    urgency: "urgent",
    aiGenerated: true,
  },
  {
    id: "DOC-005",
    name: "Supporting Affidavits",
    type: "affidavit",
    status: "pending",
    date: "2024-07-12",
    stage: "Evidence",
    order: 5,
    description: "Witness affidavits supporting constitutional challenge",
    fileSize: "2.1 MB",
    pages: 35,
    author: "Various Witnesses",
    isRequired: true,
    nextAction: "Collect remaining affidavits",
    urgency: "urgent",
    aiGenerated: false,
  },
  {
    id: "DOC-006",
    name: "Legal Authorities Bundle",
    type: "authorities",
    status: "preparation",
    date: "2024-07-13",
    stage: "Legal Research",
    order: 6,
    description: "Compilation of case law and constitutional precedents",
    fileSize: "5.4 MB",
    pages: 89,
    author: "Research Team",
    isRequired: true,
    nextAction: "Finalize case citations",
    urgency: "attention",
    aiGenerated: true,
  },
  {
    id: "DOC-007",
    name: "Written Submissions",
    type: "submissions",
    status: "not_started",
    date: "2024-07-20",
    stage: "Pre-Hearing",
    order: 7,
    description: "Comprehensive written arguments for constitutional hearing",
    fileSize: "TBD",
    pages: 0,
    author: "L. Njoroge",
    isRequired: true,
    nextAction: "Begin drafting after reply filed",
    urgency: "planned",
    aiGenerated: false,
  },
]

// File costs breakdown
const fileCosts = [
  {
    category: "Court Fees",
    items: [
      { description: "Constitutional Petition Filing Fee", amount: 50000, status: "paid", date: "2024-06-15" },
      { description: "Service Fee", amount: 5000, status: "paid", date: "2024-06-18" },
      { description: "Hearing Fee (estimated)", amount: 25000, status: "pending", date: "2024-08-01" },
    ],
  },
  {
    category: "Legal Costs",
    items: [
      { description: "Legal Research (40 hours)", amount: 120000, status: "invoiced", date: "2024-07-01" },
      { description: "Document Drafting", amount: 80000, status: "invoiced", date: "2024-07-10" },
      { description: "Court Representation (estimated)", amount: 200000, status: "pending", date: "2024-08-01" },
    ],
  },
  {
    category: "Miscellaneous",
    items: [
      { description: "Process Server Fees", amount: 8000, status: "paid", date: "2024-06-18" },
      { description: "Document Printing & Binding", amount: 3500, status: "paid", date: "2024-07-01" },
      { description: "Expert Witness Fees", amount: 50000, status: "pending", date: "2024-07-25" },
    ],
  },
]

// Timeline events
const timelineEvents = [
  {
    id: "TL-001",
    type: "filing",
    title: "Constitutional Petition Filed",
    date: "2024-06-15",
    time: "14:30",
    status: "completed",
    description: "Petition challenging Public Order Act filed at Constitutional Court",
    documents: ["DOC-001"],
    priority: "high",
    milestone: true,
  },
  {
    id: "TL-002",
    type: "service",
    title: "Service on Respondents",
    date: "2024-06-18",
    time: "10:00",
    status: "completed",
    description: "Petition served on Attorney General and other respondents",
    documents: ["DOC-002"],
    priority: "medium",
    milestone: false,
  },
  {
    id: "TL-003",
    type: "deadline",
    title: "Response Deadline",
    date: "2024-07-01",
    time: "17:00",
    status: "completed",
    description: "Respondents filed their response to the petition",
    documents: ["DOC-003"],
    priority: "high",
    milestone: true,
  },
  {
    id: "TL-004",
    type: "deadline",
    title: "Reply Deadline",
    date: "2024-07-14",
    time: "17:00",
    status: "pending",
    description: "Deadline to file petitioner's reply to respondent's response",
    documents: ["DOC-004"],
    priority: "critical",
    milestone: true,
  },
  {
    id: "TL-005",
    type: "hearing",
    title: "Case Management Conference",
    date: "2024-07-25",
    time: "09:00",
    status: "scheduled",
    description: "Pre-hearing conference to set hearing dates and directions",
    documents: [],
    priority: "high",
    milestone: true,
  },
  {
    id: "TL-006",
    type: "hearing",
    title: "Constitutional Hearing",
    date: "2024-08-15",
    time: "09:00",
    status: "scheduled",
    description: "Main hearing of the constitutional petition",
    documents: ["DOC-007"],
    priority: "critical",
    milestone: true,
  },
]

// Tasks for the case
const caseTasks = [
  {
    id: "TASK-001",
    title: "Complete Petitioner's Reply",
    description: "Finalize reply to respondent's response addressing constitutional arguments",
    assignee: "L. Njoroge",
    deadline: "2024-07-14",
    priority: "critical",
    status: "in_progress",
    progress: 75,
    estimatedHours: 8,
    category: "Drafting",
    linkedDocs: ["DOC-004"],
  },
  {
    id: "TASK-002",
    title: "Collect Witness Affidavits",
    description: "Obtain sworn affidavits from remaining witnesses supporting the petition",
    assignee: "M. Wanjiku",
    deadline: "2024-07-18",
    priority: "urgent",
    status: "pending",
    progress: 40,
    estimatedHours: 12,
    category: "Evidence",
    linkedDocs: ["DOC-005"],
  },
  {
    id: "TASK-003",
    title: "Finalize Legal Authorities",
    description: "Complete compilation of case law and constitutional precedents",
    assignee: "Research Team",
    deadline: "2024-07-20",
    priority: "attention",
    status: "in_progress",
    progress: 60,
    estimatedHours: 16,
    category: "Research",
    linkedDocs: ["DOC-006"],
  },
  {
    id: "TASK-004",
    title: "Prepare for Case Management",
    description: "Prepare submissions and timeline for case management conference",
    assignee: "L. Njoroge",
    deadline: "2024-07-24",
    priority: "attention",
    status: "not_started",
    progress: 0,
    estimatedHours: 6,
    category: "Preparation",
    linkedDocs: [],
  },
]

// Notes for the case
const caseNotes = [
  {
    id: "NOTE-001",
    type: "client_meeting",
    title: "Initial Client Consultation",
    date: "2024-06-10",
    author: "L. Njoroge",
    content:
      "Client briefed on constitutional challenge strategy. Discussed potential outcomes and timeline. Client confirmed willingness to proceed with petition.",
    tags: ["strategy", "client", "consultation"],
    priority: "medium",
  },
  {
    id: "NOTE-002",
    type: "research",
    title: "Constitutional Precedents Research",
    date: "2024-06-25",
    author: "Research Team",
    content:
      "Identified key cases: Muruatetu v Republic, Coalition for Reform v Republic. Strong precedent for challenging overbroad legislation affecting fundamental rights.",
    tags: ["research", "precedents", "constitutional"],
    priority: "high",
  },
  {
    id: "NOTE-003",
    type: "court_hearing",
    title: "Mention Hearing Notes",
    date: "2024-07-05",
    author: "L. Njoroge",
    content:
      "Court confirmed hearing schedule. Judge emphasized need for comprehensive written submissions. Respondent indicated they may file additional evidence.",
    tags: ["court", "hearing", "directions"],
    priority: "high",
  },
  {
    id: "NOTE-004",
    type: "strategy",
    title: "Response Analysis",
    date: "2024-07-08",
    author: "L. Njoroge",
    content:
      "Respondent's response weaker than expected on proportionality test. Strong opportunity to challenge their interpretation of Article 24. Focus reply on strict scrutiny standard.",
    tags: ["strategy", "analysis", "response"],
    priority: "critical",
  },
]

// Quick actions for AI assistance
const quickActions = [
  { id: "draft_reply", label: "Draft Reply", icon: FileText, description: "AI-assisted reply drafting" },
  { id: "research_cases", label: "Research Cases", icon: BookOpen, description: "Find relevant precedents" },
  { id: "analyze_response", label: "Analyze Response", icon: Target, description: "Analyze respondent arguments" },
  { id: "timeline_update", label: "Update Timeline", icon: Calendar, description: "Suggest timeline adjustments" },
]

// Team members for task assignment
const teamMembers = [
  { id: "lnjoroge", name: "L. Njoroge", role: "Senior Partner", avatar: "LN" },
  { id: "mwanjiku", name: "M. Wanjiku", role: "Associate", avatar: "MW" },
  { id: "pkamau", name: "P. Kamau", role: "Junior Associate", avatar: "PK" },
  { id: "research", name: "Research Team", role: "Research", avatar: "RT" },
  { id: "paralegal", name: "Paralegal Staff", role: "Support", avatar: "PS" },
  { id: "intern", name: "Legal Intern", role: "Intern", avatar: "LI" },
]

// Task categories
const taskCategories = [
  "Drafting",
  "Research",
  "Filing",
  "Evidence",
  "Client Meeting",
  "Court Appearance",
  "Review",
  "Preparation",
  "Administrative",
  "Follow-up",
]

// Priority levels
const priorityLevels = [
  { value: "critical", label: "Critical", color: "text-red-600" },
  { value: "urgent", label: "Urgent", color: "text-orange-600" },
  { value: "attention", label: "Attention", color: "text-yellow-600" },
  { value: "planned", label: "Planned", color: "text-blue-600" },
]

// Status colors and icons
const statusConfig = {
  filed: { color: "bg-green-100 text-green-700", icon: CheckCircle },
  received: { color: "bg-blue-100 text-blue-700", icon: Eye },
  draft: { color: "bg-yellow-100 text-yellow-700", icon: Edit },
  pending: { color: "bg-orange-100 text-orange-700", icon: Clock },
  preparation: { color: "bg-purple-100 text-purple-700", icon: FileText },
  not_started: { color: "bg-gray-100 text-gray-700", icon: Timer },
}

const urgencyColors = {
  critical: "border-l-red-500",
  urgent: "border-l-orange-500",
  attention: "border-l-yellow-500",
  planned: "border-l-blue-500",
  completed: "border-l-green-500",
}

const priorityColors = {
  critical: "text-red-600",
  urgent: "text-orange-600",
  attention: "text-yellow-600",
  planned: "text-blue-600",
  high: "text-red-600",
  medium: "text-orange-600",
  low: "text-green-600",
}

export default function FileDetailPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [showNotesPopup, setShowNotesPopup] = useState(false)
  const [showTasksPopup, setShowTasksPopup] = useState(false)
  const [newNoteSession, setNewNoteSession] = useState("")
  const [newNoteContent, setNewNoteContent] = useState("")
  const [notes, setNotes] = useState(caseNotes)
  const [tasks, setTasks] = useState(caseTasks)
  const [showNotesDisplayPopup, setShowNotesDisplayPopup] = useState(false)

  // Task form state
  const [newTaskTitle, setNewTaskTitle] = useState("")
  const [newTaskDescription, setNewTaskDescription] = useState("")
  const [newTaskAssignee, setNewTaskAssignee] = useState("")
  const [newTaskDeadline, setNewTaskDeadline] = useState("")
  const [newTaskPriority, setNewTaskPriority] = useState("")
  const [newTaskCategory, setNewTaskCategory] = useState("")
  const [newTaskEstimatedHours, setNewTaskEstimatedHours] = useState("")
  const [showQuickActions, setShowQuickActions] = useState(false)

  const totalCosts = fileCosts.reduce(
    (total, category) => total + category.items.reduce((catTotal, item) => catTotal + item.amount, 0),
    0,
  )

  const paidCosts = fileCosts.reduce(
    (total, category) =>
      total +
      category.items.filter((item) => item.status === "paid").reduce((catTotal, item) => catTotal + item.amount, 0),
    0,
  )

  const handleSaveNote = () => {
    if (newNoteSession.trim() && newNoteContent.trim()) {
      const newNote = {
        id: `NOTE-${String(notes.length + 1).padStart(3, "0")}`,
        type: "general",
        title: newNoteSession,
        date: new Date().toISOString().split("T")[0],
        author: "Current User",
        content: newNoteContent,
        tags: ["manual", "note"],
        priority: "medium",
      }

      setNotes([newNote, ...notes])
      setNewNoteSession("")
      setNewNoteContent("")
      setShowNotesPopup(false)
    }
  }

  const handleCloseNotesPopup = () => {
    setShowNotesPopup(false)
    setNewNoteSession("")
    setNewNoteContent("")
  }

  const handleSaveTask = () => {
    if (
      newTaskTitle.trim() &&
      newTaskDescription.trim() &&
      newTaskAssignee &&
      newTaskDeadline &&
      newTaskPriority &&
      newTaskCategory
    ) {
      const newTask = {
        id: `TASK-${String(tasks.length + 1).padStart(3, "0")}`,
        title: newTaskTitle,
        description: newTaskDescription,
        assignee: teamMembers.find((member) => member.id === newTaskAssignee)?.name || newTaskAssignee,
        deadline: newTaskDeadline,
        priority: newTaskPriority,
        status: "not_started",
        progress: 0,
        estimatedHours: Number.parseInt(newTaskEstimatedHours) || 1,
        category: newTaskCategory,
        linkedDocs: [],
      }

      setTasks([newTask, ...tasks])
      handleCloseTasksPopup()
    }
  }

  const handleCloseTasksPopup = () => {
    setShowTasksPopup(false)
    setNewTaskTitle("")
    setNewTaskDescription("")
    setNewTaskAssignee("")
    setNewTaskDeadline("")
    setNewTaskPriority("")
    setNewTaskCategory("")
    setNewTaskEstimatedHours("")
  }

  const isTaskFormValid = () => {
    return (
      newTaskTitle.trim() &&
      newTaskDescription.trim() &&
      newTaskAssignee &&
      newTaskDeadline &&
      newTaskPriority &&
      newTaskCategory
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-gray-100 to-gray-200 relative flex flex-col">
      {/* Background Elements - Same as dashboard */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-32 left-32 w-96 h-96 bg-gradient-to-r from-black/10 to-gray-800/15 rounded-full blur-3xl" />
        <div className="absolute bottom-32 right-32 w-[500px] h-[500px] bg-gradient-to-r from-gray-900/8 to-black/12 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-gradient-to-r from-gray-600/10 to-gray-800/10 rounded-full blur-3xl" />
      </div>

      {/* Header - Fixed */}
      <header className="sticky top-0 z-50 h-14 sm:h-16 bg-white/30 backdrop-blur-md border-b border-gray-300/30 flex items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 sm:gap-4 min-w-0 flex-1">
          <Link href="/">
            <Button
              variant="ghost"
              size="sm"
              className="h-8 w-8 sm:h-10 sm:w-10 p-0 bg-white/20 backdrop-blur-sm border border-gray-300/30 hover:bg-white/40 transition-all duration-300 flex-shrink-0"
            >
              <ArrowLeft className="h-4 w-4 sm:h-5 sm:w-5 text-gray-800" />
            </Button>
          </Link>
          <div className="min-w-0 flex-1">
            <h1 className="text-base sm:text-lg lg:text-xl font-semibold text-gray-900 truncate">
              Denning vs The Republic Of Kenya
            </h1>
            <div className="flex items-center gap-2 text-caption sm:text-body text-gray-600 flex-wrap">
              <span className="bg-red-100 text-red-700 px-2 py-0.5 rounded-full text-caption font-medium flex-shrink-0">
                CON-2024-008
              </span>
              <span className="hidden sm:inline">Constitutional Petition</span>
              <span className="hidden sm:inline">•</span>
              <span className="hidden sm:inline">Filed June 15, 2024</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 sm:gap-4 flex-shrink-0">
          <Button
            variant="ghost"
            size="sm"
            className="hidden sm:flex h-8 w-8 sm:h-10 sm:w-10 p-0 bg-white/20 backdrop-blur-sm border border-gray-300/30 hover:bg-white/40 transition-all duration-300"
          >
            <Download className="h-4 w-4 sm:h-5 sm:w-5 text-gray-800" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="h-8 w-8 sm:h-10 sm:w-10 p-0 bg-white/20 backdrop-blur-sm border border-gray-300/30 hover:bg-white/40 transition-all duration-300"
          >
            <Bell className="h-4 w-4 sm:h-5 sm:w-5 text-gray-800" />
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

      {/* Main Content - Static Layout */}
      <div className="flex-1 relative z-10">
        <div className="p-4 lg:p-6 pb-8">
          {/* Dynamic Bento Grid Container */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 min-h-[calc(100vh-5rem)]">
            {/* Left Column - Documents (Top) and File Costs (Bottom) */}
            <div className="lg:col-span-3 flex flex-col gap-4 lg:gap-6">
              {/* Documents Card - Separate and Scrollable */}
              <Card className="bg-white/25 backdrop-blur-md border border-gray-300/25 shadow-xl shadow-black/10 hover:bg-white/35 transition-all duration-300 max-h-[500px] flex flex-col">
                <CardHeader className="pb-3 flex-shrink-0">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-base sm:text-lg font-medium flex items-center gap-2 sm:gap-3">
                      <FileText className="h-4 w-4 sm:h-5 sm:w-5 text-gray-700" />
                      <span className="text-gray-900">Documents</span>
                      <span className="text-caption bg-blue-100 text-blue-700 px-2 py-1 rounded-full hidden sm:inline">
                        Procedural Order
                      </span>
                    </CardTitle>
                    <Button
                      size="sm"
                      className="bg-gray-900/80 backdrop-blur-sm hover:bg-gray-900 text-white text-caption sm:text-body h-8 sm:h-9 px-3 sm:px-4 border border-gray-700/30 transition-all duration-300"
                    >
                      <Plus className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                      <span className="hidden sm:inline">Draft</span>
                      <span className="sm:hidden">+</span>
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="pt-0 flex-1 overflow-y-auto mobile-scroll">
                  <div className="space-y-3">
                    {caseDocuments.map((doc, index) => {
                      // Status configuration
                      const statusConfig: Record<DocumentStatus, { color: string; icon: any }> = {
                        filed: { color: 'bg-green-100 text-green-700', icon: CheckCircle },
                        under_review: { color: 'bg-yellow-100 text-yellow-700', icon: Clock },
                        draft: { color: 'bg-blue-100 text-blue-700', icon: Edit },
                        completed: { color: 'bg-emerald-100 text-emerald-700', icon: CheckSquare },
                        not_started: { color: 'bg-gray-100 text-gray-700', icon: Timer }
                      }
                      
                      const StatusIcon = statusConfig[doc.status as DocumentStatus]?.icon || FileText
                      return (
                        <Link href={`/document/${doc.id}`} key={doc.id}>
                          <div
                            className={`document-item relative p-2 rounded-lg bg-white/20 backdrop-blur-sm border border-gray-200/30 hover:bg-white/30 transition-all duration-200 cursor-pointer group border-l-4 ${URGENCY_COLORS[doc.urgency as Urgency]} hover:scale-[1.02] hover:shadow-lg`}
                          >
                            {/* Document Header */}
                            <div className="flex items-start justify-between mb-1">
                              <div className="flex items-center gap-2 flex-wrap">
                                <div className="flex items-center justify-center w-5 h-5 sm:w-6 sm:h-6 bg-white/30 rounded-full flex-shrink-0">
                                  <span className="text-caption font-bold text-gray-700">{doc.order}</span>
                                </div>
                                <span
                                  className={`text-caption px-2 py-0.5 rounded-full font-medium ${statusConfig[doc.status as DocumentStatus]?.color}`}
                                >
                                  {doc.status.replace("_", " ")}
                                </span>
                                {doc.aiGenerated && (
                                  <div title="AI Generated"><Brain className="h-3 w-3 text-purple-600 flex-shrink-0" /></div>
                                )}
                              </div>
                              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  className="h-6 w-6 p-0 bg-white/30 hover:bg-white/50 touch-target"
                                  onClick={(e) => e.stopPropagation()}
                                >
                                  <Eye className="h-3 w-3 text-gray-600" />
                                </Button>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  className="h-6 w-6 p-0 bg-white/30 hover:bg-white/50 touch-target"
                                  onClick={(e) => e.stopPropagation()}
                                >
                                  <Edit className="h-3 w-3 text-gray-600" />
                                </Button>
                              </div>
                            </div>

                            {/* Document Details */}
                            <div className="text-body md:text-base font-semibold text-gray-800 mb-0.5">{doc.name}</div>
                            <div className="text-caption md:text-body text-gray-600 mb-0.5 line-clamp-1">
                              {doc.description}
                            </div>

                            {/* Document Meta */}
                            <div className="flex items-center justify-between text-caption md:text-body text-gray-600 mb-1">
                              <div className="flex items-center gap-2"></div>
                            </div>

                            {/* Next Action */}
                            <div className="pt-2 border-t border-gray-200/30">
                              <div className="text-caption">
                                <span className="text-gray-500">Next: </span>
                                <span className="text-gray-700 font-medium">{doc.nextAction}</span>
                              </div>
                            </div>

                            {/* Navigation Indicator */}
                            <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                              <ArrowRight className="h-4 w-4 text-gray-400" />
                            </div>
                          </div>
                        </Link>
                      )
                    })}
                  </div>
                </CardContent>
              </Card>

              {/* File Costs Card - Separate and Scrollable */}
              <Card className="bg-white/25 backdrop-blur-md border border-gray-300/25 shadow-xl shadow-black/10 hover:bg-white/35 transition-all duration-300 max-h-[424px] flex flex-col">
                <CardHeader className="pb-3 flex-shrink-0">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-base sm:text-lg font-medium flex items-center gap-2 sm:gap-3">
                      <DollarSign className="h-4 w-4 sm:h-5 sm:w-5 text-gray-700" />
                      <span className="text-gray-900">File Costs</span>
                    </CardTitle>
                    <div className="text-right">
                      <div className="text-body sm:text-base font-semibold text-gray-900">
                        KSh {totalCosts.toLocaleString()}
                      </div>
                      <div className="text-caption text-green-600">KSh {paidCosts.toLocaleString()} paid</div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-0 flex-1 overflow-y-auto mobile-scroll">
                  <div className="space-y-3 sm:space-y-4">
                    {fileCosts.map((category, index) => (
                      <div key={index} className="space-y-2">
                        <div className="text-body md:text-base font-semibold text-gray-800">{category.category}</div>
                        {category.items.map((item, itemIndex) => (
                          <div
                            key={itemIndex}
                            className="flex items-center justify-between p-2 sm:p-3 bg-white/20 rounded-lg"
                          >
                            <div className="flex-1 min-w-0">
                              <div className="text-caption md:text-body font-medium text-gray-800 truncate">
                                {item.description}
                              </div>
                              <div className="text-caption text-gray-600 mt-0.5">{item.date}</div>
                            </div>
                            <div className="text-right ml-2 flex-shrink-0">
                              <div className="text-body md:text-base font-semibold text-gray-900">
                                KSh {item.amount.toLocaleString()}
                              </div>
                              <div
                                className={`text-caption px-2 py-0.5 rounded-full ${
                                  item.status === "paid"
                                    ? "bg-green-100 text-green-700"
                                    : item.status === "invoiced"
                                      ? "bg-blue-100 text-blue-700"
                                      : "bg-orange-100 text-orange-700"
                                }`}
                              >
                                {item.status}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Center Column - AI Chat Playground */}
            <div className="lg:col-span-6 flex flex-col gap-4 lg:gap-6">
              {/* AI Chat Interface Card with Integrated Quick Actions */}
              <Card className="bg-white/25 backdrop-blur-md border border-gray-300/25 shadow-xl shadow-black/10 hover:bg-white/35 transition-all duration-300 min-h-[600px] max-h-[800px] flex flex-col relative">
                <CardHeader className="pb-3 flex-shrink-0">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-base sm:text-lg font-medium flex items-center gap-2 sm:gap-3">
                      <Brain className="h-4 w-4 sm:h-5 sm:w-5 text-blue-600" />
                      <span className="text-gray-900">AI Legal Assistant</span>
                      <span className="text-caption bg-blue-100 text-blue-700 px-2 py-1 rounded-full hidden sm:inline">
                        Constitutional Law
                      </span>
                    </CardTitle>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => setShowQuickActions(!showQuickActions)}
                      className="bg-white/20 backdrop-blur-sm hover:bg-white/40 border-gray-300/30"
                    >
                      <Zap className="h-4 w-4 mr-2" />
                      <span className="hidden sm:inline">Quick Actions</span>
                      <span className="sm:hidden">Actions</span>
                    </Button>
                  </div>
                  
                  {/* Quick Actions Overlay */}
                  {showQuickActions && (
                    <div className="absolute top-full left-0 right-0 z-10 mt-2 bg-white/90 backdrop-blur-md border border-gray-300/50 rounded-lg shadow-xl p-4">
                      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3">
                        {quickActions.map((action) => {
                          const Icon = action.icon
                          return (
                            <Button
                              key={action.id}
                              variant="outline"
                              className="h-16 sm:h-20 flex flex-col items-center justify-center gap-1 sm:gap-2 bg-white/40 backdrop-blur-sm border border-gray-300/30 hover:bg-white/60 transition-all duration-300"
                              onClick={() => setShowQuickActions(false)}
                            >
                              <Icon className="h-4 w-4 sm:h-5 sm:w-5 text-gray-700" />
                              <span className="text-caption font-medium text-gray-800 text-center leading-tight">
                                {action.label}
                              </span>
                            </Button>
                          )
                        })}
                      </div>
                    </div>
                  )}
                </CardHeader>
                <CardContent className="pt-0 flex-1 flex flex-col min-h-0">
                  {/* Chat Messages */}
                  <div className="flex-1 overflow-y-auto space-y-3 mb-4 mobile-scroll">
                    <div className="bg-blue-50/80 backdrop-blur-sm rounded-lg p-3 border border-blue-200/30">
                      <div className="flex items-center gap-2 mb-2">
                        <Brain className="h-4 w-4 text-blue-600" />
                        <span className="text-body md:text-base font-semibold text-blue-800">AI Assistant</span>
                      </div>
                      <div className="text-body md:text-base text-gray-700">
                        I'm ready to help with your constitutional petition. I can assist with:
                        <ul className="mt-1 space-y-1 text-caption md:text-body">
                          <li>• Drafting legal documents</li>
                          <li>• Analyzing respondent arguments</li>
                          <li>• Finding relevant case law</li>
                          <li>• Suggesting legal strategies</li>
                        </ul>
                      </div>
                    </div>

                    <div className="bg-gray-50/80 backdrop-blur-sm rounded-lg p-3 border border-gray-200/30">
                      <div className="flex items-center gap-2 mb-2">
                        <User className="h-4 w-4 text-gray-600" />
                        <span className="text-body md:text-base font-semibold text-gray-800">You</span>
                      </div>
                      <div className="text-body md:text-base text-gray-700">
                        Help me analyze the respondent's arguments
                      </div>
                    </div>

                    <div className="bg-blue-50/80 backdrop-blur-sm rounded-lg p-3 border border-blue-200/30">
                      <div className="flex items-center gap-2 mb-2">
                        <Brain className="h-4 w-4 text-blue-600" />
                        <span className="text-body md:text-base font-semibold text-blue-800">AI Assistant</span>
                      </div>
                      <div className="text-body md:text-base text-gray-700">
                        Based on the respondent's response, their proportionality analysis appears weak in several
                        areas:
                        <div className="mt-1 space-y-2 text-caption md:text-body">
                          <div className="font-medium">Key weaknesses:</div>
                          <div>
                            1. <strong>Rational Connection:</strong> They fail to establish clear link between Public
                            Order Act restrictions and legitimate government objective
                          </div>
                          <div>
                            2. <strong>Minimal Impairment:</strong> No evidence that less restrictive means were
                            considered
                          </div>
                          <div>
                            3. <strong>Proportional Effects:</strong> Insufficient balancing of rights vs. state
                            interests
                          </div>
                        </div>
                        <div className="mt-2 p-2 bg-yellow-50/80 rounded border border-yellow-200/30">
                          <div className="text-caption md:text-body font-medium text-yellow-800">💡 Strategy Suggestion:</div>
                          <div className="text-caption md:text-body text-yellow-700 mt-1">
                            Focus your reply on the <em>Oakes test</em> framework from Canadian jurisprudence, which our
                            courts have adopted. Cite <em>Muruatetu v Republic</em> for strict scrutiny standard.
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Chat Input */}
                  <div className="flex-shrink-0 flex gap-2">
                    <Input
                      placeholder="Ask me anything about this case..."
                      className="flex-1 bg-white/30 backdrop-blur-sm border border-gray-300/30 focus:bg-white/50 text-body"
                    />
                    <Button
                      size="default"
                      className="bg-blue-600 hover:bg-blue-700 text-white px-3 sm:px-4 touch-target"
                    >
                      <Send className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right Column - Timeline, Tasks & Notes */}
            <div className="lg:col-span-3 flex flex-col gap-4 lg:gap-6">
              {/* Timeline Card - Separate and Scrollable */}
              <Card className="bg-white/25 backdrop-blur-md border border-gray-300/25 shadow-xl shadow-black/10 hover:bg-white/35 transition-all duration-300 max-h-[280px] flex flex-col">
                <CardHeader className="pb-3 flex-shrink-0">
                  <CardTitle className="text-base sm:text-lg font-medium flex items-center gap-2 sm:gap-3">
                    <Activity className="h-4 w-4 sm:h-5 sm:w-5 text-gray-700" />
                    <span className="text-gray-900">Timeline</span>
                    <div title="Critical Deadlines"><AlertTriangle className="h-3 w-3 sm:h-4 sm:w-4 text-red-600" /></div>
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-0 flex-1 overflow-y-auto mobile-scroll">
                  <div className="space-y-3">
                    {timelineEvents.map((event, index) => (
                      <div
                        key={event.id}
                        className={`timeline-item relative p-2 rounded-lg bg-white/20 backdrop-blur-sm border border-gray-200/30 hover:bg-white/30 transition-all duration-200 border-l-4 ${
                          event.status === "completed"
                            ? "border-l-green-500"
                            : event.priority === "critical"
                              ? "border-l-red-500"
                              : event.priority === "high"
                                ? "border-l-orange-500"
                                : "border-l-blue-500"
                        }`}
                      >
                        <div className="flex items-start justify-between mb-1">
                          <div className="flex items-center gap-2">
                            {event.milestone && <Flag className="h-3 w-3 text-red-600 flex-shrink-0" />}
                            <span
                              className={`text-caption px-2 py-0.5 rounded-full font-medium ${
                                event.status === "completed"
                                  ? "bg-green-100 text-green-700"
                                  : event.status === "pending"
                                    ? "bg-orange-100 text-orange-700"
                                    : "bg-blue-100 text-blue-700"
                              }`}
                            >
                              {event.status}
                            </span>
                          </div>
                          <span className="text-caption md:text-body text-gray-500 flex-shrink-0">{event.date}</span>
                        </div>

                        <div className="text-body md:text-base font-semibold text-gray-800 mb-0.5">{event.title}</div>
                        <div className="text-caption md:text-body text-gray-600 mb-0.5 line-clamp-1">{event.description}</div>

                        {/* Removed the documents section */}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Tasks Card - Separate and Scrollable */}
              <Card className="bg-white/25 backdrop-blur-md border border-gray-300/25 shadow-xl shadow-black/10 hover:bg-white/35 transition-all duration-300 max-h-[300px] flex flex-col">
                <CardHeader className="pb-3 flex-shrink-0">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-base sm:text-lg font-medium flex items-center gap-2 sm:gap-3">
                      <CheckSquare className="h-4 w-4 sm:h-5 sm:w-5 text-gray-700" />
                      <span className="text-gray-900">Tasks</span>
                    </CardTitle>
                    <Button
                      size="sm"
                      onClick={() => setShowTasksPopup(true)}
                      className="bg-gray-900/80 backdrop-blur-sm hover:bg-gray-900 text-white text-caption h-8 px-3 touch-target"
                    >
                      <Plus className="h-3 w-3 mr-1" />
                      <span className="hidden sm:inline">Add</span>
                      <span className="sm:hidden">+</span>
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="pt-0 flex-1 overflow-y-auto mobile-scroll">
                  <div className="space-y-3">
                    {tasks.map((task) => (
                      <div
                        key={task.id}
                        className={`task-item relative p-2 rounded-lg bg-white/20 backdrop-blur-sm border border-gray-200/30 hover:bg-white/30 transition-all duration-200 border-l-4 ${
                          task.priority === "critical"
                            ? "border-l-red-500"
                            : task.priority === "urgent"
                              ? "border-l-orange-500"
                              : "border-l-yellow-500"
                        }`}
                      >
                        <div className="flex items-start justify-between mb-1">
                          <span
                            className={`text-caption px-2 py-0.5 rounded-full font-medium ${
                              task.status === "in_progress"
                                ? "bg-blue-100 text-blue-700"
                                : task.status === "pending"
                                  ? "bg-orange-100 text-orange-700"
                                  : "bg-gray-100 text-gray-700"
                            }`}
                          >
                            {task.status.replace("_", " ")}
                          </span>
                          <span className="text-caption md:text-body text-gray-500 flex-shrink-0">{task.deadline}</span>
                        </div>

                        <div className="text-body md:text-base font-semibold text-gray-800 mb-0.5">{task.title}</div>
                        <div className="text-caption md:text-body text-gray-600 mb-0.5 line-clamp-2">{task.description}</div>

                        <div className="flex items-center justify-between text-caption md:text-body text-gray-600 mt-1">
                          <span className="truncate">{task.assignee}</span>
                          <span className="flex-shrink-0">{task.estimatedHours}h</span>
                        </div>

                        <div className="flex items-center justify-end text-caption md:text-body"></div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Notes Card - Separate and Scrollable */}
              <Card className="bg-white/25 backdrop-blur-md border border-gray-300/25 shadow-xl shadow-black/10 hover:bg-white/35 transition-all duration-300 max-h-[320px] flex flex-col">
                <CardHeader className="pb-3 flex-shrink-0">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-base sm:text-lg font-medium flex items-center gap-2 sm:gap-3">
                      <StickyNote className="h-4 w-4 sm:h-5 sm:w-5 text-gray-700" />
                      <span className="text-gray-900">Notes</span>
                    </CardTitle>
                    <Button
                      size="sm"
                      onClick={() => setShowNotesPopup(true)}
                      className="bg-gray-900/80 backdrop-blur-sm hover:bg-gray-900 text-white text-caption h-8 px-3 touch-target"
                    >
                      <Plus className="h-3 w-3 mr-1" />
                      <span className="hidden sm:inline">Add</span>
                      <span className="sm:hidden">+</span>
                    </Button>
                  </div>
                </CardHeader>
                <CardContent
                  className="pt-0 flex-1 overflow-y-auto mobile-scroll cursor-pointer hover:bg-white/10 transition-all duration-200 rounded-b-lg"
                  onClick={() => setShowNotesDisplayPopup(true)}
                >
                  <div className="space-y-3">
                    {notes.map((note) => (
                      <div
                        key={note.id}
                        className={`note-item relative p-3 rounded-lg bg-white/20 backdrop-blur-sm border border-gray-200/30 hover:bg-white/30 transition-all duration-200 border-l-4 ${
                          note.priority === "critical"
                            ? "border-l-red-500"
                            : note.priority === "high"
                              ? "border-l-orange-500"
                              : "border-l-blue-500"
                        }`}
                      >
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <span
                              className={`text-caption px-2 py-0.5 rounded-full font-medium ${
                                note.type === "client_meeting"
                                  ? "bg-blue-100 text-blue-700"
                                  : note.type === "court_hearing"
                                    ? "bg-red-100 text-red-700"
                                    : note.type === "research"
                                      ? "bg-purple-100 text-purple-700"
                                      : note.type === "general"
                                        ? "bg-gray-100 text-gray-700"
                                        : "bg-green-100 text-green-700"
                              }`}
                            >
                              {note.type.replace("_", " ")}
                            </span>
                          </div>
                          <span className="text-caption md:text-body text-gray-500 flex-shrink-0">{note.date}</span>
                        </div>

                        <div className="text-body md:text-base font-semibold text-gray-800 mb-1">{note.title}</div>
                        <div className="text-caption md:text-body text-gray-600 mb-1 line-clamp-3">{note.content}</div>

                        <div className="flex items-center justify-between text-caption md:text-body mt-1">
                          <span className="text-gray-500 truncate">{note.author}</span>
                          <div className="flex gap-1 flex-shrink-0">
                            {note.tags.slice(0, 2).map((tag) => (
                              <span key={tag} className="bg-gray-100/50 text-gray-600 px-1.5 py-0.5 rounded text-caption">
                                #{tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 text-center text-body text-gray-500 opacity-75">Click to view all notes</div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>

      {/* Notes Popup Modal */}
      {showNotesPopup && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center">
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" onClick={handleCloseNotesPopup} />

          {/* Modal */}
          <div className="relative bg-white rounded-lg shadow-2xl w-full max-w-md mx-4 border border-gray-200">
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">Notes</h3>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleCloseNotesPopup}
                className="h-8 w-8 p-0 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
              >
                <X className="h-4 w-4 text-gray-600" />
              </Button>
            </div>

            {/* Content */}
            <div className="p-4 space-y-4">
              {/* Session Input */}
              <div>
                <Input
                  placeholder="Session"
                  value={newNoteSession}
                  onChange={(e) => setNewNoteSession(e.target.value)}
                  className="w-full border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                />
              </div>

              {/* Notes Textarea */}
              <div>
                <Textarea
                  placeholder="Notes"
                  value={newNoteContent}
                  onChange={(e) => setNewNoteContent(e.target.value)}
                  rows={8}
                  className="w-full border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 resize-none"
                />
              </div>

              {/* Submit Button */}
              <div className="flex justify-end">
                <Button
                  onClick={handleSaveNote}
                  disabled={!newNoteSession.trim() || !newNoteContent.trim()}
                  className="bg-gray-900 hover:bg-gray-800 text-white px-4 py-2 rounded-md disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                >
                  <ArrowRight className="h-4 w-4" />
                  Save Note
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tasks Popup Modal */}
      {showTasksPopup && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center">
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" onClick={handleCloseTasksPopup} />

          {/* Modal */}
          <div className="relative bg-white rounded-lg shadow-2xl w-full max-w-lg mx-4 border border-gray-200 max-h-[90vh] overflow-y-auto">
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-gray-200 sticky top-0 bg-white">
              <h3 className="text-lg font-semibold text-gray-900">Add Task</h3>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleCloseTasksPopup}
                className="h-8 w-8 p-0 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
              >
                <X className="h-4 w-4 text-gray-600" />
              </Button>
            </div>

            {/* Content */}
            <div className="p-4 space-y-4">
              {/* Task Title */}
              <div>
                <label className="block text-body font-medium text-gray-700 mb-1">Task Title</label>
                <Input
                  placeholder="Enter task title"
                  value={newTaskTitle}
                  onChange={(e) => setNewTaskTitle(e.target.value)}
                  className="w-full border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                />
              </div>

              {/* Task Description */}
              <div>
                <label className="block text-body font-medium text-gray-700 mb-1">Description</label>
                <Textarea
                  placeholder="Enter task description"
                  value={newTaskDescription}
                  onChange={(e) => setNewTaskDescription(e.target.value)}
                  rows={3}
                  className="w-full border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 resize-none"
                />
              </div>

              {/* Two Column Layout for Selects */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Assign To */}
                <div>
                  <label className="block text-body font-medium text-gray-700 mb-1">Assign To</label>
                  <Select value={newTaskAssignee} onValueChange={setNewTaskAssignee}>
                    <SelectTrigger className="w-full border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500">
                      <SelectValue placeholder="Select assignee" />
                    </SelectTrigger>
                    <SelectContent>
                      {teamMembers.map((member) => (
                        <SelectItem key={member.id} value={member.id}>
                          <div className="flex items-center gap-2">
                            <div className="w-6 h-6 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white text-caption font-medium">
                              {member.avatar}
                            </div>
                            <div>
                              <div className="font-medium">{member.name}</div>
                              <div className="text-caption text-gray-500">{member.role}</div>
                            </div>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Priority */}
                <div>
                  <label className="block text-body font-medium text-gray-700 mb-1">Priority</label>
                  <Select value={newTaskPriority} onValueChange={setNewTaskPriority}>
                    <SelectTrigger className="w-full border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500">
                      <SelectValue placeholder="Select priority" />
                    </SelectTrigger>
                    <SelectContent>
                      {priorityLevels.map((priority) => (
                        <SelectItem key={priority.value} value={priority.value}>
                          <div className="flex items-center gap-2">
                            <div className={`w-3 h-3 rounded-full ${priority.color.replace("text-", "bg-")}`} />
                            <span className={priority.color}>{priority.label}</span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Second Row of Selects */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Category */}
                <div>
                  <label className="block text-body font-medium text-gray-700 mb-1">Category</label>
                  <Select value={newTaskCategory} onValueChange={setNewTaskCategory}>
                    <SelectTrigger className="w-full border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500">
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      {taskCategories.map((category) => (
                        <SelectItem key={category} value={category}>
                          {category}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Estimated Hours */}
                <div>
                  <label className="block text-body font-medium text-gray-700 mb-1">Estimated Hours</label>
                  <Input
                    type="number"
                    placeholder="Hours"
                    value={newTaskEstimatedHours}
                    onChange={(e) => setNewTaskEstimatedHours(e.target.value)}
                    min="1"
                    max="100"
                    className="w-full border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  />
                </div>
              </div>

              {/* Deadline */}
              <div>
                <label className="block text-body font-medium text-gray-700 mb-1">Deadline</label>
                <Input
                  type="date"
                  value={newTaskDeadline}
                  onChange={(e) => setNewTaskDeadline(e.target.value)}
                  min={new Date().toISOString().split("T")[0]}
                  className="w-full border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                />
              </div>

              {/* Submit Button */}
              <div className="flex justify-end pt-2">
                <Button
                  onClick={handleSaveTask}
                  disabled={!isTaskFormValid()}
                  className="bg-gray-900 hover:bg-gray-800 text-white px-6 py-2 rounded-md disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                >
                  <ArrowRight className="h-4 w-4" />
                  Create Task
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Notes Display Popup Modal */}
      {showNotesDisplayPopup && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/20 backdrop-blur-sm"
            onClick={() => setShowNotesDisplayPopup(false)}
          />

          {/* Modal */}
          <div className="relative bg-white rounded-lg shadow-2xl w-full max-w-4xl mx-4 border border-gray-200 max-h-[90vh] overflow-hidden flex flex-col">
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200 flex-shrink-0">
              <div className="flex items-center gap-3">
                <StickyNote className="h-6 w-6 text-gray-700" />
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">Case Notes</h3>
                  <p className="text-body text-gray-600">Denning vs The Republic Of Kenya</p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowNotesDisplayPopup(false)}
                className="h-10 w-10 p-0 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
              >
                <X className="h-5 w-5 text-gray-600" />
              </Button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6">
              <div className="space-y-6">
                {notes.length === 0 ? (
                  <div className="text-center py-12">
                    <StickyNote className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-500 text-lg">No notes available</p>
                    <p className="text-gray-400 text-body">Add your first note to get started</p>
                  </div>
                ) : (
                  notes.map((note) => (
                    <div
                      key={note.id}
                      className={`bg-white rounded-lg border-2 shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden ${
                        note.priority === "critical"
                          ? "border-l-red-500 border-l-4"
                          : note.priority === "high"
                            ? "border-l-orange-500 border-l-4"
                            : "border-l-blue-500 border-l-4"
                      }`}
                    >
                      {/* Note Header */}
                      <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex items-center gap-3">
                            <span
                              className={`px-3 py-1 rounded-full text-body font-medium ${
                                note.type === "client_meeting"
                                  ? "bg-blue-100 text-blue-700"
                                  : note.type === "court_hearing"
                                    ? "bg-red-100 text-red-700"
                                    : note.type === "research"
                                      ? "bg-purple-100 text-purple-700"
                                      : note.type === "general"
                                        ? "bg-gray-100 text-gray-700"
                                        : "bg-green-100 text-green-700"
                              }`}
                            >
                              {note.type.replace("_", " ").toUpperCase()}
                            </span>
                            <span
                              className={`px-2 py-1 rounded text-caption font-medium ${
                                note.priority === "critical"
                                  ? "bg-red-100 text-red-700"
                                  : note.priority === "high"
                                    ? "bg-orange-100 text-orange-700"
                                    : "bg-blue-100 text-blue-700"
                              }`}
                            >
                              {note.priority.toUpperCase()}
                            </span>
                          </div>
                          <div className="text-right">
                            <div className="text-body font-medium text-gray-900">{note.date}</div>
                            <div className="text-caption text-gray-500">by {note.author}</div>
                          </div>
                        </div>
                        <h4 className="text-lg font-semibold text-gray-900">{note.title}</h4>
                      </div>

                      {/* Note Content */}
                      <div className="px-6 py-4">
                        <div className="text-gray-700 leading-relaxed whitespace-pre-wrap mb-3">{note.content}</div>

                        {/* Tags */}
                        {note.tags && note.tags.length > 0 && (
                          <div className="flex flex-wrap gap-2 mt-2">
                            {note.tags.map((tag) => (
                              <span
                                key={tag}
                                className="bg-gray-100 text-gray-600 px-2 py-1 rounded-full text-caption font-medium"
                              >
                                #{tag}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between p-6 border-t border-gray-200 bg-gray-50 flex-shrink-0">
              <div className="text-body text-gray-600">
                {notes.length} {notes.length === 1 ? "note" : "notes"} total
              </div>
              <Button
                onClick={() => {
                  setShowNotesDisplayPopup(false)
                  setShowNotesPopup(true)
                }}
                className="bg-gray-900 hover:bg-gray-800 text-white px-4 py-2 rounded-md flex items-center gap-2"
              >
                <Plus className="h-4 w-4" />
                Add New Note
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
