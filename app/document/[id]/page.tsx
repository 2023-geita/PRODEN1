"use client"

import {
  ArrowLeft,
  Bell,
  User,
  FileText,
  Brain,
  Users,
  Stamp,
  PenTool,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Bold,
  Italic,
  Underline,
  List,
  ListOrdered,
  Save,
  Download,
  Share2,
  Plus,
  Copy,
  Scissors,
  Merge,
  ZoomIn,
  Printer,
  Send,
  CheckCircle,
  X,
  Search,
  Hash,
  Type,
  Palette,
  Layout,
  FileSignature,
  Gavel,
  Scale,
  BookOpen,
  Target,
  Sparkles,
  BotIcon as Robot,
  Wand2,
  UserPlus,
  Mail,
  Calendar,
  Star,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import Link from "next/link"
import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import { Card, CardTitle } from "@/components/ui/card" // CardHeader and CardContent are not used in the new design, but keeping Card and CardTitle for the error state.

/* -------------------------------------------------------------------------- */
/*                             Sample document data                           */
/* -------------------------------------------------------------------------- */
type Status = "draft" | "filed" | "received"

interface Document {
  id: string
  title: string
  status: Status
  author: string
  lastModified: string
  wordCount: number
  content: string
}

const sampleDocuments: Record<string, Document> = {
  "CIV-2024-001": {
    id: "CIV-2024-001",
    title: "Mwangi v. Kamau – Plaint",
    status: "filed",
    author: "J. Mwangi",
    lastModified: "2024-07-10T10:32:00Z",
    wordCount: 842,
    content: `IN THE HIGH COURT OF KENYA AT NAIROBI

CIVIL CASE NO. 245 OF 2024

BETWEEN
  PETER MWANGI ...................................................... PLAINTIFF
AND
  PATRICK KAMAU .................................................... DEFENDANT

PLAINT

1.  The Plaintiff is a resident of Nairobi County …
2.  The Defendant is a resident of Kiambu County …

WHEREFORE the Plaintiff prays for judgment against the Defendant for:
  a. General damages for negligence
  b. Costs of this suit
  c. Interest thereon
  d. Any further relief this Honourable Court deems fit.

DATED at Nairobi this 1st day of June 2024.

______________________
J. MWANGI & CO.
Advocates for the Plaintiff`,
  },
  "DOC-001": {
    id: "DOC-001",
    title: "Constitutional Petition",
    status: "draft",
    author: "L. Njoroge",
    lastModified: "2024-06-15T14:30:00Z",
    wordCount: 2_847,
    content: `IN THE CONSTITUTIONAL COURT …

This is an AI-generated Constitutional Petition based on your requirements. The document includes:

1.  **Introduction and Parties**
    -   Detailed party information
    -   Legal capacity and authority

2.  **Terms and Conditions**
    -   Comprehensive terms based on your specifications
    -   Legal compliance and best practices

3.  **Legal Provisions**
    -   Standard legal clauses
    -   Risk mitigation provisions

4.  **Execution and Signatures**
    -   Signature blocks
    -   Witness requirements

---

*This document was generated using AI assistance and should be reviewed by a qualified legal professional before use.*`,
  },
}

// Document templates for AI assistance
const documentTemplates = [
  {
    id: "contract",
    name: "Commercial Contract",
    description: "Standard commercial agreement template",
    category: "Commercial",
    aiGenerated: true,
    estimatedTime: "15 min",
    complexity: "Medium",
  },
  {
    id: "petition",
    name: "Court Petition",
    description: "Formal court petition with proper formatting",
    category: "Litigation",
    aiGenerated: true,
    estimatedTime: "25 min",
    complexity: "High",
  },
  {
    id: "affidavit",
    name: "Affidavit",
    description: "Sworn statement document",
    category: "Evidence",
    aiGenerated: true,
    estimatedTime: "10 min",
    complexity: "Low",
  },
  {
    id: "will",
    name: "Last Will & Testament",
    description: "Comprehensive will document",
    category: "Estate",
    aiGenerated: true,
    estimatedTime: "20 min",
    complexity: "Medium",
  },
  {
    id: "motion",
    name: "Court Motion",
    description: "Motion to court with legal arguments",
    category: "Litigation",
    aiGenerated: true,
    estimatedTime: "18 min",
    complexity: "High",
  },
]

// Collaboration users
const collaborators = [
  {
    id: "user1",
    name: "L. Njoroge",
    role: "Senior Partner",
    avatar: "LN",
    status: "online",
    lastSeen: "now",
    permissions: "edit",
  },
  {
    id: "user2",
    name: "M. Wanjiku",
    role: "Associate",
    avatar: "MW",
    status: "away",
    lastSeen: "5 min ago",
    permissions: "comment",
  },
  {
    id: "user3",
    name: "P. Kamau",
    role: "Junior Associate",
    avatar: "PK",
    status: "offline",
    lastSeen: "2 hours ago",
    permissions: "view",
  },
]

// AI suggestions
const aiSuggestions = [
  {
    id: "suggest1",
    type: "legal_clause",
    title: "Add Liability Limitation Clause",
    description: "Consider adding a liability limitation clause to protect against excessive damages",
    confidence: 95,
    category: "Risk Management",
  },
  {
    id: "suggest2",
    type: "formatting",
    title: "Court Document Formatting",
    description: "Apply proper tenth-lining and pagination for court submission",
    confidence: 98,
    category: "Court Rules",
  },
  {
    id: "suggest3",
    type: "legal_precedent",
    title: "Relevant Case Law",
    description: "Include reference to Muruatetu v Republic for constitutional arguments",
    confidence: 87,
    category: "Precedents",
  },
]

// Document versions
const documentVersions = [
  {
    id: "v1",
    version: "1.0",
    author: "L. Njoroge",
    timestamp: "2024-07-12 14:30",
    changes: "Initial draft created",
    status: "current",
  },
  {
    id: "v2",
    version: "0.9",
    author: "M. Wanjiku",
    timestamp: "2024-07-12 13:15",
    changes: "Added legal precedents section",
    status: "previous",
  },
  {
    id: "v3",
    version: "0.8",
    author: "L. Njoroge",
    timestamp: "2024-07-12 11:45",
    changes: "Initial structure and outline",
    status: "previous",
  },
]

// Signature requests
const signatureRequests = [
  {
    id: "sig1",
    name: "Client Signature",
    email: "client@example.com",
    status: "pending",
    requestedBy: "L. Njoroge",
    dueDate: "2024-07-15",
    type: "signature",
  },
  {
    id: "sig2",
    name: "Witness Signature",
    email: "witness@example.com",
    status: "completed",
    requestedBy: "M. Wanjiku",
    completedDate: "2024-07-11",
    type: "signature",
  },
  {
    id: "sig3",
    name: "Notary Stamp",
    email: "notary@example.com",
    status: "pending",
    requestedBy: "L. Njoroge",
    dueDate: "2024-07-14",
    type: "stamp",
  },
]

export default function DocumentDraftPage() {
  const { id } = useParams<{ id: string }>()
  const router = useRouter()
  const initialDocument = sampleDocuments[id]

  const [activeTab, setActiveTab] = useState<"editor" | "ai" | "collaborate" | "format" | "signatures">("editor")
  const [documentTitle, setDocumentTitle] = useState(initialDocument?.title || "Untitled Document")
  const [documentContent, setDocumentContent] = useState(initialDocument?.content || "")
  const [showTemplateModal, setShowTemplateModal] = useState(false)
  const [showCollaborateModal, setShowCollaborateModal] = useState(false)
  const [showSignatureModal, setShowSignatureModal] = useState(false)
  const [selectedTemplate, setSelectedTemplate] = useState("")
  const [aiPrompt, setAiPrompt] = useState("")
  const [isGenerating, setIsGenerating] = useState(false)

  // Collaboration modal state
  const [inviteEmail, setInviteEmail] = useState("")
  const [inviteRole, setInviteRole] = useState("")
  const [inviteMessage, setInviteMessage] = useState("")

  // Signature modal state
  const [signatureType, setSignatureType] = useState("")
  const [signerEmail, setSignerEmail] = useState("")
  const [signerName, setSignerName] = useState("")
  const [signatureDueDate, setSignatureDueDate] = useState("")

  // Update state when initialDocument changes (e.g., on page load or ID change)
  useEffect(() => {
    if (initialDocument) {
      setDocumentTitle(initialDocument.title)
      setDocumentContent(initialDocument.content)
    } else {
      setDocumentTitle("Untitled Document")
      setDocumentContent("")
    }
  }, [initialDocument])

  // Error state for document not found
  if (!initialDocument && id) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-6 bg-gradient-to-br from-white via-gray-100 to-gray-200">
        <Card className="border border-red-200 bg-red-50 text-red-800 p-8">
          <CardTitle className="mb-2">Document not found</CardTitle>
          <p className="text-body">No document exists for ID “{id}”.</p>
          <Button className="mt-6" onClick={() => router.push("/files")}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to files
          </Button>
        </Card>
      </div>
    )
  }

  const handleGenerateDocument = async () => {
    if (!selectedTemplate || !aiPrompt) return

    setIsGenerating(true)
    // Simulate AI generation
    setTimeout(() => {
      const template = documentTemplates.find((t) => t.id === selectedTemplate)
      setDocumentTitle(`${template?.name} - AI Generated`)
      setDocumentContent(`# ${template?.name}

Generated based on: "${aiPrompt}"

## Document Content

This is an AI-generated ${template?.name.toLowerCase()} based on your requirements. The document includes:

1. **Introduction and Parties**
   - Detailed party information
   - Legal capacity and authority

2. **Terms and Conditions**
   - Comprehensive terms based on your specifications
   - Legal compliance and best practices

3. **Legal Provisions**
   - Standard legal clauses
   - Risk mitigation provisions

4. **Execution and Signatures**
   - Signature blocks
   - Witness requirements

---

*This document was generated using AI assistance and should be reviewed by a qualified legal professional before use.*`)

      setIsGenerating(false)
      setShowTemplateModal(false)
      setActiveTab("editor")
    }, 3000)
  }

  const handleInviteCollaborator = () => {
    if (inviteEmail && inviteRole) {
      console.log("Inviting collaborator:", { inviteEmail, inviteRole, inviteMessage })
      alert(`Invitation sent to ${inviteEmail}! (Simulated)`)
      setInviteEmail("")
      setInviteRole("")
      setInviteMessage("")
      setShowCollaborateModal(false)
    }
  }

  const handleRequestSignature = () => {
    if (signatureType && signerEmail && signerName) {
      console.log("Requesting signature:", { signatureType, signerEmail, signerName, signatureDueDate })
      alert(`Signature request sent to ${signerName}! (Simulated)`)
      setSignatureType("")
      setSignerEmail("")
      setSignerName("")
      setSignatureDueDate("")
      setShowSignatureModal(false)
    }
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
          <Link href="/files">
            <Button
              variant="ghost"
              size="sm"
              className="h-8 w-8 sm:h-10 sm:w-10 p-0 bg-white/20 backdrop-blur-sm border border-gray-300/30 hover:bg-white/40 transition-all duration-300 flex-shrink-0"
            >
              <ArrowLeft className="h-4 w-4 sm:h-5 sm:w-5 text-gray-800" />
            </Button>
          </Link>
          <div className="min-w-0 flex-1">
            <Input
              value={documentTitle}
              onChange={(e) => setDocumentTitle(e.target.value)}
              className="text-base sm:text-lg font-semibold bg-transparent border-none p-0 h-auto focus-visible:ring-0 text-gray-900"
              placeholder="Document Title"
            />
            <div className="flex items-center gap-2 text-caption sm:text-body text-gray-600 flex-wrap">
              <span className="bg-green-100 text-green-700 px-2 py-0.5 rounded-full text-caption font-medium flex-shrink-0">
                Auto-saved
              </span>
              <span className="hidden sm:inline">Last saved 2 minutes ago</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 sm:gap-4 flex-shrink-0">
          <Button
            variant="ghost"
            size="sm"
            className="hidden sm:flex h-8 w-8 sm:h-10 sm:w-10 p-0 bg-white/20 backdrop-blur-sm border border-gray-300/30 hover:bg-white/40 transition-all duration-300"
          >
            <Share2 className="h-4 w-4 sm:h-5 sm:w-5 text-gray-800" />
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

      {/* Main Content */}
      <div className="flex-1 relative z-10 overflow-hidden">
        <div className="h-full flex">
          {/* Left Sidebar - Tools */}
          <div className="w-16 sm:w-20 bg-white/20 backdrop-blur-md border-r border-gray-300/30 flex flex-col items-center py-4 gap-2">
            <Button
              variant={activeTab === "editor" ? "default" : "ghost"}
              size="sm"
              className={`w-10 h-10 p-0 ${
                activeTab === "editor"
                  ? "bg-gray-900 text-white"
                  : "bg-white/20 backdrop-blur-sm border border-gray-300/30 hover:bg-white/40"
              } transition-all duration-300`}
              onClick={() => setActiveTab("editor")}
              title="Editor"
            >
              <FileText className="h-5 w-5" />
            </Button>
            <Button
              variant={activeTab === "ai" ? "default" : "ghost"}
              size="sm"
              className={`w-10 h-10 p-0 ${
                activeTab === "ai"
                  ? "bg-gray-900 text-white"
                  : "bg-white/20 backdrop-blur-sm border border-gray-300/30 hover:bg-white/40"
              } transition-all duration-300`}
              onClick={() => setActiveTab("ai")}
              title="AI Assistant"
            >
              <Brain className="h-5 w-5" />
            </Button>
            <Button
              variant={activeTab === "collaborate" ? "default" : "ghost"}
              size="sm"
              className={`w-10 h-10 p-0 ${
                activeTab === "collaborate"
                  ? "bg-gray-900 text-white"
                  : "bg-white/20 backdrop-blur-sm border border-gray-300/30 hover:bg-white/40"
              } transition-all duration-300`}
              onClick={() => setActiveTab("collaborate")}
              title="Collaborate"
            >
              <Users className="h-5 w-5" />
            </Button>
            <Button
              variant={activeTab === "format" ? "default" : "ghost"}
              size="sm"
              className={`w-10 h-10 p-0 ${
                activeTab === "format"
                  ? "bg-gray-900 text-white"
                  : "bg-white/20 backdrop-blur-sm border border-gray-300/30 hover:bg-white/40"
              } transition-all duration-300`}
              onClick={() => setActiveTab("format")}
              title="Court Format"
            >
              <Gavel className="h-5 w-5" />
            </Button>
            <Button
              variant={activeTab === "signatures" ? "default" : "ghost"}
              size="sm"
              className={`w-10 h-10 p-0 ${
                activeTab === "signatures"
                  ? "bg-gray-900 text-white"
                  : "bg-white/20 backdrop-blur-sm border border-gray-300/30 hover:bg-white/40"
              } transition-all duration-300`}
              onClick={() => setActiveTab("signatures")}
              title="Signatures"
            >
              <FileSignature className="h-5 w-5" />
            </Button>
          </div>

          {/* Main Editor Area */}
          <div className="flex-1 flex flex-col">
            {/* Toolbar */}
            <div className="h-12 bg-white/20 backdrop-blur-md border-b border-gray-300/30 flex items-center px-4 gap-2 overflow-x-auto">
              <div className="flex items-center gap-1">
                <Button
                  size="sm"
                  className="bg-blue-600 hover:bg-blue-700 text-white h-8 px-3"
                  onClick={() => setShowTemplateModal(true)}
                >
                  <Wand2 className="h-4 w-4 mr-1" />
                  AI Generate
                </Button>
                <Separator orientation="vertical" className="h-6 mx-2" />
                <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                  <Bold className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                  <Italic className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                  <Underline className="h-4 w-4" />
                </Button>
                <Separator orientation="vertical" className="h-6 mx-2" />
                <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                  <AlignLeft className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                  <AlignCenter className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                  <AlignRight className="h-4 w-4" />
                </Button>
                <Separator orientation="vertical" className="h-6 mx-2" />
                <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                  <List className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                  <ListOrdered className="h-4 w-4" />
                </Button>
              </div>
              <div className="ml-auto flex items-center gap-2">
                <Button variant="ghost" size="sm" className="h-8 px-3">
                  <Save className="h-4 w-4 mr-1" />
                  Save
                </Button>
                <Button variant="ghost" size="sm" className="h-8 px-3">
                  <Download className="h-4 w-4 mr-1" />
                  Export
                </Button>
              </div>
            </div>

            {/* Editor Content */}
            <div className="flex-1 p-6 overflow-y-auto">
              <div className="max-w-4xl mx-auto">
                <div className="bg-white/40 backdrop-blur-sm border border-gray-300/30 rounded-lg shadow-xl min-h-[800px] p-8">
                  <Textarea
                    value={documentContent}
                    onChange={(e) => setDocumentContent(e.target.value)}
                    placeholder="Start typing your document here, or use AI Generate to create a document from a template..."
                    className="w-full min-h-[700px] border-none bg-transparent resize-none focus-visible:ring-0 text-gray-900 leading-relaxed"
                    style={{ fontFamily: "Times New Roman, serif", fontSize: "14px", lineHeight: "1.6" }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Sidebar - Context Panel */}
          <div className="w-80 bg-white/20 backdrop-blur-md border-l border-gray-300/30 flex flex-col">
            {activeTab === "ai" && (
              <div className="flex-1 flex flex-col">
                <div className="p-4 border-b border-gray-300/30">
                  <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                    <Brain className="h-5 w-5 text-blue-600" />
                    AI Legal Assistant
                  </h3>
                </div>
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                  {/* AI Prompt */}
                  <div className="space-y-2">
                    <label className="text-body font-medium text-gray-700">Ask AI Assistant</label>
                    <div className="flex gap-2">
                      <Input
                        value={aiPrompt}
                        onChange={(e) => setAiPrompt(e.target.value)}
                        placeholder="Ask for legal advice, clauses, or formatting..."
                        className="flex-1"
                      />
                      <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
                        <Send className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>

                  {/* AI Suggestions */}
                  <div className="space-y-3">
                    <h4 className="text-body font-semibold text-gray-800">AI Suggestions</h4>
                    {aiSuggestions.map((suggestion) => (
                      <div
                        key={suggestion.id}
                        className="p-3 bg-white/30 backdrop-blur-sm rounded-lg border border-gray-200/30"
                      >
                        <div className="flex items-start justify-between mb-2">
                          <h5 className="text-body font-medium text-gray-800">{suggestion.title}</h5>
                          <span className="text-caption bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full">
                            {suggestion.confidence}%
                          </span>
                        </div>
                        <p className="text-caption text-gray-600 mb-2">{suggestion.description}</p>
                        <div className="flex items-center justify-between">
                          <span className="text-caption text-gray-500">{suggestion.category}</span>
                          <Button size="sm" variant="ghost" className="h-6 px-2 text-caption">
                            Apply
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Quick Actions */}
                  <div className="space-y-3">
                    <h4 className="text-body font-semibold text-gray-800">Quick Actions</h4>
                    <div className="grid grid-cols-2 gap-2">
                      <Button variant="outline" size="sm" className="h-8 text-caption bg-transparent">
                        <Scale className="h-3 w-3 mr-1" />
                        Legal Check
                      </Button>
                      <Button variant="outline" size="sm" className="h-8 text-caption bg-transparent">
                        <BookOpen className="h-3 w-3 mr-1" />
                        Find Cases
                      </Button>
                      <Button variant="outline" size="sm" className="h-8 text-caption bg-transparent">
                        <Target className="h-3 w-3 mr-1" />
                        Improve
                      </Button>
                      <Button variant="outline" size="sm" className="h-8 text-caption bg-transparent">
                        <Sparkles className="h-3 w-3 mr-1" />
                        Enhance
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "collaborate" && (
              <div className="flex-1 flex flex-col">
                <div className="p-4 border-b border-gray-300/30">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                      <Users className="h-5 w-5 text-blue-600" />
                      Collaboration
                    </h3>
                    <Button
                      size="sm"
                      className="bg-blue-600 hover:bg-blue-700 text-white"
                      onClick={() => setShowCollaborateModal(true)}
                    >
                      <UserPlus className="h-4 w-4 mr-1" />
                      Invite
                    </Button>
                  </div>
                </div>
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                  {/* Active Collaborators */}
                  <div className="space-y-3">
                    <h4 className="text-body font-semibold text-gray-800">Active Collaborators</h4>
                    {collaborators.map((collaborator) => (
                      <div
                        key={collaborator.id}
                        className="flex items-center gap-3 p-3 bg-white/30 backdrop-blur-sm rounded-lg border border-gray-200/30"
                      >
                        <div className="relative">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white text-body font-medium">
                            {collaborator.avatar}
                          </div>
                          <div
                            className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-white ${
                              collaborator.status === "online"
                                ? "bg-green-500"
                                : collaborator.status === "away"
                                  ? "bg-yellow-500"
                                  : "bg-gray-400"
                            }`}
                          />
                        </div>
                        <div className="flex-1">
                          <div className="text-body font-medium text-gray-800">{collaborator.name}</div>
                          <div className="text-caption text-gray-600">{collaborator.role}</div>
                          <div className="text-caption text-gray-500">{collaborator.lastSeen}</div>
                        </div>
                        <div className="text-caption bg-gray-100 text-gray-700 px-2 py-1 rounded">
                          {collaborator.permissions}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Recent Activity */}
                  <div className="space-y-3">
                    <h4 className="text-body font-semibold text-gray-800">Recent Activity</h4>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-caption text-gray-600">
                        <div className="w-2 h-2 bg-green-500 rounded-full" />
                        <span>M. Wanjiku added a comment</span>
                        <span className="text-gray-500">5 min ago</span>
                      </div>
                      <div className="flex items-center gap-2 text-caption text-gray-600">
                        <div className="w-2 h-2 bg-blue-500 rounded-full" />
                        <span>L. Njoroge edited paragraph 3</span>
                        <span className="text-gray-500">12 min ago</span>
                      </div>
                      <div className="flex items-center gap-2 text-caption text-gray-600">
                        <div className="w-2 h-2 bg-purple-500 rounded-full" />
                        <span>P. Kamau viewed document</span>
                        <span className="text-gray-500">1 hour ago</span>
                      </div>
                    </div>
                  </div>

                  {/* Document Versions */}
                  <div className="space-y-3">
                    <h4 className="text-body font-semibold text-gray-800">Version History</h4>
                    {documentVersions.map((version) => (
                      <div
                        key={version.id}
                        className={`p-3 rounded-lg border ${
                          version.status === "current"
                            ? "bg-green-50/80 border-green-200/50"
                            : "bg-white/30 border-gray-200/30"
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-body font-medium text-gray-800">v{version.version}</span>
                          {version.status === "current" && (
                            <span className="text-caption bg-green-100 text-green-700 px-2 py-0.5 rounded-full">
                              Current
                            </span>
                          )}
                        </div>
                        <div className="text-caption text-gray-600 mb-1">{version.changes}</div>
                        <div className="text-caption text-gray-500">
                          {version.author} • {version.timestamp}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === "format" && (
              <div className="flex-1 flex flex-col">
                <div className="p-4 border-b border-gray-300/30">
                  <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                    <Gavel className="h-5 w-5 text-blue-600" />
                    Court Formatting
                  </h3>
                </div>
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                  {/* Court Document Settings */}
                  <div className="space-y-3">
                    <h4 className="text-body font-semibold text-gray-800">Document Type</h4>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select court document type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="petition">Court Petition</SelectItem>
                        <SelectItem value="motion">Motion</SelectItem>
                        <SelectItem value="affidavit">Affidavit</SelectItem>
                        <SelectItem value="pleading">Pleading</SelectItem>
                        <SelectItem value="brief">Legal Brief</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Tenth Lining */}
                  <div className="space-y-3">
                    <h4 className="text-body font-semibold text-gray-800">Tenth Lining</h4>
                    <div className="grid grid-cols-2 gap-2">
                      <Button variant="outline" size="sm" className="h-8 text-caption bg-transparent">
                        <Hash className="h-3 w-3 mr-1" />
                        Apply Lines
                      </Button>
                      <Button variant="outline" size="sm" className="h-8 text-caption bg-transparent">
                        <X className="h-3 w-3 mr-1" />
                        Remove Lines
                      </Button>
                    </div>
                    <div className="text-caption text-gray-600">
                      Tenth lining helps with court document formatting and line referencing.
                    </div>
                  </div>

                  {/* Pagination */}
                  <div className="space-y-3">
                    <h4 className="text-body font-semibold text-gray-800">Pagination</h4>
                    <div className="grid grid-cols-2 gap-2">
                      <Button variant="outline" size="sm" className="h-8 text-caption bg-transparent">
                        <FileText className="h-3 w-3 mr-1" />
                        Add Pages
                      </Button>
                      <Button variant="outline" size="sm" className="h-8 text-caption bg-transparent">
                        <Layout className="h-3 w-3 mr-1" />
                        Format
                      </Button>
                    </div>
                  </div>

                  {/* Document Actions */}
                  <div className="space-y-3">
                    <h4 className="text-body font-semibold text-gray-800">Document Actions</h4>
                    <div className="grid grid-cols-2 gap-2">
                      <Button variant="outline" size="sm" className="h-8 text-caption bg-transparent">
                        <Merge className="h-3 w-3 mr-1" />
                        Merge
                      </Button>
                      <Button variant="outline" size="sm" className="h-8 text-caption bg-transparent">
                        <Scissors className="h-3 w-3 mr-1" />
                        Split
                      </Button>
                      <Button variant="outline" size="sm" className="h-8 text-caption bg-transparent">
                        <Copy className="h-3 w-3 mr-1" />
                        Duplicate
                      </Button>
                      <Button variant="outline" size="sm" className="h-8 text-caption bg-transparent">
                        <Printer className="h-3 w-3 mr-1" />
                        Print
                      </Button>
                    </div>
                  </div>

                  {/* Court Rules Compliance */}
                  <div className="space-y-3">
                    <h4 className="text-body font-semibold text-gray-800">Compliance Check</h4>
                    <div className="p-3 bg-green-50/80 backdrop-blur-sm rounded-lg border border-green-200/30">
                      <div className="flex items-center gap-2 mb-2">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <span className="text-body font-medium text-green-800">Court Rules Compliant</span>
                      </div>
                      <div className="text-caption text-green-700">Document meets High Court formatting requirements</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "signatures" && (
              <div className="flex-1 flex flex-col">
                <div className="p-4 border-b border-gray-300/30">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                      <FileSignature className="h-5 w-5 text-blue-600" />
                      Signatures & Stamps
                    </h3>
                    <Button
                      size="sm"
                      className="bg-blue-600 hover:bg-blue-700 text-white"
                      onClick={() => setShowSignatureModal(true)}
                    >
                      <Plus className="h-4 w-4 mr-1" />
                      Request
                    </Button>
                  </div>
                </div>
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                  {/* Signature Requests */}
                  <div className="space-y-3">
                    <h4 className="text-body font-semibold text-gray-800">Signature Requests</h4>
                    {signatureRequests.map((request) => (
                      <div
                        key={request.id}
                        className="p-3 bg-white/30 backdrop-blur-sm rounded-lg border border-gray-200/30"
                      >
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex items-center gap-2">
                            {request.type === "signature" ? (
                              <PenTool className="h-4 w-4 text-blue-600" />
                            ) : (
                              <Stamp className="h-4 w-4 text-purple-600" />
                            )}
                            <span className="text-body font-medium text-gray-800">{request.name}</span>
                          </div>
                          <span
                            className={`text-caption px-2 py-0.5 rounded-full ${
                              request.status === "completed"
                                ? "bg-green-100 text-green-700"
                                : request.status === "pending"
                                  ? "bg-orange-100 text-orange-700"
                                  : "bg-gray-100 text-gray-700"
                            }`}
                          >
                            {request.status}
                          </span>
                        </div>
                        <div className="text-caption text-gray-600 mb-1">{request.email}</div>
                        <div className="text-caption text-gray-500">
                          Requested by {request.requestedBy}
                          {request.status === "completed"
                            ? ` • Completed ${request.completedDate}`
                            : ` • Due ${request.dueDate}`}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Digital Signature Tools */}
                  <div className="space-y-3">
                    <h4 className="text-body font-semibold text-gray-800">Digital Tools</h4>
                    <div className="grid grid-cols-2 gap-2">
                      <Button variant="outline" size="sm" className="h-8 text-caption bg-transparent">
                        <PenTool className="h-3 w-3 mr-1" />
                        Sign Now
                      </Button>
                      <Button variant="outline" size="sm" className="h-8 text-caption bg-transparent">
                        <Stamp className="h-3 w-3 mr-1" />
                        Add Stamp
                      </Button>
                      <Button variant="outline" size="sm" className="h-8 text-caption bg-transparent">
                        <Calendar className="h-3 w-3 mr-1" />
                        Date Stamp
                      </Button>
                      <Button variant="outline" size="sm" className="h-8 text-caption bg-transparent">
                        <Star className="h-3 w-3 mr-1" />
                        Notarize
                      </Button>
                    </div>
                  </div>

                  {/* Signature Verification */}
                  <div className="space-y-3">
                    <h4 className="text-body font-semibold text-gray-800">Verification</h4>
                    <div className="p-3 bg-blue-50/80 backdrop-blur-sm rounded-lg border border-blue-200/30">
                      <div className="flex items-center gap-2 mb-2">
                        <CheckCircle className="h-4 w-4 text-blue-600" />
                        <span className="text-body font-medium text-blue-800">Blockchain Verified</span>
                      </div>
                      <div className="text-caption text-blue-700">
                        All signatures are cryptographically secured and legally binding
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "editor" && (
              <div className="flex-1 flex flex-col">
                <div className="p-4 border-b border-gray-300/30">
                  <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                    <FileText className="h-5 w-5 text-blue-600" />
                    Document Info
                  </h3>
                </div>
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                  {/* Document Stats */}
                  <div className="space-y-3">
                    <h4 className="text-body font-semibold text-gray-800">Statistics</h4>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="p-3 bg-white/30 backdrop-blur-sm rounded-lg border border-gray-200/30">
                        <div className="text-lg font-semibold text-gray-900">
                          {documentContent.split(" ").filter((word) => word.length > 0).length}
                        </div>
                        <div className="text-caption text-gray-600">Words</div>
                      </div>
                      <div className="p-3 bg-white/30 backdrop-blur-sm rounded-lg border border-gray-200/30">
                        <div className="text-lg font-semibold text-gray-900">{documentContent.length}</div>
                        <div className="text-caption text-gray-600">Characters</div>
                      </div>
                      <div className="p-3 bg-white/30 backdrop-blur-sm rounded-lg border border-gray-200/30">
                        <div className="text-lg font-semibold text-gray-900">
                          {documentContent.split("\n").filter((line) => line.trim().length > 0).length}
                        </div>
                        <div className="text-caption text-gray-600">Paragraphs</div>
                      </div>
                      <div className="p-3 bg-white/30 backdrop-blur-sm rounded-lg border border-gray-200/30">
                        <div className="text-lg font-semibold text-gray-900">
                          {Math.ceil(documentContent.split(" ").filter((word) => word.length > 0).length / 250)}
                        </div>
                        <div className="text-caption text-gray-600">Pages</div>
                      </div>
                    </div>
                  </div>

                  {/* Quick Actions */}
                  <div className="space-y-3">
                    <h4 className="text-body font-semibold text-gray-800">Quick Actions</h4>
                    <div className="space-y-2">
                      <Button variant="outline" size="sm" className="w-full justify-start h-8 text-caption bg-transparent">
                        <Search className="h-3 w-3 mr-2" />
                        Find & Replace
                      </Button>
                      <Button variant="outline" size="sm" className="w-full justify-start h-8 text-caption bg-transparent">
                        <Type className="h-3 w-3 mr-2" />
                        Change Font
                      </Button>
                      <Button variant="outline" size="sm" className="w-full justify-start h-8 text-caption bg-transparent">
                        <Palette className="h-3 w-3 mr-2" />
                        Theme
                      </Button>
                      <Button variant="outline" size="sm" className="w-full justify-start h-8 text-caption bg-transparent">
                        <ZoomIn className="h-3 w-3 mr-2" />
                        Zoom In
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* AI Template Modal */}
      {showTemplateModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" onClick={() => setShowTemplateModal(false)} />
          <div className="relative bg-white rounded-lg shadow-2xl w-full max-w-2xl mx-auto border border-gray-200 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-4 border-b border-gray-200 sticky top-0 bg-white z-10">
              <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                <Robot className="h-5 w-5 text-blue-600" />
                AI Document Generator
              </h3>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowTemplateModal(false)}
                className="h-8 w-8 p-0 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
              >
                <X className="h-4 w-4 text-gray-600" />
              </Button>
            </div>

            <div className="p-4 space-y-4">
              <div>
                <label className="block text-body font-medium text-gray-700 mb-2">Select Document Type</label>
                <Select value={selectedTemplate} onValueChange={setSelectedTemplate}>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose a document template" />
                  </SelectTrigger>
                  <SelectContent>
                    {documentTemplates.map((template) => (
                      <SelectItem key={template.id} value={template.id}>
                        <div className="flex items-center gap-2">
                          <Brain className="h-4 w-4 text-blue-600" />
                          <div>
                            <div className="font-medium">{template.name}</div>
                            <div className="text-caption text-gray-500">{template.description}</div>
                          </div>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-body font-medium text-gray-700 mb-2">Describe Your Requirements</label>
                <Textarea
                  value={aiPrompt}
                  onChange={(e) => setAiPrompt(e.target.value)}
                  placeholder="Describe what you need in this document. Be specific about parties, terms, conditions, etc."
                  rows={4}
                  className="w-full"
                />
              </div>

              {selectedTemplate && (
                <div className="p-3 bg-blue-50/80 backdrop-blur-sm rounded-lg border border-blue-200/30">
                  <div className="flex items-center gap-2 mb-2">
                    <Sparkles className="h-4 w-4 text-blue-600" />
                    <span className="text-body font-medium text-blue-800">Template Info</span>
                  </div>
                  {(() => {
                    const template = documentTemplates.find((t) => t.id === selectedTemplate)
                    return template ? (
                      <div className="text-caption text-blue-700 space-y-1">
                        <div>Category: {template.category}</div>
                        <div>Estimated Time: {template.estimatedTime}</div>
                        <div>Complexity: {template.complexity}</div>
                      </div>
                    ) : null
                  })()}
                </div>
              )}

              <div className="flex justify-end pt-2">
                <Button
                  onClick={handleGenerateDocument}
                  disabled={!selectedTemplate || !aiPrompt || isGenerating}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                >
                  {isGenerating ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Wand2 className="h-4 w-4" />
                      Generate Document
                    </>
                  )}
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Collaborate Modal */}
      {showCollaborateModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/20 backdrop-blur-sm"
            onClick={() => setShowCollaborateModal(false)}
          />
          <div className="relative bg-white rounded-lg shadow-2xl w-full max-w-md mx-auto border border-gray-200">
            <div className="flex items-center justify-between p-4 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">Invite Collaborator</h3>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowCollaborateModal(false)}
                className="h-8 w-8 p-0 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
              >
                <X className="h-4 w-4 text-gray-600" />
              </Button>
            </div>

            <div className="p-4 space-y-4">
              <div>
                <label className="block text-body font-medium text-gray-700 mb-1">Email Address</label>
                <Input
                  type="email"
                  value={inviteEmail}
                  onChange={(e) => setInviteEmail(e.target.value)}
                  placeholder="colleague@lawfirm.com"
                  className="w-full"
                />
              </div>

              <div>
                <label className="block text-body font-medium text-gray-700 mb-1">Permission Level</label>
                <Select value={inviteRole} onValueChange={setInviteRole}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select permission level" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="edit">Can Edit</SelectItem>
                    <SelectItem value="comment">Can Comment</SelectItem>
                    <SelectItem value="view">View Only</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-body font-medium text-gray-700 mb-1">Message (Optional)</label>
                <Textarea
                  value={inviteMessage}
                  onChange={(e) => setInviteMessage(e.target.value)}
                  placeholder="Add a personal message..."
                  rows={3}
                  className="w-full"
                />
              </div>

              <div className="flex justify-end pt-2">
                <Button
                  onClick={handleInviteCollaborator}
                  disabled={!inviteEmail || !inviteRole}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                >
                  <Mail className="h-4 w-4" />
                  Send Invitation
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Signature Request Modal */}
      {showSignatureModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" onClick={() => setShowSignatureModal(false)} />
          <div className="relative bg-white rounded-lg shadow-2xl w-full max-w-md mx-auto border border-gray-200">
            <div className="flex items-center justify-between p-4 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">Request Signature</h3>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowSignatureModal(false)}
                className="h-8 w-8 p-0 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
              >
                <X className="h-4 w-4 text-gray-600" />
              </Button>
            </div>

            <div className="p-4 space-y-4">
              <div>
                <label className="block text-body font-medium text-gray-700 mb-1">Signature Type</label>
                <Select value={signatureType} onValueChange={setSignatureType}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select signature type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="signature">Digital Signature</SelectItem>
                    <SelectItem value="stamp">Official Stamp</SelectItem>
                    <SelectItem value="notary">Notary Seal</SelectItem>
                    <SelectItem value="witness">Witness Signature</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-body font-medium text-gray-700 mb-1">Signer Name</label>
                <Input
                  value={signerName}
                  onChange={(e) => setSignerName(e.target.value)}
                  placeholder="Full name of signer"
                  className="w-full"
                />
              </div>

              <div>
                <label className="block text-body font-medium text-gray-700 mb-1">Email Address</label>
                <Input
                  type="email"
                  value={signerEmail}
                  onChange={(e) => setSignerEmail(e.target.value)}
                  placeholder="signer@example.com"
                  className="w-full"
                />
              </div>

              <div>
                <label className="block text-body font-medium text-gray-700 mb-1">Due Date</label>
                <Input
                  type="date"
                  value={signatureDueDate}
                  onChange={(e) => setSignatureDueDate(e.target.value)}
                  min={new Date().toISOString().split("T")[0]}
                  className="w-full"
                />
              </div>

              <div className="flex justify-end pt-2">
                <Button
                  onClick={handleRequestSignature}
                  disabled={!signatureType || !signerEmail || !signerName}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                >
                  <Send className="h-4 w-4" />
                  Send Request
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
