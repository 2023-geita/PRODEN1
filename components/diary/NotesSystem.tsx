"use client"

import React, { useState, useRef, useEffect } from "react"
import { 
  Plus, 
  Save, 
  Edit3, 
  Clock, 
  User, 
  MessageSquare,
  Pin,
  Archive,
  Search,
  Filter
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"

interface Note {
  id: string
  content: string
  timestamp: string
  author: string
  authorId: string
  type: 'general' | 'action_item' | 'decision' | 'important' | 'follow_up'
  isPinned: boolean
  isArchived: boolean
  tags: string[]
  mentions: string[]
}

interface NotesSystemProps {
  eventId: string
  initialNotes?: Note[]
  currentUser: {
    id: string
    name: string
    initials: string
  }
  onNotesChange?: (notes: Note[]) => void
  isReadOnly?: boolean
  className?: string
}

const noteTypeConfig = {
  general: { 
    color: 'bg-gray-100 text-gray-800', 
    label: 'General',
    icon: MessageSquare
  },
  action_item: { 
    color: 'bg-orange-100 text-orange-800', 
    label: 'Action Item',
    icon: Plus
  },
  decision: { 
    color: 'bg-blue-100 text-blue-800', 
    label: 'Decision',
    icon: Edit3
  },
  important: { 
    color: 'bg-red-100 text-red-800', 
    label: 'Important',
    icon: Pin
  },
  follow_up: { 
    color: 'bg-green-100 text-green-800', 
    label: 'Follow-up',
    icon: Clock
  }
}

export const NotesSystem: React.FC<NotesSystemProps> = ({
  eventId,
  initialNotes = [],
  currentUser,
  onNotesChange,
  isReadOnly = false,
  className = ""
}) => {
  const [notes, setNotes] = useState<Note[]>(initialNotes)
  const [newNote, setNewNote] = useState("")
  const [newNoteType, setNewNoteType] = useState<Note['type']>('general')
  const [isAddingNote, setIsAddingNote] = useState(false)
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null)
  const [editingContent, setEditingContent] = useState("")
  const [searchQuery, setSearchQuery] = useState("")
  const [filterType, setFilterType] = useState<Note['type'] | 'all'>('all')
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    if (isAddingNote && textareaRef.current) {
      textareaRef.current.focus()
    }
  }, [isAddingNote])

  const handleAddNote = () => {
    if (!newNote.trim()) return

    const note: Note = {
      id: `note-${Date.now()}`,
      content: newNote.trim(),
      timestamp: new Date().toISOString(),
      author: currentUser.name,
      authorId: currentUser.id,
      type: newNoteType,
      isPinned: false,
      isArchived: false,
      tags: extractTags(newNote),
      mentions: extractMentions(newNote)
    }

    const updatedNotes = [note, ...notes]
    setNotes(updatedNotes)
    onNotesChange?.(updatedNotes)
    
    setNewNote("")
    setNewNoteType('general')
    setIsAddingNote(false)
  }

  const handleEditNote = (noteId: string) => {
    const note = notes.find(n => n.id === noteId)
    if (note) {
      setEditingNoteId(noteId)
      setEditingContent(note.content)
    }
  }

  const handleSaveEdit = () => {
    if (!editingContent.trim() || !editingNoteId) return

    const updatedNotes = notes.map(note => 
      note.id === editingNoteId 
        ? {
            ...note,
            content: editingContent.trim(),
            tags: extractTags(editingContent),
            mentions: extractMentions(editingContent)
          }
        : note
    )
    
    setNotes(updatedNotes)
    onNotesChange?.(updatedNotes)
    setEditingNoteId(null)
    setEditingContent("")
  }

  const handleTogglePin = (noteId: string) => {
    const updatedNotes = notes.map(note => 
      note.id === noteId ? { ...note, isPinned: !note.isPinned } : note
    )
    setNotes(updatedNotes)
    onNotesChange?.(updatedNotes)
  }

  const handleArchiveNote = (noteId: string) => {
    const updatedNotes = notes.map(note => 
      note.id === noteId ? { ...note, isArchived: !note.isArchived } : note
    )
    setNotes(updatedNotes)
    onNotesChange?.(updatedNotes)
  }

  const extractTags = (content: string): string[] => {
    const tagRegex = /#(\w+)/g
    const matches = content.match(tagRegex)
    return matches ? matches.map(tag => tag.substring(1)) : []
  }

  const extractMentions = (content: string): string[] => {
    const mentionRegex = /@(\w+)/g
    const matches = content.match(mentionRegex)
    return matches ? matches.map(mention => mention.substring(1)) : []
  }

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp)
    const now = new Date()
    const diffInHours = (now.getTime() - date.getTime()) / (1000 * 60 * 60)

    if (diffInHours < 1) {
      const minutes = Math.floor(diffInHours * 60)
      return `${minutes}m ago`
    } else if (diffInHours < 24) {
      return `${Math.floor(diffInHours)}h ago`
    } else {
      return date.toLocaleDateString()
    }
  }

  const filteredNotes = notes
    .filter(note => !note.isArchived)
    .filter(note => filterType === 'all' || note.type === filterType)
    .filter(note => 
      searchQuery === '' || 
      note.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      note.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
      note.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
    )
    .sort((a, b) => {
      if (a.isPinned && !b.isPinned) return -1
      if (!a.isPinned && b.isPinned) return 1
      return new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    })

  return (
    <div className={`space-y-4 ${className}`}>
      {/* Header with controls */}
      <div className="flex items-center justify-between">
        <h4 className="text-lg font-semibold text-gray-900">
          Notes & Comments ({filteredNotes.length})
        </h4>
        {!isReadOnly && (
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsAddingNote(true)}
            className="bg-blue-50 border-blue-200 text-blue-700 hover:bg-blue-100"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Note
          </Button>
        )}
      </div>

      {/* Search and Filter */}
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search notes..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <select
          value={filterType}
          onChange={(e) => setFilterType(e.target.value as Note['type'] | 'all')}
          className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        >
          <option value="all">All Types</option>
          {Object.entries(noteTypeConfig).map(([key, config]) => (
            <option key={key} value={key}>{config.label}</option>
          ))}
        </select>
      </div>

      {/* Add New Note */}
      {isAddingNote && !isReadOnly && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-3">
            <select
              value={newNoteType}
              onChange={(e) => setNewNoteType(e.target.value as Note['type'])}
              className="px-3 py-1 border border-blue-300 rounded text-sm bg-white"
            >
              {Object.entries(noteTypeConfig).map(([key, config]) => (
                <option key={key} value={key}>{config.label}</option>
              ))}
            </select>
            <div className="text-sm text-blue-600">
              Use #tags and @mentions
            </div>
          </div>
          <Textarea
            ref={textareaRef}
            value={newNote}
            onChange={(e) => setNewNote(e.target.value)}
            placeholder="Add your note... Use #tags for categorization and @mentions for team members"
            rows={3}
            className="border-blue-300 focus:border-blue-500 focus:ring-blue-500"
          />
          <div className="flex justify-end gap-2 mt-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setIsAddingNote(false)
                setNewNote("")
                setNewNoteType('general')
              }}
            >
              Cancel
            </Button>
            <Button
              size="sm"
              onClick={handleAddNote}
              disabled={!newNote.trim()}
              className="bg-blue-600 hover:bg-blue-700"
            >
              <Save className="h-4 w-4 mr-2" />
              Save Note
            </Button>
          </div>
        </div>
      )}

      {/* Notes List */}
      <div className="space-y-3 max-h-96 overflow-y-auto">
        {filteredNotes.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <MessageSquare className="h-12 w-12 mx-auto mb-3 text-gray-300" />
            <p>No notes yet. Add the first note to get started.</p>
          </div>
        ) : (
          filteredNotes.map((note) => {
            const typeConfig = noteTypeConfig[note.type]
            const TypeIcon = typeConfig.icon

            return (
              <div
                key={note.id}
                className={`border rounded-lg p-4 transition-all duration-200 ${
                  note.isPinned 
                    ? 'border-yellow-300 bg-yellow-50 shadow-sm' 
                    : 'border-gray-200 bg-white hover:border-gray-300'
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Badge className={`${typeConfig.color} text-xs`}>
                      <TypeIcon className="h-3 w-3 mr-1" />
                      {typeConfig.label}
                    </Badge>
                    {note.isPinned && (
                      <Pin className="h-4 w-4 text-yellow-600" />
                    )}
                  </div>
                  {!isReadOnly && (
                    <div className="flex items-center gap-1">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleTogglePin(note.id)}
                        className="h-8 w-8 p-0"
                      >
                        <Pin className={`h-4 w-4 ${note.isPinned ? 'text-yellow-600' : 'text-gray-400'}`} />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleEditNote(note.id)}
                        className="h-8 w-8 p-0"
                      >
                        <Edit3 className="h-4 w-4 text-gray-400" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleArchiveNote(note.id)}
                        className="h-8 w-8 p-0"
                      >
                        <Archive className="h-4 w-4 text-gray-400" />
                      </Button>
                    </div>
                  )}
                </div>

                {editingNoteId === note.id ? (
                  <div className="space-y-3">
                    <Textarea
                      value={editingContent}
                      onChange={(e) => setEditingContent(e.target.value)}
                      rows={3}
                      className="border-blue-300 focus:border-blue-500 focus:ring-blue-500"
                    />
                    <div className="flex justify-end gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                          setEditingNoteId(null)
                          setEditingContent("")
                        }}
                      >
                        Cancel
                      </Button>
                      <Button
                        size="sm"
                        onClick={handleSaveEdit}
                        className="bg-blue-600 hover:bg-blue-700"
                      >
                        Save
                      </Button>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="text-gray-900 text-sm leading-relaxed mb-3">
                      {note.content}
                    </div>

                    {/* Tags and Mentions */}
                    {(note.tags.length > 0 || note.mentions.length > 0) && (
                      <div className="flex flex-wrap gap-1 mb-3">
                        {note.tags.map((tag) => (
                          <Badge key={tag} variant="secondary" className="text-xs">
                            #{tag}
                          </Badge>
                        ))}
                        {note.mentions.map((mention) => (
                          <Badge key={mention} variant="outline" className="text-xs">
                            @{mention}
                          </Badge>
                        ))}
                      </div>
                    )}

                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 bg-gray-200 rounded-full flex items-center justify-center text-xs font-medium">
                          {currentUser.initials}
                        </div>
                        <span>{note.author}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        <span>{formatTimestamp(note.timestamp)}</span>
                      </div>
                    </div>
                  </>
                )}
              </div>
            )
          })
        )}
      </div>
    </div>
  )
}