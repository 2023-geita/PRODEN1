// Form validation utilities for authentication

export interface ValidationResult {
  isValid: boolean;
  errors: Record<string, string>;
}

// Email validation
export const validateEmail = (email: string): string | null => {
  if (!email) return 'Email is required';
  
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) return 'Please enter a valid email address';
  
  return null;
};

// Password validation
export const validatePassword = (password: string): string | null => {
  if (!password) return 'Password is required';
  
  if (password.length < 8) return 'Password must be at least 8 characters long';
  
  if (!/(?=.*[a-z])/.test(password)) return 'Password must contain at least one lowercase letter';
  
  if (!/(?=.*[A-Z])/.test(password)) return 'Password must contain at least one uppercase letter';
  
  if (!/(?=.*\d)/.test(password)) return 'Password must contain at least one number';
  
  return null;
};

// Password confirmation validation
export const validatePasswordConfirmation = (password: string, confirmPassword: string): string | null => {
  if (!confirmPassword) return 'Please confirm your password';
  
  if (password !== confirmPassword) return 'Passwords do not match';
  
  return null;
};

// Name validation
export const validateName = (name: string, fieldName: string = 'Name'): string | null => {
  if (!name) return `${fieldName} is required`;
  
  if (name.length < 2) return `${fieldName} must be at least 2 characters long`;
  
  if (!/^[a-zA-Z\s'-]+$/.test(name)) return `${fieldName} can only contain letters, spaces, hyphens, and apostrophes`;
  
  return null;
};

// Phone validation (Kenya format)
export const validateKenyanPhone = (phone: string): string | null => {
  if (!phone) return null; // Phone is optional in most cases
  
  const digits = phone.replace(/\D/g, '');
  
  // Kenya phone numbers: 07X XXX XXXX or 01X XXX XXXX (9 digits)
  // Or international: +254 7X XXX XXXX (12 digits with +254)
  if (digits.length !== 9 && !(digits.length === 12 && digits.startsWith('254'))) {
    return 'Please enter a valid Kenyan phone number';
  }
  
  return null;
};

// KRA PIN validation (Kenya tax identification)
export const validateKRAPin = (kraPin: string): string | null => {
  if (!kraPin) return 'KRA PIN is required for Kenyan law firms';
  
  // KRA PIN format: AXXXXXXXXX (letter followed by 9 digits)
  const kraPinRegex = /^[A-Z]\d{9}$/;
  if (!kraPinRegex.test(kraPin.replace(/\s/g, ''))) {
    return 'KRA PIN must be in format: A123456789 (one letter followed by 9 digits)';
  }
  
  return null;
};

// Law firm name validation
export const validateLawFirmName = (name: string): string | null => {
  if (!name) return 'Law firm name is required';
  
  if (name.length < 3) return 'Law firm name must be at least 3 characters long';
  
  if (name.length > 100) return 'Law firm name must be less than 100 characters';
  
  return null;
};

// City validation
export const validateCity = (city: string): string | null => {
  if (!city) return 'City is required';
  
  if (city.length < 2) return 'City name must be at least 2 characters long';
  
  return null;
};

// Website URL validation
export const validateWebsite = (website: string): string | null => {
  if (!website) return null; // Website is optional
  
  try {
    const url = new URL(website.startsWith('http') ? website : `https://${website}`);
    if (!['http:', 'https:'].includes(url.protocol)) {
      return 'Website must be a valid URL';
    }
  } catch {
    return 'Please enter a valid website URL';
  }
  
  return null;
};

// Registration form validation
export const validateRegistrationForm = (formData: {
  email: string;
  password: string;
  confirmPassword: string;
  firstName: string;
  lastName: string;
  phone?: string;
  acceptTerms: boolean;
}): ValidationResult => {
  const errors: Record<string, string> = {};
  
  const emailError = validateEmail(formData.email);
  if (emailError) errors.email = emailError;
  
  const passwordError = validatePassword(formData.password);
  if (passwordError) errors.password = passwordError;
  
  const confirmPasswordError = validatePasswordConfirmation(formData.password, formData.confirmPassword);
  if (confirmPasswordError) errors.confirmPassword = confirmPasswordError;
  
  const firstNameError = validateName(formData.firstName, 'First name');
  if (firstNameError) errors.firstName = firstNameError;
  
  const lastNameError = validateName(formData.lastName, 'Last name');
  if (lastNameError) errors.lastName = lastNameError;
  
  if (formData.phone) {
    const phoneError = validateKenyanPhone(formData.phone);
    if (phoneError) errors.phone = phoneError;
  }
  
  if (!formData.acceptTerms) {
    errors.acceptTerms = 'You must accept the terms and conditions';
  }
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};

// Login form validation
export const validateLoginForm = (formData: {
  email: string;
  password: string;
}): ValidationResult => {
  const errors: Record<string, string> = {};
  
  const emailError = validateEmail(formData.email);
  if (emailError) errors.email = emailError;
  
  if (!formData.password) errors.password = 'Password is required';
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};

// Email verification form validation
export const validateEmailVerificationForm = (formData: {
  email: string;
  code: string;
}): ValidationResult => {
  const errors: Record<string, string> = {};
  
  const emailError = validateEmail(formData.email);
  if (emailError) errors.email = emailError;
  
  if (!formData.code) {
    errors.code = 'Verification code is required';
  } else if (!/^\d{6}$/.test(formData.code)) {
    errors.code = 'Verification code must be 6 digits';
  }
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};

// Law firm setup form validation
export const validateLawFirmSetupForm = (formData: {
  law_firm_name: string;
  address: {
    city: string;
    country: string;
    county: string;
    postal_code: string;
  };
  contact_info: {
    email: string;
    phone: string;
    website: string;
  };
  billing_info: {
    kra_pin: string;
    billing_address: string;
    payment_method: string;
  };
  subscription_tier: string;
}): ValidationResult => {
  const errors: Record<string, string> = {};
  
  // Law firm name
  const firmNameError = validateLawFirmName(formData.law_firm_name);
  if (firmNameError) errors.law_firm_name = firmNameError;
  
  // Address validation
  const cityError = validateCity(formData.address.city);
  if (cityError) errors['address.city'] = cityError;
  
  // Contact info validation
  const emailError = validateEmail(formData.contact_info.email);
  if (emailError) errors['contact_info.email'] = emailError;
  
  const phoneError = validateKenyanPhone(formData.contact_info.phone);
  if (phoneError) errors['contact_info.phone'] = phoneError;
  
  if (formData.contact_info.website) {
    const websiteError = validateWebsite(formData.contact_info.website);
    if (websiteError) errors['contact_info.website'] = websiteError;
  }
  
  // Billing info validation
  const kraPinError = validateKRAPin(formData.billing_info.kra_pin);
  if (kraPinError) errors['billing_info.kra_pin'] = kraPinError;
  
  if (!formData.billing_info.billing_address) {
    errors['billing_info.billing_address'] = 'Billing address is required';
  }
  
  if (!formData.billing_info.payment_method) {
    errors['billing_info.payment_method'] = 'Payment method is required';
  }
  
  // Subscription tier
  if (!formData.subscription_tier) {
    errors.subscription_tier = 'Please select a subscription tier';
  }
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};