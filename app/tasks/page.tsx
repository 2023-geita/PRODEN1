"use client"

import type React from "react"
import { useState, useMemo } from "react"
import Link from "next/link"
import {
  ArrowLeft,
  Bell,
  User,
  CheckSquare,
  Search,
  AlertTriangle,
  ArrowRight,
  X,
  MoreHorizontal,
  Plus,
  FilterIcon,
  Calendar,
  Clock,
  MessageSquare,
  GripVertical,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"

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
  {
    id: "TASK-006",
    title: "Update succession records",
    description: "Update and maintain succession case records including asset inventory and beneficiary documentation",
    fileCode: "SUC-2024-003",
    fileName: "Estate of John Kimani",
    deadline: "2024-07-25",
    timeRemaining: "13 days left",
    assignedTo: "R. Kamau",
    assignedToFull: "Robert Kamau",
    assignedBy: "L. Njoroge",
    assignedByFull: "Lucy Njoroge",
    taskType: "Admin",
    category: "Estate Administration",
    urgency: "planned",
    priority: "low",
    status: "pending",
    progress: 20,
    estimatedHours: 3,
    actualHours: 0.5,
    isOverdue: false,
    context: "Estate succession documentation updates",
    tags: ["succession", "admin", "records"],
    createdDate: "2024-07-08",
    lastUpdated: "2024-07-11",
    court: "High Court",
    clientName: "Kimani Family",
    assignmentDate: "2024-07-08",
    notifications: {
      assigned: true,
      statusChanged: false,
      reminder: false,
    },
    comments: [],
  },
  {
    id: "TASK-007",
    title: "Prepare witness statements for tribunal",
    description: "Collect, review and prepare witness statements for upcoming labour tribunal hearing",
    fileCode: "LAB-2024-009",
    fileName: "Employment Dispute",
    deadline: "2024-07-18",
    timeRemaining: "6 days left",
    assignedTo: "S. Ochieng",
    assignedToFull: "Samuel Ochieng",
    assignedBy: "M. Wanjiku",
    assignedByFull: "Mary Wanjiku",
    taskType: "Drafting",
    category: "Evidence Preparation",
    urgency: "urgent",
    priority: "high",
    status: "in_progress",
    progress: 50,
    estimatedHours: 5,
    actualHours: 2.5,
    isOverdue: false,
    context: "Labour dispute tribunal hearing preparation",
    tags: ["witness", "tribunal", "labour"],
    createdDate: "2024-07-09",
    lastUpdated: "2024-07-12",
    court: "Employment & Labour Relations Court",
    clientName: "Mary Wanjiku",
    assignmentDate: "2024-07-09",
    notifications: {
      assigned: true,
      statusChanged: false,
      reminder: false,
    },
    comments: [],
  },
  {
    id: "TASK-008",
    title: "Review KRA tax assessment",
    description: "Detailed review of Kenya Revenue Authority tax assessment and preparation of appeal documentation",
    fileCode: "TAX-2024-010",
    fileName: "Tax Appeal Case",
    deadline: "2024-07-16",
    timeRemaining: "4 days left",
    assignedTo: "D. Waweru",
    assignedToFull: "David Waweru",
    assignedBy: "L. Njoroge",
    assignedByFull: "Lucy Njoroge",
    taskType: "Review",
    category: "Tax Law",
    urgency: "attention",
    priority: "medium",
    status: "in_progress",
    progress: 30,
    estimatedHours: 7,
    actualHours: 2,
    isOverdue: false,
    context: "Tax appeal case requires detailed assessment review",
    tags: ["tax", "review", "KRA"],
    createdDate: "2024-07-07",
    lastUpdated: "2024-07-11",
    court: "Tax Appeals Tribunal",
    clientName: "Tech Solutions Ltd",
    assignmentDate: "2024-07-07",
    notifications: {
      assigned: true,
      statusChanged: false,
      reminder: false,
    },
    comments: [],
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

const priorityLevels = [
  { value: "critical", label: "Critical", color: "text-red-600" },
  { value: "high", label: "High", color: "text-orange-600" },
  { value: "medium", label: "Medium", color: "text-yellow-600" },
  { value: "low", label: "Low", color: "text-blue-600" },
]

const urgencyLevels = [
  { value: "critical", label: "Critical", color: "text-red-600" },
  { value: "urgent", label: "Urgent", color: "text-orange-600" },
  { value: "attention", label: "Attention", color: "text-yellow-600" },
  { value: "planned", label: "Planned", color: "text-blue-600" },
]

const statusLevels = [
  { value: "pending", label: "To Do", color: "bg-gray-100 text-gray-700" },
  { value: "in_progress", label: "In Progress", color: "bg-blue-100 text-blue-700" },
  { value: "pending_review", label: "Review", color: "bg-yellow-100 text-yellow-700" },
  { value: "completed", label: "Done", color: "bg-green-100 text-green-700" },
  { value: "overdue", label: "Overdue", color: "bg-red-100 text-red-700" },
]

const kanbanColumns = [
  { status: "pending", title: "To Do", color: "bg-gray-50" },
  { status: "in_progress", title: "In Progress", color: "bg-blue-50" },
  { status: "pending_review", title: "Review", color: "bg-yellow-50" },
  { status: "completed", title: "Done", color: "bg-green-50" },
]

const taskTypes = ["Filing", "Review", "Drafting", "Meeting", "Admin"]
const categories = [...new Set(tasks.map((task) => task.category))]


interface NewTaskModalProps {
  onClose: () => void
}

const NewTaskModal: React.FC<NewTaskModalProps> = ({ onClose }) => {
  const [newTask, setNewTask] = useState({
    title: "",
    description: "",
    fileCode: "",
    assignedTo: "",
    deadline: "",
    urgency: "",
    priority: "",
    taskType: "",
    category: "",
    estimatedHours: "",
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setNewTask((prev) => ({ ...prev, [name]: value }))
  }

  const handleSelectChange = (name: string, value: string) => {
    setNewTask((prev) => ({ ...prev, [name]: value }))
  }

  const handleCreateTask = () => {
    console.log("Creating new task:", {
      ...newTask,
      assignedBy: currentUser.fullName,
      createdBy: currentUser.fullName,
      assignmentDate: new Date().toISOString(),
      createdDate: new Date().toISOString(),
      status: "pending",
      progress: 0,
      actualHours: 0,
      notifications: {
        assigned: true,
        statusChanged: false,
        reminder: false,
      },
    })
    alert("New task created and assigned! (Simulated)")
    onClose()
  }

  const isFormValid = () => {
    return newTask.title && newTask.description && newTask.assignedTo && newTask.deadline && newTask.urgency
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-lg shadow-2xl w-full max-w-2xl mx-auto border border-gray-200 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-4 border-b border-gray-200 sticky top-0 bg-white z-10">
          <h3 className="text-h3 text-gray-900">Create New Task</h3>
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
            <label className="block text-label text-gray-700 mb-1">Task Title</label>
            <Input
              name="title"
              placeholder="Enter task title"
              value={newTask.title}
              onChange={handleInputChange}
              className="w-full"
            />
          </div>

          <div>
            <label className="block text-label text-gray-700 mb-1">Description</label>
            <Textarea
              name="description"
              placeholder="Enter task description"
              value={newTask.description}
              onChange={handleInputChange}
              rows={3}
              className="w-full"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-label text-gray-700 mb-1">File Code</label>
              <Input
                name="fileCode"
                placeholder="e.g., CIV-2024-001"
                value={newTask.fileCode}
                onChange={handleInputChange}
                className="w-full"
              />
            </div>
            <div>
              <label className="block text-label text-gray-700 mb-1">Assigned To</label>
              <Select value={newTask.assignedTo} onValueChange={(value) => handleSelectChange("assignedTo", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select assignee" />
                </SelectTrigger>
                <SelectContent>
                  {teamMembers
                    .filter((member) => member.id !== currentUser.id)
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
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-label text-gray-700 mb-1">Deadline</label>
              <Input
                type="date"
                name="deadline"
                value={newTask.deadline}
                onChange={handleInputChange}
                min={new Date().toISOString().split("T")[0]}
                className="w-full"
              />
            </div>
            <div>
              <label className="block text-label text-gray-700 mb-1">Estimated Hours</label>
              <Input
                type="number"
                name="estimatedHours"
                placeholder="Hours"
                value={newTask.estimatedHours}
                onChange={handleInputChange}
                min="1"
                max="100"
                className="w-full"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-label text-gray-700 mb-1">Urgency</label>
              <Select value={newTask.urgency} onValueChange={(value) => handleSelectChange("urgency", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select urgency" />
                </SelectTrigger>
                <SelectContent>
                  {urgencyLevels.map((urgency) => (
                    <SelectItem key={urgency.value} value={urgency.value}>
                      <div className="flex items-center gap-2">
                        <div className={`w-3 h-3 rounded-full ${urgency.color.replace("text-", "bg-")}`} />
                        <span className={urgency.color}>{urgency.label}</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="block text-label text-gray-700 mb-1">Priority</label>
              <Select value={newTask.priority} onValueChange={(value) => handleSelectChange("priority", value)}>
                <SelectTrigger>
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

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-label text-gray-700 mb-1">Task Type</label>
              <Select value={newTask.taskType} onValueChange={(value) => handleSelectChange("taskType", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  {taskTypes.map((type) => (
                    <SelectItem key={type} value={type}>
                      {type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="block text-label text-gray-700 mb-1">Category</label>
              <Select value={newTask.category} onValueChange={(value) => handleSelectChange("category", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((category) => (
                    <SelectItem key={category} value={category}>
                      {category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <Button
              onClick={handleCreateTask}
              disabled={!isFormValid()}
              className="bg-gray-900 hover:bg-gray-800 text-white px-6 py-2 rounded-md disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              <ArrowRight className="h-4 w-4" />
              Create & Assign Task
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

interface TaskStatusUpdateModalProps {
  task: (typeof tasks)[0]
  onClose: () => void
  onUpdateStatus: (taskId: string, newStatus: string, comment?: string) => void
}

const TaskStatusUpdateModal: React.FC<TaskStatusUpdateModalProps> = ({ task, onClose, onUpdateStatus }) => {
  const [newStatus, setNewStatus] = useState(task.status)
  const [comment, setComment] = useState("")

  const handleUpdateStatus = () => {
    onUpdateStatus(task.id, newStatus, comment)
    console.log("Status updated:", {
      taskId: task.id,
      oldStatus: task.status,
      newStatus,
      comment,
      updatedBy: currentUser.fullName,
      timestamp: new Date().toISOString(),
    })
    onClose()
  }

  const canUpdateStatus =
    currentUser.permissions.canUpdateTaskStatus &&
    (task.assignedTo === currentUser.name || currentUser.permissions.canViewAllTasks)

  if (!canUpdateStatus) {
    return (
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" onClick={onClose} />
        <div className="relative bg-white rounded-lg shadow-2xl w-full max-w-md mx-auto border border-gray-200 p-6">
          <h3 className="text-body font-medium text-gray-900 mb-4">Access Denied</h3>
          <p className="text-gray-600 mb-4">You don't have permission to update this task status.</p>
          <Button onClick={onClose} className="w-full">
            Close
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-lg shadow-2xl w-full max-w-md mx-auto border border-gray-200 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-4 border-b border-gray-200 sticky top-0 bg-white z-10">
          <h3 className="text-h3 text-gray-900">Update Task Status</h3>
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
            <label className="block text-label text-gray-700 mb-1">Status</label>
            <Select value={newStatus} onValueChange={setNewStatus}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {statusLevels.map((status) => (
                  <SelectItem key={status.value} value={status.value}>
                    <span className={`px-2 py-1 rounded-full text-caption font-medium ${status.color}`}>{status.label}</span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className="block text-label text-gray-700 mb-1">Comment (Optional)</label>
            <Textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Add a comment about this status update..."
              rows={3}
              className="w-full"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button onClick={handleUpdateStatus} className="bg-gray-900 hover:bg-gray-800 text-white">
              Update Status
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function TasksPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [urgencyFilter, setUrgencyFilter] = useState("all")
  const [assigneeFilter, setAssigneeFilter] = useState("all")
  const [deadlineFilter, setDeadlineFilter] = useState("all")
  const [draggedTask, setDraggedTask] = useState<string | null>(null)
  const [draggedOverColumn, setDraggedOverColumn] = useState<string | null>(null)
  const [showNewTaskModal, setShowNewTaskModal] = useState(false)
  const [selectedTask, setSelectedTask] = useState<(typeof tasks)[0] | null>(null)
  const [showStatusModal, setShowStatusModal] = useState(false)

  // Filter tasks based on current user permissions
  const visibleTasks = useMemo(() => {
    if (currentUser.permissions.canViewAllTasks) {
      return tasks
    }
    // Show only tasks assigned to current user or assigned by current user
    return tasks.filter((task) => task.assignedTo === currentUser.name || task.assignedBy === currentUser.name)
  }, [])

  // Apply filters and search
  const filteredTasks = useMemo(() => {
    return visibleTasks.filter((task) => {
      const matchesSearch =
        task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        task.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        task.fileCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
        task.fileName.toLowerCase().includes(searchTerm.toLowerCase())

      const matchesStatus = statusFilter === "all" || task.status === statusFilter
      const matchesUrgency = urgencyFilter === "all" || task.urgency === urgencyFilter
      const matchesAssignee = assigneeFilter === "all" || task.assignedTo === assigneeFilter

      let matchesDeadline = true
      if (deadlineFilter === "overdue") {
        matchesDeadline = task.isOverdue
      } else if (deadlineFilter === "today") {
        matchesDeadline = task.deadline === new Date().toISOString().split("T")[0]
      } else if (deadlineFilter === "this_week") {
        const today = new Date()
        const weekFromNow = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000)
        const taskDeadline = new Date(task.deadline)
        matchesDeadline = taskDeadline >= today && taskDeadline <= weekFromNow
      }

      return matchesSearch && matchesStatus && matchesUrgency && matchesAssignee && matchesDeadline
    })
  }, [visibleTasks, searchTerm, statusFilter, urgencyFilter, assigneeFilter, deadlineFilter])

  // Sort tasks by priority and deadline within each column
  const sortedTasks = useMemo(() => {
    return [...filteredTasks].sort((a, b) => {
      // First sort by urgency (critical tasks first)
      const urgencyOrder = ["critical", "urgent", "attention", "planned"]
      const aUrgency = urgencyOrder.indexOf(a.urgency)
      const bUrgency = urgencyOrder.indexOf(b.urgency)
      
      if (aUrgency !== bUrgency) {
        return aUrgency - bUrgency
      }
      
      // Then sort by deadline (overdue first, then earliest deadline)
      if (a.isOverdue && !b.isOverdue) return -1
      if (!a.isOverdue && b.isOverdue) return 1
      
      return new Date(a.deadline).getTime() - new Date(b.deadline).getTime()
    })
  }, [filteredTasks])


  const handleUpdateTaskStatus = (taskId: string, newStatus: string, comment?: string) => {
    const taskIndex = tasks.findIndex((t) => t.id === taskId)
    if (taskIndex > -1) {
      tasks[taskIndex].status = newStatus
      if (comment) {
        tasks[taskIndex].comments.push({
          id: `C${tasks[taskIndex].comments.length + 1}`,
          author: currentUser.fullName,
          content: comment,
          timestamp: new Date().toISOString(),
          type: "status_update",
        })
      }
      // Force re-render
      setStatusFilter("all")
    }
  }

  const handleDragStart = (e: React.DragEvent, taskId: string) => {
    setDraggedTask(taskId)
    e.dataTransfer.effectAllowed = 'move'
  }

  const handleDragEnd = () => {
    setDraggedTask(null)
    setDraggedOverColumn(null)
  }

  const handleDragOver = (e: React.DragEvent, columnStatus: string) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = 'move'
    setDraggedOverColumn(columnStatus)
  }

  const handleDragLeave = () => {
    setDraggedOverColumn(null)
  }

  const handleDrop = (e: React.DragEvent, newStatus: string) => {
    e.preventDefault()
    if (draggedTask) {
      handleUpdateTaskStatus(draggedTask, newStatus)
    }
    setDraggedTask(null)
    setDraggedOverColumn(null)
  }

  const handleTaskClick = (taskId: string) => {
    window.location.href = `/task/${taskId}`
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-gray-100 to-gray-200 relative flex flex-col">
      {/* Background Elements */}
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
            <h1 className="text-h2 text-gray-900 truncate">My Tasks</h1>
            <div className="flex items-center gap-2 text-caption sm:text-body text-gray-600 flex-wrap">
              <span className="bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full text-caption font-medium flex-shrink-0">
                {filteredTasks.length} tasks
              </span>
              <span className="hidden sm:inline">Active Tasks</span>
              <span className="hidden sm:inline">•</span>
              <span className="hidden sm:inline">Task Management</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 sm:gap-4 flex-shrink-0">
          <Button
            variant="ghost"
            size="sm"
            className="h-8 w-8 sm:h-10 sm:w-10 p-0 bg-white/20 backdrop-blur-sm border border-gray-300/30 hover:bg-white/40 transition-all duration-300"
          >
            <Bell className="h-4 w-4 sm:h-5 sm:w-5 text-gray-80" />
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
        <div className="p-4 lg:p-6 pb-8">
          {/* Tasks Management Card */}
          <Card className="bg-white/25 backdrop-blur-md border border-gray-300/25 shadow-xl shadow-black/10 hover:bg-white/35 transition-all duration-300 min-h-[calc(100vh-200px)]">
            {/* Header with Search and Filters */}
            <CardHeader className="pb-4">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                <CardTitle className="text-h3 flex items-center gap-3">
                  <CheckSquare className="h-6 w-6 text-gray-700" />
                  <span className="text-gray-900">Task Management</span>
                </CardTitle>
                {currentUser.permissions.canAssignTasks && (
                  <Button
                    onClick={() => setShowNewTaskModal(true)}
                    className="bg-gray-900 hover:bg-gray-800 text-white px-4 py-2 rounded-md flex items-center gap-2"
                  >
                    <Plus className="h-4 w-4" />
                    New Task
                  </Button>
                )}
              </div>

              {/* Search and Filters Row */}
              <div className="flex flex-col sm:flex-row gap-3 mt-4">
                {/* Search */}
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search tasks by title, description, or file code..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 bg-white/50 backdrop-blur-sm border border-gray-300/50 focus:bg-white/70"
                  />
                </div>

                {/* Filters */}
                <div className="flex gap-2 flex-wrap sm:flex-nowrap">
                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger className="w-full sm:w-[140px] bg-white/50 backdrop-blur-sm border border-gray-300/50">
                      <SelectValue placeholder="All Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      {statusLevels.map((status) => (
                        <SelectItem key={status.value} value={status.value}>
                          <span className={`px-2 py-1 rounded-full text-caption font-medium ${status.color}`}>
                            {status.label}
                          </span>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <Select value={urgencyFilter} onValueChange={setUrgencyFilter}>
                    <SelectTrigger className="w-full sm:w-[140px] bg-white/50 backdrop-blur-sm border border-gray-300/50">
                      <SelectValue placeholder="All Urgency" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Urgency</SelectItem>
                      {urgencyLevels.map((urgency) => (
                        <SelectItem key={urgency.value} value={urgency.value}>
                          <div className="flex items-center gap-2">
                            <div className={`w-3 h-3 rounded-full ${urgency.color.replace("text-", "bg-")}`} />
                            <span className={urgency.color}>{urgency.label}</span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <Select value={assigneeFilter} onValueChange={setAssigneeFilter}>
                    <SelectTrigger className="w-full sm:w-[160px] bg-white/50 backdrop-blur-sm border border-gray-300/50">
                      <SelectValue placeholder="All Assignees" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Assignees</SelectItem>
                      {teamMembers.map((member) => (
                        <SelectItem key={member.id} value={member.name}>
                          {member.fullName}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <Select value={deadlineFilter} onValueChange={setDeadlineFilter}>
                    <SelectTrigger className="w-full sm:w-[160px] bg-white/50 backdrop-blur-sm border border-gray-300/50">
                      <SelectValue placeholder="All Deadlines" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Deadlines</SelectItem>
                      <SelectItem value="overdue">Overdue</SelectItem>
                      <SelectItem value="today">Due Today</SelectItem>
                      <SelectItem value="this_week">Due This Week</SelectItem>
                    </SelectContent>
                  </Select>

                  <Button
                    variant="outline"
                    size="sm"
                    className="bg-white/50 backdrop-blur-sm border border-gray-300/50 hover:bg-white/70"
                  >
                    <FilterIcon className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              {/* Summary Stats */}
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mt-4">
                <div className="bg-white/30 backdrop-blur-sm rounded-lg p-3 border border-gray-200/30">
                  <div className="text-caption text-gray-600">Total Tasks</div>
                  <div className="text-body font-medium text-gray-900">{filteredTasks.length}</div>
                </div>
                <div className="bg-white/30 backdrop-blur-sm rounded-lg p-3 border border-gray-200/30">
                  <div className="text-caption text-gray-600">Overdue</div>
                  <div className="text-body font-medium text-red-600">
                    {filteredTasks.filter((t) => t.isOverdue).length}
                  </div>
                </div>
                <div className="bg-white/30 backdrop-blur-sm rounded-lg p-3 border border-gray-200/30">
                  <div className="text-caption text-gray-600">In Progress</div>
                  <div className="text-body font-medium text-blue-600">
                    {filteredTasks.filter((t) => t.status === "in_progress").length}
                  </div>
                </div>
                <div className="bg-white/30 backdrop-blur-sm rounded-lg p-3 border border-gray-200/30">
                  <div className="text-caption text-gray-600">Pending</div>
                  <div className="text-body font-medium text-gray-700">
                    {filteredTasks.filter((t) => t.status === "pending").length}
                  </div>
                </div>
                <div className="bg-white/30 backdrop-blur-sm rounded-lg p-3 border border-gray-200/30">
                  <div className="text-caption text-gray-600">Completed</div>
                  <div className="text-body font-medium text-green-600">
                    {filteredTasks.filter((t) => t.status === "completed").length}
                  </div>
                </div>
              </div>
            </CardHeader>

            {/* Kanban Board */}
            <CardContent className="pt-0">
              <div className="bg-white/30 backdrop-blur-sm rounded-lg border border-gray-200/30 p-4 overflow-x-auto">
                <div className="flex gap-6 min-w-max lg:grid lg:grid-cols-4 lg:min-w-full min-h-[600px]">
                  {kanbanColumns.map((column) => {
                    const columnTasks = sortedTasks.filter((task) => task.status === column.status)
                    
                    return (
                      <div 
                        key={column.status} 
                        className={`min-w-[280px] lg:min-w-0 ${column.color} rounded-xl p-4 min-h-full transition-all duration-200 shadow-sm border border-white/40 ${
                          draggedOverColumn === column.status ? 'ring-2 ring-blue-400 ring-opacity-50 bg-blue-50 scale-105' : ''
                        }`}
                        onDragOver={(e) => handleDragOver(e, column.status)}
                        onDragLeave={handleDragLeave}
                        onDrop={(e) => handleDrop(e, column.status)}
                      >
                        {/* Column Header */}
                        <div className="flex items-center justify-between mb-4 pb-2">
                          <h3 className="font-bold text-gray-800 flex items-center gap-2 text-body uppercase tracking-wide">
                            <div className={`w-3 h-3 rounded-full ${
                              column.status === 'pending' ? 'bg-gray-500' :
                              column.status === 'in_progress' ? 'bg-blue-500' :
                              column.status === 'pending_review' ? 'bg-yellow-500' :
                              'bg-green-500'
                            }`} />
                            {column.title}
                          </h3>
                          <span className="bg-white/80 text-gray-700 text-caption font-bold px-2.5 py-1 rounded-full shadow-sm border border-gray-200/50">
                            {columnTasks.length}
                          </span>
                        </div>

                        {/* Task Cards */}
                        <div className="space-y-3">
                          {columnTasks.length === 0 ? (
                            <div className="text-center py-8 text-gray-500 text-body">
                              No tasks
                            </div>
                          ) : (
                            columnTasks.map((task) => (
                              <div
                                key={task.id}
                                draggable
                                onDragStart={(e) => handleDragStart(e, task.id)}
                                onDragEnd={handleDragEnd}
                                className={`bg-white rounded-lg p-4 shadow-sm border border-gray-200/30 hover:shadow-lg hover:border-gray-300/50 transition-all duration-200 cursor-pointer group ${
                                  draggedTask === task.id ? 'opacity-60 rotate-1 scale-105 shadow-xl' : ''
                                } hover:-translate-y-1`}
                                onClick={() => handleTaskClick(task.id)}
                              >
                                {/* Task Title */}
                                <div className="flex items-start justify-between mb-2">
                                  <div className="flex items-start gap-2 flex-1">
                                    <GripVertical className="h-4 w-4 text-gray-400 mt-0.5 cursor-grab active:cursor-grabbing" />
                                    <h4 className="font-medium text-gray-900 text-body line-clamp-2 flex-1">
                                      {task.title}
                                      {task.isOverdue && <AlertTriangle className="inline h-3 w-3 text-red-500 ml-1" />}
                                    </h4>
                                  </div>
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    className="h-6 w-6 p-0 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0"
                                    onClick={(e) => {
                                      e.stopPropagation()
                                      setSelectedTask(task)
                                      setShowStatusModal(true)
                                    }}
                                  >
                                    <MoreHorizontal className="h-3 w-3 text-gray-400" />
                                  </Button>
                                </div>

                                {/* File Info */}
                                <div className="mb-3">
                                  <div className="text-caption font-medium text-gray-800 mb-1">{task.fileName}</div>
                                  <div className="text-caption text-gray-500 font-mono">{task.fileCode}</div>
                                </div>

                                {/* Description */}
                                <p className="text-caption text-gray-600 line-clamp-2 mb-3">{task.description}</p>

                                {/* Tags and Priority */}
                                <div className="flex items-center gap-1.5 mb-3 flex-wrap">
                                  <Badge
                                    className={`text-caption px-2 py-0.5 font-medium rounded-full ${
                                      task.urgency === 'critical' ? 'bg-red-100 text-red-700 border border-red-200' :
                                      task.urgency === 'urgent' ? 'bg-orange-100 text-orange-700 border border-orange-200' :
                                      task.urgency === 'attention' ? 'bg-yellow-100 text-yellow-700 border border-yellow-200' :
                                      'bg-blue-100 text-blue-700 border border-blue-200'
                                    }`}
                                  >
                                    {task.urgency}
                                  </Badge>
                                  {task.tags.slice(0, 2).map((tag) => (
                                    <span key={tag} className="text-caption bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full border border-gray-200">
                                      #{tag}
                                    </span>
                                  ))}
                                </div>

                                {/* Footer */}
                                <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                                  {/* Assignee */}
                                  <div className="flex items-center gap-2">
                                    <div className="w-5 h-5 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white text-caption font-medium">
                                      {task.assignedTo.split(' ').map(n => n[0]).join('')}
                                    </div>
                                    <span className="text-caption text-gray-600">{task.assignedTo}</span>
                                  </div>

                                  {/* Deadline */}
                                  <div className="flex items-center gap-1 text-caption text-gray-500">
                                    <Calendar className="h-3 w-3" />
                                    <span className={task.isOverdue ? 'text-red-500' : ''}>
                                      {new Date(task.deadline).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                                    </span>
                                  </div>
                                </div>

                                {/* Attachments and Comments indicators */}
                                <div className="flex items-center justify-between mt-2 pt-2 border-t border-gray-100">
                                  <div className="flex items-center gap-3">
                                    {task.comments.length > 0 && (
                                      <div className="flex items-center gap-1 text-caption text-gray-500">
                                        <MessageSquare className="h-3 w-3" />
                                        <span>{task.comments.length}</span>
                                      </div>
                                    )}
                                    {task.estimatedHours && (
                                      <div className="flex items-center gap-1 text-caption text-gray-500">
                                        <Clock className="h-3 w-3" />
                                        <span>{task.actualHours}/{task.estimatedHours}h</span>
                                      </div>
                                    )}
                                  </div>
                                  
                                  {/* Progress bar for in-progress tasks */}
                                  {task.status === 'in_progress' && task.progress > 0 && (
                                    <div className="w-16 bg-gray-200 rounded-full h-1.5">
                                      <div 
                                        className="bg-blue-500 h-1.5 rounded-full" 
                                        style={{ width: `${task.progress}%` }}
                                      />
                                    </div>
                                  )}
                                </div>
                              </div>
                            ))
                          )}
                        </div>

                        {/* Add Task Button */}
                        {currentUser.permissions.canAssignTasks && (
                          <Button
                            variant="ghost"
                            className="w-full mt-3 border-2 border-dashed border-gray-300 hover:border-gray-400 hover:bg-white/70 text-gray-600 text-body rounded-lg py-3 transition-all duration-200 hover:shadow-sm"
                            onClick={() => setShowNewTaskModal(true)}
                          >
                            <Plus className="h-4 w-4 mr-2" />
                            Add a card
                          </Button>
                        )}
                      </div>
                    )
                  })}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {showNewTaskModal && <NewTaskModal onClose={() => setShowNewTaskModal(false)} />}
      {showStatusModal && selectedTask && (
        <TaskStatusUpdateModal
          task={selectedTask}
          onClose={() => setShowStatusModal(false)}
          onUpdateStatus={handleUpdateTaskStatus}
        />
      )}
    </div>
  )
}
