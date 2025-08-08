"use client"

import type React from "react"
import {
  ArrowLeft,
  Bell,
  User,
  FileText,
  Eye,
  Edit,
  Search,
  Filter,
  MoreHorizontal,
  Upload,
  X,
  ArrowRight,
  Brain,
  CheckCircle,
  Clock,
  Timer,
  Flag,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import Link from "next/link"
import { useState } from "react"

// Enhanced documents data from multiple cases
const allDocuments = [
  // Constitutional Case Documents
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
    aiGenerated: false,
    urgency: "completed",
    caseId: "CON-2024-008",
    caseTitle: "Constitutional Petition",
    court: "Constitutional Court",
    lastModified: "2024-06-15 14:30",
    version: "1.0",
    tags: ["constitutional", "petition", "public-order"],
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
    aiGenerated: false,
    urgency: "completed",
    caseId: "CON-2024-008",
    caseTitle: "Constitutional Petition",
    court: "Constitutional Court",
    lastModified: "2024-06-18 10:00",
    version: "1.0",
    tags: ["service", "certificate", "filing"],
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
    aiGenerated: false,
    urgency: "attention",
    caseId: "CON-2024-008",
    caseTitle: "Constitutional Petition",
    court: "Constitutional Court",
    lastModified: "2024-07-01 16:45",
    version: "1.0",
    tags: ["response", "government", "constitutional"],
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
    aiGenerated: true,
    urgency: "urgent",
    caseId: "CON-2024-008",
    caseTitle: "Constitutional Petition",
    court: "Constitutional Court",
    lastModified: "2024-07-10 11:20",
    version: "0.8",
    tags: ["reply", "draft", "ai-assisted"],
  },
  // Civil Case Documents
  {
    id: "DOC-005",
    name: "Statement of Claim",
    type: "pleading",
    status: "filed",
    date: "2024-06-01",
    stage: "Pleadings",
    order: 1,
    description: "Initial statement of claim in civil dispute",
    fileSize: "1.5 MB",
    pages: 22,
    author: "J. Mwangi",
    isRequired: true,
    nextAction: "Await defense filing",
    aiGenerated: false,
    urgency: "completed",
    caseId: "CIV-2024-001",
    caseTitle: "Mwangi v. Kamau",
    court: "High Court",
    lastModified: "2024-06-01 09:15",
    version: "1.0",
    tags: ["pleading", "claim", "civil"],
  },
  {
    id: "DOC-006",
    name: "Statement of Defense",
    type: "pleading",
    status: "received",
    date: "2024-06-20",
    stage: "Pleadings",
    order: 2,
    description: "Defendant's response to statement of claim",
    fileSize: "1.2 MB",
    pages: 18,
    author: "Defense Counsel",
    isRequired: true,
    nextAction: "Prepare reply to defense",
    aiGenerated: false,
    urgency: "attention",
    caseId: "CIV-2024-001",
    caseTitle: "Mwangi v. Kamau",
    court: "High Court",
    lastModified: "2024-06-20 14:30",
    version: "1.0",
    tags: ["defense", "pleading", "response"],
  },
  {
    id: "DOC-007",
    name: "Witness Statements",
    type: "evidence",
    status: "pending",
    date: "2024-07-05",
    stage: "Discovery Phase",
    order: 3,
    description: "Witness statements supporting plaintiff's case",
    fileSize: "2.1 MB",
    pages: 35,
    author: "Various Witnesses",
    isRequired: true,
    nextAction: "Collect remaining statements",
    aiGenerated: false,
    urgency: "urgent",
    caseId: "CIV-2024-001",
    caseTitle: "Mwangi v. Kamau",
    court: "High Court",
    lastModified: "2024-07-05 16:00",
    version: "1.2",
    tags: ["evidence", "witnesses", "discovery"],
  },
  // Commercial Case Documents
  {
    id: "DOC-008",
    name: "Commercial Contract",
    type: "contract",
    status: "draft",
    date: "2024-06-25",
    stage: "Negotiation",
    order: 1,
    description: "Draft commercial agreement between parties",
    fileSize: "890 KB",
    pages: 15,
    author: "A. Kimani",
    isRequired: true,
    nextAction: "Client review and approval",
    aiGenerated: true,
    urgency: "attention",
    caseId: "COM-2024-005",
    caseTitle: "ABC Ltd v. XYZ Corp",
    court: "Commercial Court",
    lastModified: "2024-06-25 13:45",
    version: "2.1",
    tags: ["contract", "commercial", "draft"],
  },
  {
    id: "DOC-009",
    name: "Due Diligence Report",
    type: "report",
    status: "completed",
    date: "2024-06-30",
    stage: "Review",
    order: 2,
    description: "Comprehensive due diligence analysis",
    fileSize: "4.2 MB",
    pages: 67,
    author: "Legal Team",
    isRequired: true,
    nextAction: "Present to client",
    aiGenerated: false,
    urgency: "completed",
    caseId: "COM-2024-005",
    caseTitle: "ABC Ltd v. XYZ Corp",
    court: "Commercial Court",
    lastModified: "2024-06-30 17:20",
    version: "1.0",
    tags: ["due-diligence", "analysis", "commercial"],
  },
  // Family Case Documents
  {
    id: "DOC-010",
    name: "Divorce Petition",
    type: "petition",
    status: "filed",
    date: "2024-05-20",
    stage: "Initial Filing",
    order: 1,
    description: "Petition for dissolution of marriage",
    fileSize: "1.1 MB",
    pages: 12,
    author: "M. Wanjiku",
    isRequired: true,
    nextAction: "Await respondent's answer",
    aiGenerated: false,
    urgency: "completed",
    caseId: "FAM-2024-006",
    caseTitle: "Divorce Petition",
    court: "Family Court",
    lastModified: "2024-05-20 10:30",
    version: "1.0",
    tags: ["divorce", "petition", "family"],
  },
  {
    id: "DOC-011",
    name: "Child Custody Agreement",
    type: "agreement",
    status: "draft",
    date: "2024-07-01",
    stage: "Mediation",
    order: 2,
    description: "Proposed child custody and visitation arrangement",
    fileSize: "650 KB",
    pages: 8,
    author: "M. Wanjiku",
    isRequired: true,
    nextAction: "Mediation review",
    aiGenerated: true,
    urgency: "urgent",
    caseId: "FAM-2024-006",
    caseTitle: "Divorce Petition",
    court: "Family Court",
    lastModified: "2024-07-01 15:10",
    version: "1.5",
    tags: ["custody", "children", "mediation"],
  },
  // Criminal Case Documents
  {
    id: "DOC-012",
    name: "Police Report",
    type: "evidence",
    status: "received",
    date: "2024-06-12",
    stage: "Investigation",
    order: 1,
    description: "Initial police investigation report",
    fileSize: "2.3 MB",
    pages: 28,
    author: "Police Department",
    isRequired: true,
    nextAction: "Review and analyze",
    aiGenerated: false,
    urgency: "attention",
    caseId: "CRM-2024-007",
    caseTitle: "R v. Mutua",
    court: "Magistrate Court",
    lastModified: "2024-06-12 08:45",
    version: "1.0",
    tags: ["police", "investigation", "evidence"],
  },
  {
    id: "DOC-013",
    name: "Defense Strategy Memo",
    type: "memo",
    status: "draft",
    date: "2024-07-08",
    stage: "Preparation",
    order: 2,
    description: "Internal memo outlining defense strategy",
    fileSize: "780 KB",
    pages: 9,
    author: "P. Mutua",
    isRequired: false,
    nextAction: "Finalize strategy",
    aiGenerated: true,
    urgency: "planned",
    caseId: "CRM-2024-007",
    caseTitle: "R v. Mutua",
    court: "Magistrate Court",
    lastModified: "2024-07-08 14:20",
    version: "0.9",
    tags: ["strategy", "defense", "internal"],
  },
]

// Unique values for filters
const documentTypes = [...new Set(allDocuments.map((doc) => doc.type))]
const documentStatuses = [...new Set(allDocuments.map((doc) => doc.status))]
const documentAuthors = [...new Set(allDocuments.map((doc) => doc.author))]
const documentCourts = [...new Set(allDocuments.map((doc) => doc.court))]
const urgencyLevels = [...new Set(allDocuments.map((doc) => doc.urgency))]

// Status configuration
const statusConfig = {
  filed: { color: "bg-green-100 text-green-700", icon: CheckCircle },
  received: { color: "bg-blue-100 text-blue-700", icon: Eye },
  draft: { color: "bg-yellow-100 text-yellow-700", icon: Edit },
  pending: { color: "bg-orange-100 text-orange-700", icon: Clock },
  completed: { color: "bg-green-100 text-green-700", icon: CheckCircle },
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

interface NewDocumentModalProps {
  onClose: () => void
}

const NewDocumentModal: React.FC<NewDocumentModalProps> = ({ onClose }) => {
  const [activeTab, setActiveTab] = useState<"upload" | "create">("create")
  const [newDocument, setNewDocument] = useState({
    name: "",
    type: "",
    description: "",
    author: "",
    caseId: "",
    urgency: "",
    isRequired: true,
  })
  const [selectedFile, setSelectedFile] = useState<File | null>(null)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setNewDocument((prev) => ({ ...prev, [name]: value }))
  }

  const handleSelectChange = (name: string, value: string) => {
    setNewDocument((prev) => ({ ...prev, [name]: value }))
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0])
    }
  }

  const handleCreateDocument = () => {
    console.log("New Document Data:", newDocument)
    alert("New document created! Check console for data.")
    onClose()
  }

  const handleUploadDocument = () => {
    if (selectedFile) {
      console.log("Uploading file:", selectedFile.name)
      alert(`Document "${selectedFile.name}" uploaded! (Simulated)`)
      onClose()
    } else {
      alert("Please select a file to upload.")
    }
  }

  const isCreateFormValid = () => {
    return newDocument.name.trim() && newDocument.type && newDocument.author.trim() && newDocument.caseId
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" onClick={onClose} />

      {/* Modal */}
      <div className="relative bg-white rounded-lg shadow-2xl w-full max-w-2xl mx-auto border border-gray-200 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200 sticky top-0 bg-white z-10">
          <h3 className="text-lg font-semibold text-gray-900">Add New Document</h3>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="h-8 w-8 p-0 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
          >
            <X className="h-4 w-4 text-gray-600" />
          </Button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-gray-200">
          <button
            className={`flex-1 py-3 text-center text-body font-medium ${
              activeTab === "create" ? "text-blue-600 border-b-2 border-blue-600" : "text-gray-600 hover:text-gray-800"
            }`}
            onClick={() => setActiveTab("create")}
          >
            Create New Document
          </button>
          <button
            className={`flex-1 py-3 text-center text-body font-medium ${
              activeTab === "upload" ? "text-blue-600 border-b-2 border-blue-600" : "text-gray-600 hover:text-gray-800"
            }`}
            onClick={() => setActiveTab("upload")}
          >
            Upload Document
          </button>
        </div>

        {/* Content */}
        <div className="p-4 space-y-4">
          {activeTab === "create" && (
            <>
              {/* Document Name */}
              <div>
                <label className="block text-label text-gray-700 mb-1">Document Name</label>
                <Input
                  name="name"
                  placeholder="Enter document name"
                  value={newDocument.name}
                  onChange={handleInputChange}
                  className="w-full border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-label text-gray-700 mb-1">Description</label>
                <Textarea
                  name="description"
                  placeholder="Enter document description"
                  value={newDocument.description}
                  onChange={handleInputChange}
                  rows={3}
                  className="w-full border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 resize-none"
                />
              </div>

              {/* Two Column Layout */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Document Type */}
                <div>
                  <label className="block text-label text-gray-700 mb-1">Document Type</label>
                  <Select value={newDocument.type} onValueChange={(value) => handleSelectChange("type", value)}>
                    <SelectTrigger className="w-full border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500">
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      {documentTypes.map((type) => (
                        <SelectItem key={type} value={type}>
                          <span className="capitalize">{type}</span>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Author */}
                <div>
                  <label className="block text-label text-gray-700 mb-1">Author</label>
                  <Input
                    name="author"
                    placeholder="Enter author name"
                    value={newDocument.author}
                    onChange={handleInputChange}
                    className="w-full border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  />
                </div>
              </div>

              {/* Second Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Case ID */}
                <div>
                  <label className="block text-label text-gray-700 mb-1">Case ID</label>
                  <Input
                    name="caseId"
                    placeholder="e.g., CON-2024-008"
                    value={newDocument.caseId}
                    onChange={handleInputChange}
                    className="w-full border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  />
                </div>

                {/* Urgency */}
                <div>
                  <label className="block text-label text-gray-700 mb-1">Urgency</label>
                  <Select value={newDocument.urgency} onValueChange={(value) => handleSelectChange("urgency", value)}>
                    <SelectTrigger className="w-full border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500">
                      <SelectValue placeholder="Select urgency" />
                    </SelectTrigger>
                    <SelectContent>
                      {urgencyLevels.map((urgency) => (
                        <SelectItem key={urgency} value={urgency}>
                          <span className="capitalize">{urgency}</span>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Submit Button */}
              <div className="flex justify-end pt-2">
                <Button
                  onClick={handleCreateDocument}
                  disabled={!isCreateFormValid()}
                  className="bg-gray-900 hover:bg-gray-800 text-white px-6 py-2 rounded-md disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                >
                  <ArrowRight className="h-4 w-4" />
                  Create Document
                </Button>
              </div>
            </>
          )}

          {activeTab === "upload" && (
            <div className="flex flex-col items-center justify-center p-8 border border-dashed border-gray-300 rounded-lg bg-gray-50/50 h-64">
              <Upload className="h-12 w-12 text-gray-400 mb-4" />
              <p className="text-gray-600 mb-4 text-center">Drag & drop your document here, or click to upload</p>
              <Input type="file" onChange={handleFileChange} className="max-w-xs" />
              {selectedFile && <p className="text-body text-gray-700 mt-2">Selected: {selectedFile.name}</p>}
              <Button
                onClick={handleUploadDocument}
                disabled={!selectedFile}
                className="mt-6 bg-gray-900 hover:bg-gray-800 text-white px-6 py-2 rounded-md disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                <Upload className="h-4 w-4" />
                Upload Document
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default function DocumentsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [filterType, setFilterType] = useState("all")
  const [filterStatus, setFilterStatus] = useState("all")
  const [filterAuthor, setFilterAuthor] = useState("all")
  const [filterCourt, setFilterCourt] = useState("all")
  const [filterUrgency, setFilterUrgency] = useState("all")
  const [showNewDocumentModal, setShowNewDocumentModal] = useState(false)
  const [sortField, setSortField] = useState<string>("")
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc")

  // Filter documents based on search and filters
  const filteredDocuments = allDocuments.filter((doc) => {
    const matchesSearch =
      doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.caseId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.caseTitle.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesType = filterType === "all" || doc.type === filterType
    const matchesStatus = filterStatus === "all" || doc.status === filterStatus
    const matchesAuthor = filterAuthor === "all" || doc.author === filterAuthor
    const matchesCourt = filterCourt === "all" || doc.court === filterCourt
    const matchesUrgency = filterUrgency === "all" || doc.urgency === filterUrgency

    return matchesSearch && matchesType && matchesStatus && matchesAuthor && matchesCourt && matchesUrgency
  })

  // Sort documents
  const sortedDocuments = [...filteredDocuments].sort((a, b) => {
    if (!sortField) return 0

    let aValue: any = a[sortField as keyof typeof a]
    let bValue: any = b[sortField as keyof typeof b]

    // Handle date sorting
    if (sortField === "date" || sortField === "lastModified") {
      aValue = new Date(aValue).getTime()
      bValue = new Date(bValue).getTime()
    }

    // Handle numeric sorting
    if (sortField === "pages" || sortField === "order") {
      aValue = Number(aValue)
      bValue = Number(bValue)
    }

    // Handle string sorting
    if (typeof aValue === "string") {
      aValue = aValue.toLowerCase()
      bValue = bValue.toLowerCase()
    }

    if (aValue < bValue) return sortDirection === "asc" ? -1 : 1
    if (aValue > bValue) return sortDirection === "asc" ? 1 : -1
    return 0
  })

  const handleSort = (field: string) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc")
    } else {
      setSortField(field)
      setSortDirection("asc")
    }
  }

  const handleDocumentClick = (docId: string, caseId: string) => {
    // Navigate to the individual document page
    window.location.href = `/document/${docId}`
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
            <h1 className="text-base sm:text-lg lg:text-xl font-semibold text-gray-900 truncate">Legal Documents</h1>
            <div className="flex items-center gap-2 text-input text-gray-600 flex-wrap">
              {/* Removed document count display from header */}
              <span className="hidden sm:inline">Document Management</span>
              <span className="hidden sm:inline">•</span>
              <span className="hidden md:inline">All Case Documents</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 sm:gap-4 flex-shrink-0">
          {/* Removed Export Button from header */}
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
        <div className="p-4 lg:p-6 pb-8">
          {/* Documents Management Card */}
          <Card className="bg-white/25 backdrop-blur-md border border-gray-300/25 shadow-xl shadow-black/10 hover:bg-white/35 transition-all duration-300 min-h-[calc(100vh-200px)]">
            {/* Header with Search and Filters */}
            <CardHeader className="pb-4">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                <CardTitle className="text-xl font-semibold flex items-center gap-3">
                  <FileText className="h-6 w-6 text-gray-700" />
                  <span className="text-gray-900">Document Management</span>
                </CardTitle>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="bg-white/50 backdrop-blur-sm border border-gray-300/50 hover:bg-white/70"
                    onClick={() => setShowNewDocumentModal(true)}
                  >
                    <ArrowRight className="h-4 w-4" />
                    New Document
                  </Button>
                </div>
              </div>

              {/* Search and Filters Row */}
              <div className="flex flex-col sm:flex-row gap-3 mt-4">
                {/* Search */}
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search documents by name, ID, description, author, or case..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 bg-white/50 backdrop-blur-sm border border-gray-300/50 focus:bg-white/70"
                  />
                </div>

                {/* Filters */}
                <div className="flex gap-2 flex-wrap sm:flex-nowrap">
                  <Select value={filterType} onValueChange={setFilterType}>
                    <SelectTrigger className="w-full sm:w-[140px] bg-white/50 backdrop-blur-sm border border-gray-300/50">
                      <SelectValue placeholder="All Types" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Types</SelectItem>
                      {documentTypes.map((type) => (
                        <SelectItem key={type} value={type}>
                          <span className="capitalize">{type}</span>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <Select value={filterStatus} onValueChange={setFilterStatus}>
                    <SelectTrigger className="w-full sm:w-[140px] bg-white/50 backdrop-blur-sm border border-gray-300/50">
                      <SelectValue placeholder="All Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      {documentStatuses.map((status) => (
                        <SelectItem key={status} value={status}>
                          <span className="capitalize">{status}</span>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <Select value={filterUrgency} onValueChange={setFilterUrgency}>
                    <SelectTrigger className="w-full sm:w-[140px] bg-white/50 backdrop-blur-sm border border-gray-300/50">
                      <SelectValue placeholder="All Urgency" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Urgency</SelectItem>
                      {urgencyLevels.map((urgency) => (
                        <SelectItem key={urgency} value={urgency}>
                          <span className="capitalize">{urgency}</span>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <Button
                    variant="outline"
                    size="sm"
                    className="bg-white/50 backdrop-blur-sm border border-gray-300/50 hover:bg-white/70"
                  >
                    <Filter className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              {/* Summary Stats */}
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mt-4">
                <div className="bg-white/30 backdrop-blur-sm rounded-lg p-3 border border-gray-200/30">
                  <div className="text-caption text-gray-600">Total Documents</div>
                  <div className="text-lg font-semibold text-gray-900">{allDocuments.length}</div>
                </div>
                <div className="bg-white/30 backdrop-blur-sm rounded-lg p-3 border border-gray-200/30">
                  <div className="text-caption text-gray-600">Drafts</div>
                  <div className="text-lg font-semibold text-yellow-600">
                    {allDocuments.filter((d) => d.status === "draft").length}
                  </div>
                </div>
                <div className="bg-white/30 backdrop-blur-sm rounded-lg p-3 border border-gray-200/30">
                  <div className="text-caption text-gray-600">Pending</div>
                  <div className="text-lg font-semibold text-orange-600">
                    {allDocuments.filter((d) => d.status === "pending").length}
                  </div>
                </div>
                <div className="bg-white/30 backdrop-blur-sm rounded-lg p-3 border border-gray-200/30">
                  <div className="text-caption text-gray-600">AI Generated</div>
                  <div className="text-lg font-semibold text-purple-600">
                    {allDocuments.filter((d) => d.aiGenerated).length}
                  </div>
                </div>
                <div className="bg-white/30 backdrop-blur-sm rounded-lg p-3 border border-gray-200/30">
                  <div className="text-caption text-gray-600">Urgent</div>
                  <div className="text-lg font-semibold text-red-600">
                    {allDocuments.filter((d) => d.urgency === "urgent").length}
                  </div>
                </div>
              </div>
            </CardHeader>

            {/* Table Content */}
            <CardContent className="pt-0">
              <div className="bg-white/40 backdrop-blur-sm rounded-lg border border-gray-200/30 overflow-hidden">
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow className="border-gray-200/50 hover:bg-gray-50/50">
                        <TableHead
                          className="font-semibold text-gray-700 min-w-[200px] cursor-pointer hover:bg-gray-100/50"
                          onClick={() => handleSort("name")}
                        >
                          Document Name {sortField === "name" && (sortDirection === "asc" ? "↑" : "↓")}
                        </TableHead>
                        <TableHead
                          className="font-semibold text-gray-700 min-w-[120px] cursor-pointer hover:bg-gray-100/50"
                          onClick={() => handleSort("type")}
                        >
                          Type {sortField === "type" && (sortDirection === "asc" ? "↑" : "↓")}
                        </TableHead>
                        <TableHead
                          className="font-semibold text-gray-700 min-w-[120px] cursor-pointer hover:bg-gray-100/50"
                          onClick={() => handleSort("status")}
                        >
                          Status {sortField === "status" && (sortDirection === "asc" ? "↑" : "↓")}
                        </TableHead>
                        <TableHead
                          className="font-semibold text-gray-700 min-w-[150px] cursor-pointer hover:bg-gray-100/50"
                          onClick={() => handleSort("caseTitle")}
                        >
                          Case {sortField === "caseTitle" && (sortDirection === "asc" ? "↑" : "↓")}
                        </TableHead>
                        <TableHead
                          className="font-semibold text-gray-700 min-w-[140px] cursor-pointer hover:bg-gray-100/50"
                          onClick={() => handleSort("author")}
                        >
                          Author {sortField === "author" && (sortDirection === "asc" ? "↑" : "↓")}
                        </TableHead>
                        <TableHead
                          className="font-semibold text-gray-700 min-w-[100px] cursor-pointer hover:bg-gray-100/50"
                          onClick={() => handleSort("date")}
                        >
                          Date {sortField === "date" && (sortDirection === "asc" ? "↑" : "↓")}
                        </TableHead>
                        <TableHead
                          className="font-semibold text-gray-700 min-w-[100px] cursor-pointer hover:bg-gray-100/50"
                          onClick={() => handleSort("pages")}
                        >
                          Size {sortField === "pages" && (sortDirection === "asc" ? "↑" : "↓")}
                        </TableHead>
                        <TableHead
                          className="font-semibold text-gray-700 min-w-[120px] cursor-pointer hover:bg-gray-100/50"
                          onClick={() => handleSort("urgency")}
                        >
                          Priority {sortField === "urgency" && (sortDirection === "asc" ? "↑" : "↓")}
                        </TableHead>
                        <TableHead className="font-semibold text-gray-700 min-w-[100px]">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {sortedDocuments.length === 0 ? (
                        <TableRow>
                          <TableCell colSpan={9} className="text-center py-8 text-gray-500">
                            No documents found matching your criteria
                          </TableCell>
                        </TableRow>
                      ) : (
                        sortedDocuments.map((doc) => (
                          <TableRow
                            key={doc.id}
                            className="border-gray-200/50 hover:bg-white/60 transition-colors cursor-pointer"
                            onClick={() => handleDocumentClick(doc.id, doc.caseId)}
                          >
                            <TableCell className="font-medium">
                              <div className="space-y-1">
                                <div className="flex items-center gap-2">
                                  <div className="font-medium text-gray-900">{doc.name}</div>
                                  {doc.aiGenerated && (
                                    <div title="AI Generated"><Brain className="h-3 w-3 text-purple-600" /></div>
                                  )}
                                  {doc.isRequired && (
                                    <div title="Required Document"><Flag className="h-3 w-3 text-red-600" /></div>
                                  )}
                                </div>
                                <div className="text-caption text-gray-500 font-mono">{doc.id}</div>
                                <div className="text-caption text-gray-600 line-clamp-1 mt-0.5">{doc.description}</div>
                              </div>
                            </TableCell>
                            <TableCell>
                              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-caption font-medium bg-gray-100 text-gray-700 capitalize">
                                {doc.type}
                              </span>
                            </TableCell>
                            <TableCell>
                              <span
                                className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-caption font-medium ${
                                  statusConfig[doc.status as keyof typeof statusConfig]?.color ||
                                  "bg-gray-100 text-gray-700"
                                }`}
                              >
                                {doc.status}
                              </span>
                            </TableCell>
                            <TableCell>
                              <div className="space-y-1">
                                <div className="font-medium text-gray-900 text-body">{doc.caseTitle}</div>
                                <div className="text-caption text-gray-500 font-mono">{doc.caseId}</div>
                                <div className="text-caption text-gray-600">{doc.court}</div>
                              </div>
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center gap-2">
                                <div className="w-6 h-6 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white text-caption font-medium">
                                  {doc.author
                                    .split(" ")
                                    .map((n) => n[0])
                                    .join("")}
                                </div>
                                <span className="text-body text-gray-700">{doc.author}</span>
                              </div>
                            </TableCell>
                            <TableCell>
                              <div className="space-y-1">
                                <div className="text-body text-gray-700">{doc.date}</div>
                                <div className="text-caption text-gray-500">v{doc.version}</div>
                              </div>
                            </TableCell>
                            <TableCell>
                              <div className="space-y-1">
                                <div className="text-body font-medium text-gray-900">{doc.pages} pages</div>
                                <div className="text-caption text-gray-500">{doc.fileSize}</div>
                              </div>
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center gap-2">
                                <span
                                  className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-caption font-medium ${
                                    doc.urgency === "critical"
                                      ? "bg-red-100 text-red-700"
                                      : doc.urgency === "urgent"
                                        ? "bg-orange-100 text-orange-700"
                                        : doc.urgency === "attention"
                                          ? "bg-yellow-100 text-yellow-700"
                                          : doc.urgency === "completed"
                                            ? "bg-green-100 text-green-700"
                                            : "bg-blue-100 text-blue-700"
                                  }`}
                                >
                                  {doc.urgency}
                                </span>
                              </div>
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center gap-1">
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  className="h-8 w-8 p-0 bg-white/50 hover:bg-white/80"
                                  onClick={(e) => {
                                    e.stopPropagation()
                                    handleDocumentClick(doc.id, doc.caseId)
                                  }}
                                  title="View Document"
                                >
                                  <Eye className="h-4 w-4 text-gray-600" />
                                </Button>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  className="h-8 w-8 p-0 bg-white/50 hover:bg-white/80"
                                  onClick={(e) => e.stopPropagation()}
                                  title="Edit"
                                >
                                  <Edit className="h-4 w-4 text-gray-600" />
                                </Button>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  className="h-8 w-8 p-0 bg-white/50 hover:bg-white/80"
                                  onClick={(e) => e.stopPropagation()}
                                  title="More Options"
                                >
                                  <MoreHorizontal className="h-4 w-4 text-gray-600" />
                                </Button>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))
                      )}
                    </TableBody>
                  </Table>
                </div>
              </div>

              {/* Footer with Pagination Info */}
              <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-200/30">
                {/* Removed document count display */}
                <div className="flex items-center gap-2">
                  {/* Removed Export Button */}
                  {/* Removed New Document Button from footer */}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {showNewDocumentModal && <NewDocumentModal onClose={() => setShowNewDocumentModal(false)} />}
    </div>
  )
}
