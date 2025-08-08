// Shared type definitions for legal case management system

import { LucideIcon } from 'lucide-react';

// Urgency levels
export type Urgency = 'critical' | 'urgent' | 'attention' | 'planned';

// Document status types
export type DocumentStatus = 'filed' | 'under_review' | 'draft' | 'completed' | 'not_started';

// Priority levels  
export type Priority = 'high' | 'medium' | 'low';

// Case types
export type CaseType = 'civil' | 'commercial' | 'family' | 'criminal' | 'constitutional' | 'succession' | 'labour' | 'tax';

// Legal Case interface
export interface LegalCase {
  id: string;
  title: string;
  type: CaseType;
  color: string;
  urgency: Urgency;
  aiSuggestion: string;
  stage: string;
  nextAction: string;
  daysUntilDeadline: number;
  procedureType: string;
  lastActivity: string;
  assignedLawyer: string;
  clientMeeting: boolean;
  isOverdue: boolean;
  court: string;
  courtFileNumber: string;
}

// Document interface
export interface Document {
  id: string;
  name: string;
  type: string;
  status: DocumentStatus;
  urgency: Urgency;
  progress: number;
  lastEdited: string;
  aiGenerated?: boolean;
  isRequired?: boolean;
  fileCode?: string;
  order?: number;
}

// Task interface
export interface Task {
  id: string;
  title: string;
  fileCode: string;
  assignedBy: string;
  assignedTo: string;
  deadline: string;
  progress: number;
  urgency: Urgency;
  isOverdue: boolean;
  priority?: Priority;
}

// Status configuration type
export type StatusConfig = {
  [key in DocumentStatus]: {
    color: string;
    icon: LucideIcon;
  };
}

// Urgency configuration type  
export type UrgencyConfig = {
  [key in Urgency]: {
    color: string;
    order: number;
  };
}

// Priority configuration type
export type PriorityConfig = {
  [key in Priority]: {
    color: string;
    order: number;
  };
}

// Analytics data type
export type AnalyticsData = {
  priorities: {
    [key in Priority]: number;
  };
  [key: string]: any;
}

// Event handler types for forms
export type InputChangeHandler = (e: React.ChangeEvent<HTMLInputElement>) => void;
export type TextareaChangeHandler = (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
export type SelectChangeHandler = (value: string) => void;

// Common urgency order mapping
export const URGENCY_ORDER: Record<Urgency, number> = {
  critical: 0,
  urgent: 1,
  attention: 2,
  planned: 3
} as const;

// Common priority order mapping
export const PRIORITY_ORDER: Record<Priority, number> = {
  high: 0,
  medium: 1,
  low: 2
} as const;

// Urgency color mapping
export const URGENCY_COLORS: Record<Urgency, string> = {
  critical: 'border-l-red-500 bg-red-50/50',
  urgent: 'border-l-orange-500 bg-orange-50/50', 
  attention: 'border-l-yellow-500 bg-yellow-50/50',
  planned: 'border-l-blue-500 bg-blue-50/50'
} as const;

// Priority color mapping
export const PRIORITY_COLORS: Record<Priority, string> = {
  high: 'border-l-red-500 bg-red-50/50',
  medium: 'border-l-yellow-500 bg-yellow-50/50',
  low: 'border-l-blue-500 bg-blue-50/50'
} as const;