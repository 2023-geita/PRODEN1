"use client"

import type React from "react"

import {
  ArrowLeft,
  Bell,
  User,
  CheckSquare,
  Calendar,
  Clock,
  UserPlus,
  MessageSquare,
  Paperclip,
  FileText,
  Edit,
  Trash2,
  X,
  Send,
  AlertTriangle,
  Eye,
  Download,
  Upload,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"

// Sample task data (same as in tasks/page.tsx for consistency)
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
      {
        id: "C002",
        author: "L. Njoroge",
        content: "Please ensure all exhibits are properly indexed.",
        timestamp: "2024-07-11 15:00",
        type: "comment",
      },
    ],
    attachments: [
      {
        id: "A001",
        name: "Witness Statement - Jane Doe.pdf",
        type: "pdf",
        size: "1.2MB",
        uploadedBy: "J. Mwangi",
        uploadedDate: "2024-07-10",
      },
      {
        id: "A002",
        name: "Property Records.zip",
        type: "zip",
        size: "5.8MB",
        uploadedBy: "J. Mwangi",
        uploadedDate: "2024-07-09",
      },
    ],
    timeline: [
      {
        id: "T001",
        type: "status_change",
        description: "Status changed to 'Overdue'",
        timestamp: "2024-07-10 09:00",
        actor: "System",
      },
      {
        id: "T002",
        type: "comment_added",
        description: "Comment added by J. Mwangi",
        timestamp: "2024-07-11 14:30",
        actor: "J. Mwangi",
      },
      {
        id: "T003",
        type: "task_assigned",
        description: "Task assigned to J. Mwangi by L. Njoroge",
        timestamp: "2024-07-01 10:00",
        actor: "L. Njoroge",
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
        id: "C003",
        author: "A. Kimani",
        content: "Liability clauses reviewed, working on payment terms",
        timestamp: "2024-07-12 10:15",
        type: "progress",
      },
    ],
    attachments: [],
    timeline: [
      {
        id: "T004",
        type: "status_change",
        description: "Status changed to 'In Progress'",
        timestamp: "2024-07-06 09:00",
        actor: "A. Kimani",
      },
      {
        id: "T005",
        type: "task_assigned",
        description: "Task assigned to A. Kimani by D. Waweru",
        timestamp: "2024-07-05 11:00",
        actor: "D. Waweru",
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
    attachments: [],
    timeline: [
      {
        id: "T006",
        type: "status_change",
        description: "Status changed to 'In Progress'",
        timestamp: "2024-07-09 09:00",
        actor: "M. Wanjiku",
      },
      {
        id: "T007",
        type: "task_assigned",
        description: "Task assigned to M. Wanjiku by L. Njoroge",
        timestamp: "2024-07-08 10:00",
        actor: "L. Njoroge",
      },
    ],
  },
]

// Team members (same as in tasks/page.tsx)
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

const currentUser = teamMembers.find((member) => member.currentUser) || teamMembers[0]

const priorityLevels = [
  { value: "critical", label: "Critical", color: "bg-red-100 text-red-700" },
  { value: "high", label: "High", color: "bg-orange-100 text-orange-700" },
  { value: "medium", label: "Medium", color: "bg-yellow-100 text-yellow-700" },
  { value: "low", label: "Low", color: "bg-blue-100 text-blue-700" },
]

const urgencyLevels = [
  { value: "critical", label: "Critical", color: "bg-red-100 text-red-700" },
  { value: "urgent", label: "Urgent", color: "bg-orange-100 text-orange-700" },
  { value: "attention", label: "Attention", color: "bg-yellow-100 text-yellow-700" },
  { value: "planned", label: "Planned", color: "bg-blue-100 text-blue-700" },
]

const statusLevels = [
  { value: "pending", label: "Pending", color: "bg-gray-100 text-gray-700" },
  { value: "in_progress", label: "In Progress", color: "bg-blue-100 text-blue-700" },
  { value: "pending_review", label: "Pending Review", color: "bg-yellow-100 text-yellow-700" },
  { value: "completed", label: "Completed", color: "bg-green-100 text-green-700" },
  { value: "overdue", label: "Overdue", color: "bg-red-100 text-red-700" },
]

interface AssignTaskModalProps {
  task: (typeof tasks)[0] | null
  onClose: () => void
  onAssign: (taskId: string, assignedTo: string, deadline: string, priority: string) => void
}

const AssignTaskModal: React.FC<AssignTaskModalProps> = ({ task, onClose, onAssign }) => {
  const [assignedTo, setAssignedTo] = useState(task?.assignedTo || "")
  const [deadline, setDeadline] = useState(task?.deadline || "")
  const [priority, setPriority] = useState(task?.priority || "")

  useEffect(() => {
    if (task) {
      setAssignedTo(task.assignedTo)
      setDeadline(task.deadline)
      setPriority(task.priority)
    }
  }, [task])

  const handleAssign = () => {
    if (task && assignedTo && deadline && priority) {
      onAssign(task.id, assignedTo, deadline, priority)
      onClose()
    }
  }

  if (!task) return null

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-lg shadow-2xl w-full max-w-md mx-auto border border-gray-200 max-h-[90vh] overflow-y-auto">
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

        <div className="p-4 space-y-4">
          <div>
            <h4 className="font-medium text-gray-900 mb-2">{task.title}</h4>
            <p className="text-body text-gray-600">
              {task.fileCode} - {task.fileName}
            </p>
          </div>

          <div>
            <label className="block text-body font-medium text-gray-700 mb-1">Assign To</label>
            <Select value={assignedTo} onValueChange={setAssignedTo}>
              <SelectTrigger>
                <SelectValue placeholder="Select team member" />
              </SelectTrigger>
              <SelectContent>
                {teamMembers
                  .filter((member) => member.id !== currentUser.id) // Exclude current user
                  .map((member) => (
                    <SelectItem key={member.id} value={member.name}>
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white text-caption font-medium">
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

          <div>
            <label className="block text-body font-medium text-gray-700 mb-1">Deadline</label>
            <Input
              type="date"
              value={deadline}
              onChange={(e) => setDeadline(e.target.value)}
              min={new Date().toISOString().split("T")[0]}
              className="w-full"
            />
          </div>

          <div>
            <label className="block text-body font-medium text-gray-700 mb-1">Priority</label>
            <Select value={priority} onValueChange={setPriority}>
              <SelectTrigger>
                <SelectValue placeholder="Select priority" />
              </SelectTrigger>
              <SelectContent>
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

          <div className="flex justify-end gap-2 pt-2">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button
              onClick={handleAssign}
              disabled={!assignedTo || !deadline || !priority}
              className="bg-gray-900 hover:bg-gray-800 text-white"
            >
              Assign Task
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function TaskDetailPage() {
  const { id } = useParams<{ id: string }>()
  const router = useRouter()
  const task = tasks.find((t) => t.id === id)

  const [newComment, setNewComment] = useState("")
  const [showAssignModal, setShowAssignModal] = useState(false)
  const [currentTask, setCurrentTask] = useState(task) // Use state to manage task data for updates

  useEffect(() => {
    setCurrentTask(task)
  }, [task])

  if (!currentTask) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-6 bg-gradient-to-br from-white via-gray-100 to-gray-200">
        <Card className="border border-red-200 bg-red-50 text-red-800 p-8">
          <CardTitle className="mb-2">Task not found</CardTitle>
          <p className="text-body">No task exists for ID “{id}”.</p>
          <Button className="mt-6" onClick={() => router.push("/tasks")}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to tasks
          </Button>
        </Card>
      </div>
    )
  }

  const handleAddComment = () => {
    if (newComment.trim()) {
      const commentToAdd = {
        id: `C${currentTask.comments.length + 1}`,
        author: currentUser.fullName,
        content: newComment,
        timestamp: new Date().toISOString(),
        type: "comment",
      }
      setCurrentTask((prevTask) => ({
        ...prevTask!,
        comments: [...prevTask!.comments, commentToAdd],
        timeline: [
          ...prevTask!.timeline,
          {
            id: `T${prevTask!.timeline.length + 1}`,
            type: "comment_added",
            description: `Comment added by ${currentUser.fullName}`,
            timestamp: new Date().toISOString(),
            actor: currentUser.fullName,
          },
        ],
      }))
      setNewComment("")
    }
  }

  const handleAssignTask = (taskId: string, assignedToName: string, deadlineDate: string, taskPriority: string) => {
    const assignedToMember = teamMembers.find((member) => member.name === assignedToName)
    if (assignedToMember) {
      setCurrentTask((prevTask) => ({
        ...prevTask!,
        assignedTo: assignedToName,
        assignedToFull: assignedToMember.fullName,
        deadline: deadlineDate,
        priority: taskPriority,
        assignmentDate: new Date().toISOString(),
        timeline: [
          ...prevTask!.timeline,
          {
            id: `T${prevTask!.timeline.length + 1}`,
            type: "task_reassigned",
            description: `Task reassigned to ${assignedToMember.fullName} by ${currentUser.fullName}`,
            timestamp: new Date().toISOString(),
            actor: currentUser.fullName,
          },
        ],
      }))
      alert(
        `Task ${taskId} reassigned to ${assignedToMember.fullName} with deadline ${deadlineDate} and priority ${taskPriority}!`,
      )
    }
  }

  const handleUpdateStatus = (newStatus: string) => {
    setCurrentTask((prevTask) => ({
      ...prevTask!,
      status: newStatus,
      timeline: [
        ...prevTask!.timeline,
        {
          id: `T${prevTask!.timeline.length + 1}`,
          type: "status_change",
          description: `Status changed to '${newStatus}' by ${currentUser.fullName}`,
          timestamp: new Date().toISOString(),
          actor: currentUser.fullName,
        },
      ],
    }))
    alert(`Task status updated to ${newStatus}!`)
  }

  const getStatusColor = (status: string) => {
    return statusLevels.find((s) => s.value === status)?.color || "bg-gray-100 text-gray-700"
  }

  const getPriorityColor = (priority: string) => {
    return priorityLevels.find((p) => p.value === priority)?.color || "bg-gray-100 text-gray-700"
  }

  const getUrgencyColor = (urgency: string) => {
    return urgencyLevels.find((u) => u.value === urgency)?.color || "bg-gray-100 text-gray-700"
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-gray-100 to-gray-200 relative flex flex-col">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-32 left-32 w-96 h-96 bg-gradient-to-r from-black/10 to-gray-800/15 rounded-full blur-3xl" />
        <div className="absolute bottom-32 right-32 w-[500px] h-[500px] bg-gradient-to-r from-gray-900/8 to-black/12 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-gradient-to-r from-gray-600/10 to-gray-800/10 rounded-full blur-3xl" />
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 h-14 sm:h-16 bg-white/30 backdrop-blur-md border-b border-gray-300/30 flex items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 sm:gap-4 min-w-0 flex-1">
          <Link href="/tasks">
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
              {currentTask.title}
            </h1>
            <div className="flex items-center gap-2 text-caption sm:text-body text-gray-600 flex-wrap">
              <span className="bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full text-caption font-medium flex-shrink-0">
                Task ID: {currentTask.id}
              </span>
              <span className="hidden sm:inline">File: {currentTask.fileName}</span>
              <span className="hidden sm:inline">•</span>
              <span className="hidden md:inline">Assigned to {currentTask.assignedToFull}</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 sm:gap-4 flex-shrink-0">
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

      {/* Main Content */}
      <div className="flex-1 relative z-10 overflow-y-auto">
        <div className="p-4 lg:p-6 pb-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column: Task Details & Description */}
          <div className="lg:col-span-2 space-y-6">
            {/* Task Overview Card */}
            <Card className="bg-white/25 backdrop-blur-md border border-gray-300/25 shadow-xl shadow-black/10">
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-xl font-semibold text-gray-900 flex items-center gap-2">
                    <CheckSquare className="h-6 w-6 text-gray-700" />
                    Task Details
                  </CardTitle>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="bg-white/50 backdrop-blur-sm border border-gray-300/50 hover:bg-white/70"
                      onClick={() => setShowAssignModal(true)}
                    >
                      <UserPlus className="h-4 w-4 mr-2" />
                      Reassign
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="bg-white/50 backdrop-blur-sm border border-gray-300/50 hover:bg-white/70"
                    >
                      <Edit className="h-4 w-4 mr-2" />
                      Edit Task
                    </Button>
                    <Button variant="destructive" size="sm" className="bg-red-500/80 hover:bg-red-600/80 text-white">
                      <Trash2 className="h-4 w-4 mr-2" />
                      Delete
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="text-body font-medium text-gray-700">Description</h4>
                  <p className="text-gray-800 mt-0.5">{currentTask.description}</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <h4 className="text-body font-medium text-gray-700">File</h4>
                    <Link href={`/file/${currentTask.fileCode}`} className="text-blue-600 hover:underline mt-0.5">
                      {currentTask.fileName} ({currentTask.fileCode})
                    </Link>
                  </div>
                  <div>
                    <h4 className="text-body font-medium text-gray-700">Court</h4>
                    <p className="text-gray-800 mt-0.5">{currentTask.court}</p>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <h4 className="text-body font-medium text-gray-700">Client</h4>
                    <p className="text-gray-800 mt-0.5">{currentTask.clientName}</p>
                  </div>
                  <div>
                    <h4 className="text-body font-medium text-gray-700">Task Type</h4>
                    <p className="text-gray-800 mt-0.5">{currentTask.taskType}</p>
                  </div>
                </div>
                <div>
                  <h4 className="text-body font-medium text-gray-700">Context</h4>
                  <p className="text-gray-800 mt-0.5">{currentTask.context}</p>
                </div>
                <div>
                  <h4 className="text-body font-medium text-gray-700">Tags</h4>
                  <div className="flex flex-wrap gap-2 mt-0.5">
                    {currentTask.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="bg-gray-200 text-gray-700">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Comments Card */}
            <Card className="bg-white/25 backdrop-blur-md border border-gray-300/25 shadow-xl shadow-black/10">
              <CardHeader className="pb-4">
                <CardTitle className="text-xl font-semibold text-gray-900 flex items-center gap-2">
                  <MessageSquare className="h-6 w-6 text-gray-700" />
                  Comments
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-4 max-h-80 overflow-y-auto pr-2">
                  {currentTask.comments.length === 0 ? (
                    <p className="text-gray-600 text-body">No comments yet. Be the first to add one!</p>
                  ) : (
                    currentTask.comments.map((comment) => (
                      <div key={comment.id} className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-body font-medium text-gray-700 flex-shrink-0">
                          {comment.author
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </div>
                        <div className="flex-1 bg-gray-50/50 p-3 rounded-lg border border-gray-200/50">
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-semibold text-gray-800 text-body">{comment.author}</span>
                            <span className="text-caption text-gray-500">
                              {new Date(comment.timestamp).toLocaleString()}
                            </span>
                          </div>
                          <p className="text-gray-700 text-body mt-1">{comment.content}</p>
                        </div>
                      </div>
                    ))
                  )}
                </div>
                <div className="flex gap-2 pt-4 border-t border-gray-200/50">
                  <Textarea
                    placeholder="Add a comment..."
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    rows={2}
                    className="flex-1 resize-none"
                  />
                  <Button onClick={handleAddComment} disabled={!newComment.trim()} className="h-auto px-4 py-2">
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Attachments Card */}
            <Card className="bg-white/25 backdrop-blur-md border border-gray-300/25 shadow-xl shadow-black/10">
              <CardHeader className="pb-4">
                <CardTitle className="text-xl font-semibold text-gray-900 flex items-center gap-2">
                  <Paperclip className="h-6 w-6 text-gray-700" />
                  Attachments
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {currentTask.attachments && currentTask.attachments.length > 0 ? (
                  currentTask.attachments.map((attachment) => (
                    <div
                      key={attachment.id}
                      className="flex items-center justify-between p-3 bg-gray-50/50 rounded-lg border border-gray-200/50"
                    >
                      <div className="flex items-center gap-3">
                        <FileText className="h-5 w-5 text-gray-600" />
                        <div>
                          <div className="font-medium text-gray-800 text-body">{attachment.name}</div>
                          <div className="text-caption text-gray-500 mt-0.5">
                            {attachment.size} • Uploaded by {attachment.uploadedBy} on {attachment.uploadedDate}
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                          <Download className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-gray-600 text-body">No attachments for this task.</p>
                )}
                <Button variant="outline" className="w-full mt-4 bg-transparent">
                  <Upload className="h-4 w-4 mr-2" />
                  Upload New Attachment
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Right Column: Assignment & Timeline */}
          <div className="lg:col-span-1 space-y-6">
            {/* Assignment Card */}
            <Card className="bg-white/25 backdrop-blur-md border border-gray-300/25 shadow-xl shadow-black/10">
              <CardHeader className="pb-4">
                <CardTitle className="text-xl font-semibold text-gray-900 flex items-center gap-2">
                  <UserPlus className="h-6 w-6 text-gray-700" />
                  Assignment
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="text-body font-medium text-gray-700">Assigned To</h4>
                  <div className="flex items-center gap-2 mt-0.5">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white text-body font-medium">
                      {currentTask.assignedTo
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </div>
                    <p className="text-gray-800">{currentTask.assignedToFull}</p>
                  </div>
                </div>
                <div>
                  <h4 className="text-body font-medium text-gray-700">Assigned By</h4>
                  <div className="flex items-center gap-2 mt-0.5">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-green-500 to-teal-500 flex items-center justify-center text-white text-body font-medium">
                      {currentTask.assignedBy
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </div>
                    <p className="text-gray-800">{currentTask.assignedByFull}</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h4 className="text-body font-medium text-gray-700">Deadline</h4>
                    <p className="text-gray-800 mt-0.5 flex items-center gap-1">
                      <Calendar className="h-4 w-4 text-gray-500" />
                      {currentTask.deadline}
                    </p>
                    {currentTask.isOverdue && (
                      <p className="text-red-500 text-caption flex items-center gap-1 mt-0.5">
                        <AlertTriangle className="h-3 w-3" />
                        {currentTask.timeRemaining}
                      </p>
                    )}
                  </div>
                  <div>
                    <h4 className="text-body font-medium text-gray-700">Priority</h4>
                    <Badge className={`mt-0.5 ${getPriorityColor(currentTask.priority)}`}>{currentTask.priority}</Badge>
                  </div>
                </div>
                <div>
                  <h4 className="text-body font-medium text-gray-700">Status</h4>
                  <Select value={currentTask.status} onValueChange={handleUpdateStatus}>
                    <SelectTrigger className="w-full mt-0.5">
                      <SelectValue>
                        <Badge className={getStatusColor(currentTask.status)}>
                          {statusLevels.find((s) => s.value === currentTask.status)?.label || currentTask.status}
                        </Badge>
                      </SelectValue>
                    </SelectTrigger>
                    <SelectContent>
                      {statusLevels.map((status) => (
                        <SelectItem key={status.value} value={status.value}>
                          <Badge className={status.color}>{status.label}</Badge>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h4 className="text-body font-medium text-gray-700">Estimated Hours</h4>
                    <p className="text-gray-800 mt-0.5">{currentTask.estimatedHours} hrs</p>
                  </div>
                  <div>
                    <h4 className="text-body font-medium text-gray-700">Actual Hours</h4>
                    <p className="text-gray-800 mt-0.5">{currentTask.actualHours} hrs</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Timeline Card */}
            <Card className="bg-white/25 backdrop-blur-md border border-gray-300/25 shadow-xl shadow-black/10">
              <CardHeader className="pb-4">
                <CardTitle className="text-xl font-semibold text-gray-900 flex items-center gap-2">
                  <Clock className="h-6 w-6 text-gray-700" />
                  Timeline
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {currentTask.timeline.length === 0 ? (
                  <p className="text-gray-600 text-body">No timeline events yet.</p>
                ) : (
                  <ol className="relative border-l border-gray-300 ml-2">
                    {currentTask.timeline.map((event) => (
                      <li key={event.id} className="mb-6 ml-6">
                        <span className="absolute -left-3 flex h-6 w-6 items-center justify-center rounded-full bg-blue-100 ring-8 ring-white">
                          {event.type === "status_change" && <CheckSquare className="h-4 w-4 text-blue-600" />}
                          {event.type === "comment_added" && <MessageSquare className="h-4 w-4 text-purple-600" />}
                          {event.type === "task_assigned" && <UserPlus className="h-4 w-4 text-green-600" />}
                          {event.type === "task_reassigned" && <UserPlus className="h-4 w-4 text-orange-600" />}
                        </span>
                        <h3 className="flex items-center mb-1 text-body font-semibold text-gray-900">
                          {event.description}
                        </h3>
                        <time className="block mb-2 text-caption font-normal leading-none text-gray-500 mt-0.5">
                          {new Date(event.timestamp).toLocaleString()} by {event.actor}
                        </time>
                      </li>
                    ))}
                  </ol>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {showAssignModal && (
        <AssignTaskModal task={currentTask} onClose={() => setShowAssignModal(false)} onAssign={handleAssignTask} />
      )}
    </div>
  )
}
