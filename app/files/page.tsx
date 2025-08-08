"use client"

import type React from "react"
import { ArrowLeft, Bell, User, Paperclip, Eye, Edit, MoreHorizontal, Upload, X, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea" // Import Textarea
import { Checkbox } from "@/components/ui/checkbox" // Import Checkbox
import { useState } from "react"
import { useRouter } from "next/navigation" // Import useRouter

// Enhanced legal case data with all file information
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
    client: "Peter Mwangi",
    dateOpened: "2024-06-01",
    estimatedValue: "KSh 2,500,000",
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
    client: "ABC Limited",
    dateOpened: "2024-06-15",
    estimatedValue: "KSh 5,000,000",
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
    client: "Sarah Njeri",
    dateOpened: "2024-05-20",
    estimatedValue: "KSh 800,000",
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
    client: "James Mutua",
    dateOpened: "2024-06-10",
    estimatedValue: "KSh 300,000",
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
    client: "Civil Rights Organization",
    dateOpened: "2024-06-05",
    estimatedValue: "KSh 1,200,000",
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
    client: "Kimani Family",
    dateOpened: "2024-05-15",
    estimatedValue: "KSh 3,500,000",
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
    client: "Mary Wanjiku",
    dateOpened: "2024-06-20",
    estimatedValue: "KSh 450,000",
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
    client: "Tech Solutions Ltd",
    dateOpened: "2024-06-25",
    estimatedValue: "KSh 2,800,000",
  },
]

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

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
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
    const isValidPhone = (phone: string) => isNonEmptyString(phone) && /^\+?[0-9\s\-()]{7,20}$/.test(phone)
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
            className={`flex-1 py-2 sm:py-3 text-center text-input font-medium ${
              activeTab === "create" ? "text-blue-600 border-b-2 border-blue-600" : "text-gray-600 hover:text-gray-800"
            }`}
            onClick={() => setActiveTab("create")}
          >
            Create New File
          </button>
          <button
            className={`flex-1 py-2 sm:py-3 text-center text-input font-medium ${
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
            <div>
              {/* File Name / Title */}
              <div>
                <label className="block text-caption sm:text-label text-gray-700 mb-1">File Name / Title</label>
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
                  <label className="block text-caption sm:text-label text-gray-700 mb-1">File Type</label>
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
                  <label className="block text-caption sm:text-label text-gray-700 mb-1">Urgency</label>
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
                  <label className="block text-caption sm:text-label text-gray-700 mb-1">Assigned Lawyer</label>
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
                  <label className="block text-caption sm:text-label text-gray-700 mb-1">Jurisdiction</label>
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
                  <label className="block text-caption sm:text-label text-gray-700 mb-1">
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
                  <label className="block text-caption sm:text-label text-gray-700 mb-1">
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
                  <label className="block text-caption sm:text-label text-gray-700 mb-1">Client Name</label>
                  <Input
                    name="client"
                    placeholder="Enter client name"
                    value={newFile.client}
                    onChange={handleInputChange}
                    className="w-full text-input border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-caption sm:text-label text-gray-700 mb-1">Client Email</label>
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
                  <label className="block text-caption sm:text-label text-gray-700 mb-1">Client Phone</label>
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
                  <label className="block text-caption sm:text-label text-gray-700 mb-1">Client Address</label>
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
                <label className="block text-caption sm:text-label text-gray-700 mb-1">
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
                  <label className="block text-caption sm:text-label text-gray-700 mb-1">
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
                  <label className="block text-caption sm:text-label text-gray-700 mb-1">
                    Deposit Request Note
                  </label>
                  <Textarea
                    name="depositRequestNote"
                    placeholder="Any notes regarding deposit requests"
                    value={newFile.depositRequestNote}
                    onChange={handleInputChange}
                    className="w-full text-input border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 min-h-[60px] sm:min-h-[80px]"
                  />
                </div>
              </div>

              {/* Supporting Documents */}
              <div>
                <label className="block text-caption sm:text-label text-gray-700 mb-1">Supporting Documents</label>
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
                <label htmlFor="isCaseFiled" className="text-caption sm:text-label text-gray-700">
                  Is this case filed in court?
                </label>
              </div>

              {/* Court & Court File Number (Conditional) */}
              {newFile.isCaseFiled && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <div>
                    <label className="block text-caption sm:text-label text-gray-700 mb-1">Court</label>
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
                    <label className="block text-caption sm:text-label text-gray-700 mb-1">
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
                <label htmlFor="clientElectronicSignature" className="text-caption sm:text-label text-gray-700">
                  Client Electronic Signature Obtained
                </label>
              </div>
              {newFile.clientElectronicSignature && (
                <div>
                  <label className="block text-caption sm:text-label text-gray-700 mb-1">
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
                  <label className="block text-caption sm:text-label text-gray-700 mb-1">Date Opened</label>
                  <Input
                    type="date"
                    name="dateOpened"
                    value={newFile.dateOpened}
                    onChange={handleInputChange}
                    className="w-full text-input border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-caption sm:text-label text-gray-700 mb-1">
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
                  className={`w-full sm:w-auto px-4 sm:px-6 py-2 sm:py-2.5 rounded-md disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-input font-medium min-h-[40px] sm:min-h-[44px] transition-all duration-200
                    ${isCreating ? "bg-gray-900" : isCreateFormValid() ? "bg-blue-600 hover:bg-blue-700 text-white" : "bg-gray-400 text-gray-700 cursor-not-allowed"}
                  `}
                >
                  {isCreating ? (
                    <>
                      <div className="w-3 h-3 sm:w-4 sm:h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span className="hidden sm:inline">Creating File...</span>
                      <span className="sm:hidden">Creating...</span>
                    </>
                  ) : isCreateFormValid() ? (
                    <>
                      <ArrowRight className="h-4 w-4" />
                      <span className="hidden sm:inline">Create File</span>
                      <span className="sm:hidden">Create</span>
                    </>
                  ) : (
                    <span className="text-input">Fill all fields</span>
                  )}
                </Button>
              </div>
            </div>
          )}

          {activeTab === "upload" && (
            <div className="flex flex-col items-center justify-center p-4 sm:p-8 border border-dashed border-gray-300 rounded-lg bg-gray-50/50 h-48 sm:h-64">
              <Upload className="h-8 w-8 sm:h-12 sm:w-12 text-gray-400 mb-3 sm:mb-4" />
              <p className="text-gray-600 mb-3 sm:mb-4 text-center text-input">
                Drag & drop your document here, or click to upload
              </p>
              <Input type="file" onChange={handleFileChange} className="max-w-xs text-input" />
              {selectedFile && <p className="text-input text-gray-700 mt-2">Selected: {selectedFile.name}</p>}
              <Button
                onClick={handleUploadDocument}
                disabled={!selectedFile}
                className="mt-4 sm:mt-6 bg-gray-900 hover:bg-gray-800 text-white px-4 sm:px-6 py-2 rounded-md disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 text-input"
              >
                <Upload className="h-3 w-3 sm:h-4 sm:w-4" />
                Upload Document
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default function FilesPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [filterCourt, setFilterCourt] = useState("all")
  const [filterStatus, setFilterStatus] = useState("all")
  const [filterLawyer, setFilterLawyer] = useState("all")
  const [showNewFileModal, setShowNewFileModal] = useState(false)

  const router = useRouter()

  const filteredCases = legalCases.filter((case_) => {
    const matchesSearch =
      case_.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      case_.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      case_.assignedLawyer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      case_.stage.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesCourt = filterCourt === "all" || case_.court === filterCourt
    const matchesStatus = filterStatus === "all" || case_.stage.toLowerCase().includes(filterStatus.toLowerCase())
    const matchesLawyer = filterLawyer === "all" || case_.assignedLawyer === filterLawyer

    return matchesSearch && matchesCourt && matchesStatus && matchesLawyer
  })

  // Extract unique filter options
  const uniqueCourts = ["all", ...new Set(legalCases.map((case_) => case_.court))]
  const uniqueStages = ["all", ...new Set(legalCases.map((case_) => case_.stage))]
  const uniqueLawyers = ["all", ...new Set(legalCases.map((case_) => case_.assignedLawyer))]

  return (
    <div className="h-screen bg-gradient-to-br from-white via-gray-100 to-gray-200 overflow-hidden relative flex flex-col">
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
        <Button
          variant="ghost"
          size="sm"
          className="h-8 w-8 sm:h-10 sm:w-10 p-0 bg-white/20 backdrop-blur-sm border border-gray-300/30 hover:bg-white/40 transition-all duration-300"
          onClick={() => router.back()}
        >
          <ArrowLeft className="h-4 w-4 sm:h-5 sm:w-5 text-gray-800" />
        </Button>
        <h1 className="text-h1 text-gray-900">Files</h1>
        <div className="flex items-center gap-2 sm:gap-4">
          <Button
            variant="ghost"
            size="sm"
            className="h-8 w-8 sm:h-10 sm:w-10 p-0 bg-white/20 backdrop-blur-sm border border-gray-300/30 hover:bg-white/40 transition-all duration-300 relative"
          >
            <Bell className="h-4 w-4 sm:h-5 sm:w-5 text-gray-800" />
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-caption rounded-full h-4 w-4 flex items-center justify-center">
              3
            </span>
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

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto relative z-10 px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
        <Card className="bg-white/25 backdrop-blur-md border border-gray-300/25 shadow-xl shadow-black/10 flex flex-col h-full">
          <CardHeader className="pb-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-0">
              <CardTitle className="text-h3 flex items-center gap-3 text-gray-900">
                <Paperclip className="h-5 w-5 text-gray-700" />
                All Legal Files
              </CardTitle>
              <Button
                size="default"
                className="bg-gray-900 hover:bg-gray-800 text-white text-button h-9 px-4 border border-gray-700/30 transition-all duration-300 w-full sm:w-auto"
                onClick={() => setShowNewFileModal(true)}
              >
                New File
              </Button>
            </div>

            {/* Search and Filters */}
            <div className="mt-4 grid grid-cols-1 md:grid-cols-4 gap-3">
              <div className="col-span-full md:col-span-1">
                <Input
                  placeholder="Search files..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-white/50 border border-gray-300/50 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-body"
                />
              </div>
              <div className="col-span-full md:col-span-1">
                <Select value={filterCourt} onValueChange={setFilterCourt}>
                  <SelectTrigger className="w-full bg-white/50 border border-gray-300/50 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-body">
                    <SelectValue placeholder="Filter by Court" />
                  </SelectTrigger>
                  <SelectContent className="z-[101]">
                    {uniqueCourts.map((court) => (
                      <SelectItem key={court} value={court}>
                        {court === "all" ? "All Courts" : court}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="col-span-full md:col-span-1">
                <Select value={filterStatus} onValueChange={setFilterStatus}>
                  <SelectTrigger className="w-full bg-white/50 border border-gray-300/50 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-body">
                    <SelectValue placeholder="Filter by Status" />
                  </SelectTrigger>
                  <SelectContent className="z-[101]">
                    {uniqueStages.map((stage) => (
                      <SelectItem key={stage} value={stage}>
                        {stage === "all" ? "All Statuses" : stage}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="col-span-full md:col-span-1">
                <Select value={filterLawyer} onValueChange={setFilterLawyer}>
                  <SelectTrigger className="w-full bg-white/50 border border-gray-300/50 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-body">
                    <SelectValue placeholder="Filter by Lawyer" />
                  </SelectTrigger>
                  <SelectContent className="z-[101]">
                    {uniqueLawyers.map((lawyer) => (
                      <SelectItem key={lawyer} value={lawyer}>
                        {lawyer === "all" ? "All Lawyers" : lawyer}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardHeader>

          <CardContent className="pt-0 flex-1 overflow-y-auto min-h-0">
            <div className="rounded-md border border-gray-200/50 overflow-hidden">
              <Table>
                <TableHeader className="bg-gray-50/50 sticky top-0 z-10">
                  <TableRow className="hover:bg-gray-50/50">
                    <TableHead className="w-[120px] text-input text-gray-700 font-semibold">File ID</TableHead>
                    <TableHead className="text-input text-gray-700 font-semibold">Title</TableHead>
                    <TableHead className="hidden md:table-cell text-input text-gray-700 font-semibold">
                      Type
                    </TableHead>
                    <TableHead className="hidden lg:table-cell text-input text-gray-700 font-semibold">
                      Court
                    </TableHead>
                    <TableHead className="text-input text-gray-700 font-semibold">Status</TableHead>
                    <TableHead className="hidden sm:table-cell text-input text-gray-700 font-semibold">
                      Lawyer
                    </TableHead>
                    <TableHead className="text-right text-input text-gray-700 font-semibold">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredCases.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={7} className="text-center py-8 text-gray-500 text-body">
                        No files found matching your criteria.
                      </TableCell>
                    </TableRow>
                  ) : (
                    filteredCases.map((case_) => (
                      <TableRow
                        key={case_.id}
                        className="hover:bg-gray-100/50 cursor-pointer transition-colors"
                        onClick={() => router.push(`/file/${case_.id}`)}
                      >
                        <TableCell className="font-medium text-input text-gray-800">{case_.id}</TableCell>
                        <TableCell className="text-input text-gray-700">{case_.title}</TableCell>
                        <TableCell className="hidden md:table-cell text-input text-gray-700 capitalize">
                          {case_.type}
                        </TableCell>
                        <TableCell className="hidden lg:table-cell text-input text-gray-700">
                          {case_.court}
                        </TableCell>
                        <TableCell className="text-input">
                          <span
                            className={`px-2 py-0.5 rounded-full text-caption font-medium ${
                              case_.isOverdue
                                ? "bg-red-100 text-red-700"
                                : case_.urgency === "critical"
                                  ? "bg-orange-100 text-orange-700"
                                  : "bg-blue-100 text-blue-700"
                            }`}
                          >
                            {case_.stage}
                          </span>
                        </TableCell>
                        <TableCell className="hidden sm:table-cell text-input text-gray-700">
                          {case_.assignedLawyer}
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              className="h-7 w-7 p-0 text-gray-600 hover:bg-gray-200"
                              title="View Details"
                              onClick={(e) => {
                                e.stopPropagation()
                                router.push(`/file/${case_.id}`)
                              }}
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="h-7 w-7 p-0 text-gray-600 hover:bg-gray-200"
                              title="Edit File"
                              onClick={(e) => e.stopPropagation()}
                            >
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="h-7 w-7 p-0 text-gray-600 hover:bg-gray-200"
                              title="More Options"
                              onClick={(e) => e.stopPropagation()}
                            >
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>

      {showNewFileModal && <NewFileModal onClose={() => setShowNewFileModal(false)} />}
    </div>
  )
}
