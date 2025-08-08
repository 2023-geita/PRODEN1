import React from 'react';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { AlertCircle, FileText, Gavel, Calendar, Users, BarChart3, Shield } from 'lucide-react';

interface FeatureOption {
  id: string;
  name: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  recommended?: boolean;
}

interface FeatureCheckboxProps {
  label: string;
  selectedFeatures: string[];
  onChange: (features: string[]) => void;
  error?: string;
  disabled?: boolean;
}

const AVAILABLE_FEATURES: FeatureOption[] = [
  {
    id: 'case_management',
    name: 'Case Management',
    description: 'Track and manage legal cases, deadlines, and court appearances',
    icon: Gavel,
    recommended: true
  },
  {
    id: 'document_management',
    name: 'Document Management',
    description: 'Store, organize, and share legal documents securely',
    icon: FileText,
    recommended: true
  },
  {
    id: 'client_management',
    name: 'Client Management',
    description: 'Manage client information, communications, and billing',
    icon: Users,
    recommended: true
  },
  {
    id: 'calendar_scheduling',
    name: 'Calendar & Scheduling',
    description: 'Schedule appointments, court dates, and important deadlines',
    icon: Calendar,
    recommended: true
  },
  {
    id: 'time_tracking',
    name: 'Time Tracking',
    description: 'Track billable hours and generate time-based invoices',
    icon: BarChart3,
    recommended: false
  },
  {
    id: 'compliance_monitoring',
    name: 'Compliance Monitoring',
    description: 'Monitor regulatory compliance and legal requirements',
    icon: Shield,
    recommended: false
  }
];

export default function FeatureCheckbox({
  label,
  selectedFeatures,
  onChange,
  error,
  disabled = false
}: FeatureCheckboxProps) {
  const handleFeatureChange = (featureId: string, checked: boolean) => {
    if (checked) {
      onChange([...selectedFeatures, featureId]);
    } else {
      onChange(selectedFeatures.filter(id => id !== featureId));
    }
  };

  return (
    <div className="space-y-4">
      <Label className="text-sm font-medium text-gray-700">
        {label}
      </Label>
      
      <div className="grid grid-cols-1 gap-4">
        {AVAILABLE_FEATURES.map((feature) => {
          const IconComponent = feature.icon;
          const isSelected = selectedFeatures.includes(feature.id);
          
          return (
            <div
              key={feature.id}
              className={`relative border rounded-lg p-4 transition-all ${
                isSelected 
                  ? 'border-blue-500 bg-blue-50' 
                  : 'border-gray-200 hover:border-gray-300'
              } ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
              onClick={() => !disabled && handleFeatureChange(feature.id, !isSelected)}
            >
              {feature.recommended && (
                <div className="absolute -top-2 left-4 px-2 py-1 bg-green-500 text-white text-xs rounded-full">
                  Recommended
                </div>
              )}
              
              <div className="flex items-start gap-3">
                <Checkbox
                  id={feature.id}
                  checked={isSelected}
                  onCheckedChange={(checked) => 
                    !disabled && handleFeatureChange(feature.id, checked as boolean)
                  }
                  disabled={disabled}
                  className="mt-1"
                />
                
                <div className="flex items-start gap-3 flex-1">
                  <IconComponent className={`h-5 w-5 mt-0.5 ${
                    isSelected ? 'text-blue-600' : 'text-gray-400'
                  }`} />
                  
                  <div className="flex-1">
                    <Label 
                      htmlFor={feature.id}
                      className={`font-medium cursor-pointer ${
                        isSelected ? 'text-blue-900' : 'text-gray-900'
                      }`}
                    >
                      {feature.name}
                    </Label>
                    <p className={`text-sm mt-1 ${
                      isSelected ? 'text-blue-700' : 'text-gray-600'
                    }`}>
                      {feature.description}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      
      <div className="text-sm text-gray-600 bg-gray-50 rounded-lg p-3">
        <p className="font-medium">💡 Tip:</p>
        <p>You can enable or disable features later from your law firm settings. Recommended features are essential for most legal practices.</p>
      </div>
      
      {error && (
        <div className="flex items-center gap-2 text-red-600 text-sm">
          <AlertCircle className="h-4 w-4" />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
}