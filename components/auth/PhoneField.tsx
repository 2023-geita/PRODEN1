import React from 'react';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { AlertCircle } from 'lucide-react';

interface PhoneFieldProps {
  id: string;
  label: string;
  placeholder?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
  required?: boolean;
  disabled?: boolean;
}

const formatKenyanPhone = (value: string): string => {
  // Remove all non-digit characters
  const digits = value.replace(/\D/g, '');
  
  // Format as Kenya phone number
  if (digits.length <= 3) {
    return digits;
  } else if (digits.length <= 6) {
    return `${digits.slice(0, 3)} ${digits.slice(3)}`;
  } else if (digits.length <= 9) {
    return `${digits.slice(0, 3)} ${digits.slice(3, 6)} ${digits.slice(6)}`;
  } else {
    return `${digits.slice(0, 3)} ${digits.slice(3, 6)} ${digits.slice(6, 9)}`;
  }
};

const validateKenyanPhone = (phone: string): boolean => {
  const digits = phone.replace(/\D/g, '');
  // Kenya phone numbers: 07X XXX XXXX or 01X XXX XXXX (9 digits)
  // Or international: +254 7X XXX XXXX (12 digits with +254)
  return digits.length === 9 || (digits.length === 12 && digits.startsWith('254'));
};

export default function PhoneField({
  id,
  label,
  placeholder = "e.g., 072 123 4567",
  value,
  onChange,
  error,
  required = false,
  disabled = false
}: PhoneFieldProps) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatKenyanPhone(e.target.value);
    const fakeEvent = {
      ...e,
      target: {
        ...e.target,
        value: formatted
      }
    };
    onChange(fakeEvent as React.ChangeEvent<HTMLInputElement>);
  };

  const isValid = !value || validateKenyanPhone(value);

  return (
    <div className="space-y-2">
      <Label htmlFor={id} className="text-sm font-medium text-gray-700">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </Label>
      <div className="relative">
        <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 text-sm">
          +254
        </div>
        <Input
          id={id}
          type="tel"
          placeholder={placeholder}
          value={value}
          onChange={handleChange}
          required={required}
          disabled={disabled}
          className={`pl-12 ${error || (!isValid && value) ? 'border-red-500 focus:border-red-500' : ''}`}
          autoComplete="tel"
        />
      </div>
      {value && !isValid && (
        <div className="flex items-center gap-2 text-amber-600 text-sm">
          <AlertCircle className="h-4 w-4" />
          <span>Please enter a valid Kenyan phone number</span>
        </div>
      )}
      {error && (
        <div className="flex items-center gap-2 text-red-600 text-sm">
          <AlertCircle className="h-4 w-4" />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
}