"use client"

import React, { useState, useEffect } from "react"
import { 
  Users, 
  UserPlus, 
  Share2, 
  Crown, 
  Eye, 
  Edit, 
  MessageCircle,
  Bell,
  Check,
  X,
  Mail,
  Calendar,
  Clock,
  Shield
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"

interface TeamMember {
  id: string
  name: string
  email: string
  role: 'partner' | 'associate' | 'paralegal' | 'secretary' | 'intern'
  avatar?: string
  initials: string
  isOnline: boolean
  lastSeen?: string
}

interface Collaborator {
  memberId: string
  member: TeamMember
  permission: 'view' | 'edit' | 'admin'
  joinedAt: string
  invitedBy: string
  status: 'active' | 'pending' | 'declined'
}

interface ShareInvitation {
  id: string
  email: string
  permission: 'view' | 'edit' | 'admin'
  message?: string
  expiresAt: string
  status: 'pending' | 'accepted' | 'declined' | 'expired'
  sentAt: string
}

interface CollaborationSystemProps {
  eventId: string
  eventTitle: string
  initialCollaborators?: Collaborator[]
  currentUser: TeamMember
  onCollaboratorsChange?: (collaborators: Collaborator[]) => void
  isEventOwner?: boolean
  className?: string
}

const roleHierarchy = {
  partner: 5,
  associate: 4,
  paralegal: 3,
  secretary: 2,
  intern: 1
}

const permissionLabels = {
  view: { label: 'View Only', description: 'Can view event details and attachments', icon: Eye },
  edit: { label: 'Can Edit', description: 'Can edit event details and add notes', icon: Edit },
  admin: { label: 'Admin', description: 'Full access including managing collaborators', icon: Shield }
}

// Mock team members - in real app, this would come from API
const availableTeamMembers: TeamMember[] = [
  {
    id: 'lnjoroge',
    name: 'Lucy Njoroge',
    email: 'l.njoroge@denning.co.ke',
    role: 'partner',
    initials: 'LN',
    isOnline: true
  },
  {
    id: 'jmwangi',
    name: 'John Mwangi',
    email: 'j.mwangi@denning.co.ke',
    role: 'partner',
    initials: 'JM',
    isOnline: false,
    lastSeen: '2 hours ago'
  },
  {
    id: 'mwanjiku',
    name: 'Mary Wanjiku',
    email: 'm.wanjiku@denning.co.ke',
    role: 'associate',
    initials: 'MW',
    isOnline: true
  },
  {
    id: 'dwaweru',
    name: 'David Waweru',
    email: 'd.waweru@denning.co.ke',
    role: 'associate',
    initials: 'DW',
    isOnline: false,
    lastSeen: '1 day ago'
  },
  {
    id: 'pmutua',
    name: 'Paul Mutua',
    email: 'p.mutua@denning.co.ke',
    role: 'paralegal',
    initials: 'PM',
    isOnline: true
  }
]

export const CollaborationSystem: React.FC<CollaborationSystemProps> = ({
  eventId,
  eventTitle,
  initialCollaborators = [],
  currentUser,
  onCollaboratorsChange,
  isEventOwner = false,
  className = ""
}) => {
  const [collaborators, setCollaborators] = useState<Collaborator[]>(initialCollaborators)
  const [pendingInvitations, setPendingInvitations] = useState<ShareInvitation[]>([])
  const [isInviting, setIsInviting] = useState(false)
  const [inviteEmail, setInviteEmail] = useState("")
  const [invitePermission, setInvitePermission] = useState<'view' | 'edit' | 'admin'>('view')
  const [inviteMessage, setInviteMessage] = useState("")
  const [showTeamPicker, setShowTeamPicker] = useState(false)

  const canManageCollaborators = isEventOwner || 
    collaborators.find(c => c.memberId === currentUser.id)?.permission === 'admin'

  const handleInviteTeamMember = (member: TeamMember) => {
    // Check if already a collaborator
    if (collaborators.some(c => c.memberId === member.id)) {
      alert('This person is already a collaborator')
      return
    }

    const newCollaborator: Collaborator = {
      memberId: member.id,
      member,
      permission: invitePermission,
      joinedAt: new Date().toISOString(),
      invitedBy: currentUser.id,
      status: 'active'
    }

    const updatedCollaborators = [...collaborators, newCollaborator]
    setCollaborators(updatedCollaborators)
    onCollaboratorsChange?.(updatedCollaborators)
    setShowTeamPicker(false)
    
    // In real app, send notification to the invited member
    console.log(`Invited ${member.name} to collaborate on ${eventTitle}`)
  }

  const handleInviteByEmail = () => {
    if (!inviteEmail.trim()) return

    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(inviteEmail)) {
      alert('Please enter a valid email address')
      return
    }

    // Check if it's a team member
    const teamMember = availableTeamMembers.find(m => m.email === inviteEmail)
    if (teamMember) {
      handleInviteTeamMember(teamMember)
      setInviteEmail("")
      setInviteMessage("")
      return
    }

    // Create external invitation
    const invitation: ShareInvitation = {
      id: `inv-${Date.now()}`,
      email: inviteEmail,
      permission: invitePermission,
      message: inviteMessage,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(), // 7 days
      status: 'pending',
      sentAt: new Date().toISOString()
    }

    setPendingInvitations(prev => [...prev, invitation])
    setInviteEmail("")
    setInviteMessage("")
    setIsInviting(false)

    // In real app, send email invitation
    console.log(`Sent invitation to ${inviteEmail}`)
  }

  const handleRemoveCollaborator = (memberId: string) => {
    if (memberId === currentUser.id) {
      alert("You cannot remove yourself")
      return
    }

    const updatedCollaborators = collaborators.filter(c => c.memberId !== memberId)
    setCollaborators(updatedCollaborators)
    onCollaboratorsChange?.(updatedCollaborators)
  }

  const handleUpdatePermission = (memberId: string, newPermission: 'view' | 'edit' | 'admin') => {
    const collaborator = collaborators.find(c => c.memberId === memberId)
    if (!collaborator) return

    // Check hierarchy - can't give higher permissions than your own role
    const currentUserRole = roleHierarchy[currentUser.role]
    const targetMemberRole = roleHierarchy[collaborator.member.role]

    if (newPermission === 'admin' && currentUserRole <= targetMemberRole && !isEventOwner) {
      alert("You cannot grant admin permissions to someone with equal or higher role")
      return
    }

    const updatedCollaborators = collaborators.map(c => 
      c.memberId === memberId 
        ? { ...c, permission: newPermission }
        : c
    )
    setCollaborators(updatedCollaborators)
    onCollaboratorsChange?.(updatedCollaborators)
  }

  const handleCancelInvitation = (invitationId: string) => {
    setPendingInvitations(prev => prev.filter(inv => inv.id !== invitationId))
  }

  const getRoleColor = (role: TeamMember['role']) => {
    switch (role) {
      case 'partner': return 'bg-purple-100 text-purple-800'
      case 'associate': return 'bg-blue-100 text-blue-800'
      case 'paralegal': return 'bg-green-100 text-green-800'
      case 'secretary': return 'bg-yellow-100 text-yellow-800'
      case 'intern': return 'bg-gray-100 text-gray-800'
    }
  }

  const getPermissionColor = (permission: 'view' | 'edit' | 'admin') => {
    switch (permission) {
      case 'view': return 'bg-gray-100 text-gray-800'
      case 'edit': return 'bg-blue-100 text-blue-800'
      case 'admin': return 'bg-red-100 text-red-800'
    }
  }

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h4 className="text-lg font-semibold text-gray-900">
            Collaboration ({collaborators.length + (isEventOwner ? 1 : 0)} members)
          </h4>
          <p className="text-sm text-gray-600">
            Manage who can access and edit this event
          </p>
        </div>
        {canManageCollaborators && (
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsInviting(true)}
            className="bg-blue-50 border-blue-200 text-blue-700 hover:bg-blue-100"
          >
            <UserPlus className="h-4 w-4 mr-2" />
            Invite
          </Button>
        )}
      </div>

      {/* Current Collaborators */}
      <div className="space-y-3">
        {/* Event Owner */}
        <div className="flex items-center justify-between p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
          <div className="flex items-center gap-3">
            <Avatar className="h-8 w-8">
              <AvatarFallback className="text-sm font-medium bg-yellow-200 text-yellow-800">
                {currentUser.initials}
              </AvatarFallback>
            </Avatar>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-medium text-gray-900">{currentUser.name}</span>
                <Crown className="h-4 w-4 text-yellow-600" />
                {currentUser.isOnline && (
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                )}
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Badge className={getRoleColor(currentUser.role)}>
                  {currentUser.role}
                </Badge>
                <span>•</span>
                <span>{currentUser.email}</span>
              </div>
            </div>
          </div>
          <Badge className="bg-yellow-200 text-yellow-800">
            Owner
          </Badge>
        </div>

        {/* Collaborators */}
        {collaborators.map((collaborator) => {
          const PermissionIcon = permissionLabels[collaborator.permission].icon
          
          return (
            <div key={collaborator.memberId} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:border-gray-300 transition-colors">
              <div className="flex items-center gap-3">
                <Avatar className="h-8 w-8">
                  <AvatarFallback className="text-sm font-medium">
                    {collaborator.member.initials}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-gray-900">{collaborator.member.name}</span>
                    {collaborator.member.isOnline ? (
                      <div className="w-2 h-2 bg-green-500 rounded-full" title="Online"></div>
                    ) : (
                      <div className="w-2 h-2 bg-gray-300 rounded-full" title={`Last seen ${collaborator.member.lastSeen}`}></div>
                    )}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Badge className={getRoleColor(collaborator.member.role)}>
                      {collaborator.member.role}
                    </Badge>
                    <span>•</span>
                    <span>{collaborator.member.email}</span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                {canManageCollaborators ? (
                  <Select
                    value={collaborator.permission}
                    onValueChange={(value: 'view' | 'edit' | 'admin') => 
                      handleUpdatePermission(collaborator.memberId, value)
                    }
                  >
                    <SelectTrigger className="w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.entries(permissionLabels).map(([key, config]) => (
                        <SelectItem key={key} value={key}>
                          <div className="flex items-center gap-2">
                            <config.icon className="h-4 w-4" />
                            {config.label}
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                ) : (
                  <Badge className={getPermissionColor(collaborator.permission)}>
                    <PermissionIcon className="h-3 w-3 mr-1" />
                    {permissionLabels[collaborator.permission].label}
                  </Badge>
                )}
                
                {canManageCollaborators && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleRemoveCollaborator(collaborator.memberId)}
                    className="h-8 w-8 p-0 text-red-600 hover:text-red-700"
                    title="Remove collaborator"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                )}
              </div>
            </div>
          )
        })}
      </div>

      {/* Pending Invitations */}
      {pendingInvitations.length > 0 && (
        <div className="space-y-3">
          <h5 className="font-medium text-gray-900">Pending Invitations</h5>
          {pendingInvitations.map((invitation) => (
            <div key={invitation.id} className="flex items-center justify-between p-3 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex items-center gap-3">
                <Mail className="h-8 w-8 text-blue-600" />
                <div>
                  <div className="font-medium text-gray-900">{invitation.email}</div>
                  <div className="text-sm text-gray-600">
                    Invited {new Date(invitation.sentAt).toLocaleDateString()} • 
                    Expires {new Date(invitation.expiresAt).toLocaleDateString()}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Badge className={getPermissionColor(invitation.permission)}>
                  {permissionLabels[invitation.permission].label}
                </Badge>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleCancelInvitation(invitation.id)}
                  className="h-8 w-8 p-0 text-red-600 hover:text-red-700"
                  title="Cancel invitation"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Invite Modal */}
      {isInviting && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50">
          <div className="bg-white rounded-lg max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Invite Collaborator</h3>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsInviting(false)}
                className="h-8 w-8 p-0"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>

            <div className="space-y-4">
              {/* Email Input */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email Address
                </label>
                <Input
                  type="email"
                  value={inviteEmail}
                  onChange={(e) => setInviteEmail(e.target.value)}
                  placeholder="colleague@denning.co.ke"
                />
              </div>

              {/* Permission Level */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Permission Level
                </label>
                <Select value={invitePermission} onValueChange={(value: 'view' | 'edit' | 'admin') => setInvitePermission(value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.entries(permissionLabels).map(([key, config]) => (
                      <SelectItem key={key} value={key}>
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <config.icon className="h-4 w-4" />
                            {config.label}
                          </div>
                          <div className="text-xs text-gray-500">
                            {config.description}
                          </div>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Optional Message */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Message (Optional)
                </label>
                <Textarea
                  value={inviteMessage}
                  onChange={(e) => setInviteMessage(e.target.value)}
                  placeholder="Add a personal message to the invitation..."
                  rows={3}
                />
              </div>

              {/* Team Member Quick Pick */}
              <div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowTeamPicker(!showTeamPicker)}
                  className="w-full"
                >
                  <Users className="h-4 w-4 mr-2" />
                  Or choose from team members
                </Button>
                
                {showTeamPicker && (
                  <div className="mt-2 max-h-32 overflow-y-auto border border-gray-200 rounded">
                    {availableTeamMembers
                      .filter(member => !collaborators.some(c => c.memberId === member.id))
                      .filter(member => member.id !== currentUser.id)
                      .map(member => (
                        <div
                          key={member.id}
                          className="flex items-center justify-between p-2 hover:bg-gray-50 cursor-pointer"
                          onClick={() => handleInviteTeamMember(member)}
                        >
                          <div className="flex items-center gap-2">
                            <Avatar className="h-6 w-6">
                              <AvatarFallback className="text-xs">
                                {member.initials}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <div className="text-sm font-medium">{member.name}</div>
                              <div className="text-xs text-gray-500">{member.role}</div>
                            </div>
                          </div>
                          {member.isOnline && (
                            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          )}
                        </div>
                      ))}
                  </div>
                )}
              </div>

              {/* Actions */}
              <div className="flex justify-end gap-2 pt-4">
                <Button
                  variant="ghost"
                  onClick={() => setIsInviting(false)}
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleInviteByEmail}
                  disabled={!inviteEmail.trim()}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  <Share2 className="h-4 w-4 mr-2" />
                  Send Invitation
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}