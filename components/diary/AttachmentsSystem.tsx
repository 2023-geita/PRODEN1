"use client"

import React, { useState, useRef, useCallback } from "react"
import { 
  Upload, 
  File, 
  Image, 
  Video, 
  FileText, 
  Download, 
  Eye, 
  Trash2, 
  Plus,
  X,
  Camera,
  Mic,
  Paperclip,
  FolderOpen,
  AlertCircle
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"

interface Attachment {
  id: string
  name: string
  type: 'image' | 'video' | 'document' | 'audio' | 'other'
  size: number
  sizeFormatted: string
  url: string
  thumbnailUrl?: string
  uploadedAt: string
  uploadedBy: string
  mimeType: string
  description?: string
  tags: string[]
}

interface AttachmentsSystemProps {
  eventId: string
  initialAttachments?: Attachment[]
  onAttachmentsChange?: (attachments: Attachment[]) => void
  isReadOnly?: boolean
  maxFileSize?: number // in MB
  allowedTypes?: string[]
  className?: string
}

interface UploadProgress {
  fileId: string
  fileName: string
  progress: number
  status: 'uploading' | 'complete' | 'error'
  error?: string
}

const getFileIcon = (type: Attachment['type'], mimeType: string) => {
  switch (type) {
    case 'image':
      return Image
    case 'video':
      return Video
    case 'audio':
      return Mic
    case 'document':
      if (mimeType.includes('pdf')) return FileText
      return File
    default:
      return File
  }
}

const getFileType = (mimeType: string): Attachment['type'] => {
  if (mimeType.startsWith('image/')) return 'image'
  if (mimeType.startsWith('video/')) return 'video'
  if (mimeType.startsWith('audio/')) return 'audio'
  if (mimeType.includes('pdf') || 
      mimeType.includes('word') || 
      mimeType.includes('text') ||
      mimeType.includes('spreadsheet')) return 'document'
  return 'other'
}

const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes'
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i]
}

export const AttachmentsSystem: React.FC<AttachmentsSystemProps> = ({
  eventId,
  initialAttachments = [],
  onAttachmentsChange,
  isReadOnly = false,
  maxFileSize = 50, // 50MB default
  allowedTypes = ['image/*', 'video/*', 'audio/*', '.pdf', '.doc', '.docx', '.txt'],
  className = ""
}) => {
  const [attachments, setAttachments] = useState<Attachment[]>(initialAttachments)
  const [uploadProgress, setUploadProgress] = useState<UploadProgress[]>([])
  const [dragActive, setDragActive] = useState(false)
  const [selectedAttachment, setSelectedAttachment] = useState<Attachment | null>(null)
  const [showPreview, setShowPreview] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileSelect = useCallback((files: FileList | null) => {
    if (!files || isReadOnly) return

    Array.from(files).forEach(file => {
      // Validate file size
      if (file.size > maxFileSize * 1024 * 1024) {
        alert(`File ${file.name} is too large. Maximum size is ${maxFileSize}MB.`)
        return
      }

      // Validate file type
      const isAllowed = allowedTypes.some(type => {
        if (type.includes('*')) {
          return file.type.startsWith(type.split('*')[0])
        }
        return file.name.toLowerCase().endsWith(type) || file.type === type
      })

      if (!isAllowed) {
        alert(`File type not allowed: ${file.name}`)
        return
      }

      uploadFile(file)
    })
  }, [maxFileSize, allowedTypes, isReadOnly])

  const uploadFile = async (file: File) => {
    const fileId = `upload-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
    
    // Add to upload progress
    const progressItem: UploadProgress = {
      fileId,
      fileName: file.name,
      progress: 0,
      status: 'uploading'
    }
    setUploadProgress(prev => [...prev, progressItem])

    try {
      // Simulate file upload with progress
      for (let progress = 0; progress <= 100; progress += 10) {
        await new Promise(resolve => setTimeout(resolve, 100))
        setUploadProgress(prev => 
          prev.map(item => 
            item.fileId === fileId 
              ? { ...item, progress }
              : item
          )
        )
      }

      // Create attachment object
      const attachment: Attachment = {
        id: fileId,
        name: file.name,
        type: getFileType(file.type),
        size: file.size,
        sizeFormatted: formatFileSize(file.size),
        url: URL.createObjectURL(file), // In real app, this would be the uploaded file URL
        thumbnailUrl: file.type.startsWith('image/') ? URL.createObjectURL(file) : undefined,
        uploadedAt: new Date().toISOString(),
        uploadedBy: 'Current User', // In real app, get from auth context
        mimeType: file.type,
        description: '',
        tags: []
      }

      // Add to attachments
      const updatedAttachments = [...attachments, attachment]
      setAttachments(updatedAttachments)
      onAttachmentsChange?.(updatedAttachments)

      // Update progress to complete
      setUploadProgress(prev => 
        prev.map(item => 
          item.fileId === fileId 
            ? { ...item, status: 'complete' as const }
            : item
        )
      )

      // Remove from progress after delay
      setTimeout(() => {
        setUploadProgress(prev => prev.filter(item => item.fileId !== fileId))
      }, 2000)

    } catch (error) {
      setUploadProgress(prev => 
        prev.map(item => 
          item.fileId === fileId 
            ? { ...item, status: 'error' as const, error: 'Upload failed' }
            : item
        )
      )
    }
  }

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    
    if (e.dataTransfer.files) {
      handleFileSelect(e.dataTransfer.files)
    }
  }, [handleFileSelect])

  const handleRemoveAttachment = (attachmentId: string) => {
    const updatedAttachments = attachments.filter(att => att.id !== attachmentId)
    setAttachments(updatedAttachments)
    onAttachmentsChange?.(updatedAttachments)
  }

  const handlePreviewAttachment = (attachment: Attachment) => {
    setSelectedAttachment(attachment)
    setShowPreview(true)
  }

  const handleDownloadAttachment = (attachment: Attachment) => {
    // In a real app, this would trigger a download
    const link = document.createElement('a')
    link.href = attachment.url
    link.download = attachment.name
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <div className={`space-y-4 ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <h4 className="text-lg font-semibold text-gray-900">
          Attachments ({attachments.length})
        </h4>
        {!isReadOnly && (
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => fileInputRef.current?.click()}
              className="bg-green-50 border-green-200 text-green-700 hover:bg-green-100"
            >
              <Paperclip className="h-4 w-4 mr-2" />
              Add Files
            </Button>
            <input
              ref={fileInputRef}
              type="file"
              multiple
              className="hidden"
              accept={allowedTypes.join(',')}
              onChange={(e) => handleFileSelect(e.target.files)}
            />
          </div>
        )}
      </div>

      {/* Upload Area */}
      {!isReadOnly && (
        <div
          className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
            dragActive 
              ? 'border-blue-400 bg-blue-50' 
              : 'border-gray-300 hover:border-gray-400'
          }`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <Upload className="h-12 w-12 mx-auto mb-4 text-gray-400" />
          <p className="text-lg font-medium text-gray-900 mb-2">
            Drop files here or click to upload
          </p>
          <p className="text-sm text-gray-500 mb-4">
            Support for images, videos, documents and audio files up to {maxFileSize}MB
          </p>
          <Button
            variant="outline"
            onClick={() => fileInputRef.current?.click()}
            className="bg-white"
          >
            <FolderOpen className="h-4 w-4 mr-2" />
            Browse Files
          </Button>
        </div>
      )}

      {/* Upload Progress */}
      {uploadProgress.length > 0 && (
        <div className="space-y-2">
          {uploadProgress.map((progress) => (
            <div key={progress.fileId} className="bg-gray-50 rounded-lg p-3">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-900">
                  {progress.fileName}
                </span>
                <span className="text-sm text-gray-500">
                  {progress.status === 'uploading' && `${progress.progress}%`}
                  {progress.status === 'complete' && 'Complete'}
                  {progress.status === 'error' && 'Failed'}
                </span>
              </div>
              {progress.status === 'uploading' && (
                <Progress value={progress.progress} className="h-2" />
              )}
              {progress.status === 'error' && (
                <div className="flex items-center gap-2 text-red-600">
                  <AlertCircle className="h-4 w-4" />
                  <span className="text-sm">{progress.error}</span>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Attachments Grid */}
      {attachments.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {attachments.map((attachment) => {
            const FileIcon = getFileIcon(attachment.type, attachment.mimeType)
            
            return (
              <div key={attachment.id} className="border border-gray-200 rounded-lg p-4 hover:border-gray-300 transition-colors">
                {/* Preview/Icon */}
                <div className="flex items-center justify-center h-24 mb-3 bg-gray-50 rounded">
                  {attachment.thumbnailUrl ? (
                    <img
                      src={attachment.thumbnailUrl}
                      alt={attachment.name}
                      className="max-h-full max-w-full object-contain rounded"
                    />
                  ) : (
                    <FileIcon className="h-12 w-12 text-gray-400" />
                  )}
                </div>

                {/* File Info */}
                <div className="space-y-2">
                  <h5 className="font-medium text-gray-900 text-sm truncate" title={attachment.name}>
                    {attachment.name}
                  </h5>
                  
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <span>{attachment.sizeFormatted}</span>
                    <Badge variant="secondary" className="text-xs">
                      {attachment.type}
                    </Badge>
                  </div>

                  <div className="text-xs text-gray-500">
                    {new Date(attachment.uploadedAt).toLocaleDateString()}
                  </div>

                  {/* Actions */}
                  <div className="flex items-center justify-between pt-2">
                    <div className="flex gap-1">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handlePreviewAttachment(attachment)}
                        className="h-8 w-8 p-0"
                        title="Preview"
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDownloadAttachment(attachment)}
                        className="h-8 w-8 p-0"
                        title="Download"
                      >
                        <Download className="h-4 w-4" />
                      </Button>
                    </div>
                    {!isReadOnly && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleRemoveAttachment(attachment.id)}
                        className="h-8 w-8 p-0 text-red-600 hover:text-red-700"
                        title="Remove"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      ) : (
        <div className="text-center py-8 text-gray-500">
          <Paperclip className="h-12 w-12 mx-auto mb-3 text-gray-300" />
          <p>No attachments yet. Upload files to get started.</p>
        </div>
      )}

      {/* Preview Modal */}
      {showPreview && selectedAttachment && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-75">
          <div className="bg-white rounded-lg max-w-4xl max-h-[90vh] overflow-hidden">
            <div className="flex items-center justify-between p-4 border-b">
              <h3 className="text-lg font-semibold">{selectedAttachment.name}</h3>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowPreview(false)}
                className="h-8 w-8 p-0"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
            <div className="p-4 max-h-96 overflow-auto">
              {selectedAttachment.type === 'image' ? (
                <img
                  src={selectedAttachment.url}
                  alt={selectedAttachment.name}
                  className="max-w-full max-h-full object-contain mx-auto"
                />
              ) : selectedAttachment.type === 'video' ? (
                <video
                  src={selectedAttachment.url}
                  controls
                  className="max-w-full max-h-full mx-auto"
                />
              ) : (
                <div className="text-center py-8">
                  <FileText className="h-16 w-16 mx-auto mb-4 text-gray-400" />
                  <p className="text-gray-600">Preview not available for this file type</p>
                  <Button
                    className="mt-4"
                    onClick={() => handleDownloadAttachment(selectedAttachment)}
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Download to View
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}