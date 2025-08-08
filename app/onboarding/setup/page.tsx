'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent } from '@/components/ui/card';
import FormField from '@/components/auth/FormField';
import PhoneField from '@/components/auth/PhoneField';
import CountySelect from '@/components/auth/CountySelect';
import FeatureCheckbox from '@/components/auth/FeatureCheckbox';
import SubmitButton from '@/components/auth/SubmitButton';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { AlertCircle } from 'lucide-react';
import { completeLawFirmSetup } from '@/lib/api/authApi';

interface LawFirmSetupData {
  law_firm_name: string;
  city: string;
  county: string;
  postal_code: string;
  email: string;
  phone: string;
  website: string;
  kra_pin: string;
  billing_address: string;
  payment_method: string;
  jurisdiction: string;
  default_language: string;
  features_enabled: string[];
  subscription_tier: string;
}

export default function OnboardingSetupPage() {
  const router = useRouter();
  const [formData, setFormData] = useState<LawFirmSetupData>({
    law_firm_name: '',
    city: '',
    county: '',
    postal_code: '',
    email: '',
    phone: '',
    website: '',
    kra_pin: '',
    billing_address: '',
    payment_method: '',
    jurisdiction: 'Kenya',
    default_language: 'English',
    features_enabled: ['case_management', 'document_management', 'client_management', 'calendar_scheduling'],
    subscription_tier: 'professional',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);

  const handleInputChange = (field: keyof LawFirmSetupData) => (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setFormData(prev => ({
      ...prev,
      [field]: e.target.value
    }));
    
    if (errors[field]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  const handleSelectChange = (field: keyof LawFirmSetupData) => (value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    if (errors[field]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  const handleFeaturesChange = (features: string[]) => {
    setFormData(prev => ({
      ...prev,
      features_enabled: features
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setApiError(null);

    // Simple validation
    const validationErrors: Record<string, string> = {};
    if (!formData.law_firm_name) validationErrors.law_firm_name = 'Law firm name is required';
    if (!formData.city) validationErrors.city = 'City is required';
    if (!formData.county) validationErrors.county = 'County is required';
    if (!formData.email) validationErrors.email = 'Email is required';
    if (!formData.phone) validationErrors.phone = 'Phone number is required';
    if (!formData.kra_pin) validationErrors.kra_pin = 'KRA PIN is required';
    if (!formData.billing_address) validationErrors.billing_address = 'Billing address is required';
    if (!formData.payment_method) validationErrors.payment_method = 'Payment method is required';
    if (!formData.subscription_tier) validationErrors.subscription_tier = 'Subscription tier is required';
    
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsLoading(true);

    try {
      const setupData = {
        law_firm_name: formData.law_firm_name,
        address: {
          city: formData.city,
          country: 'Kenya',
          county: formData.county,
          postal_code: formData.postal_code,
        },
        contact_info: {
          email: formData.email,
          phone: formData.phone,
          website: formData.website,
        },
        billing_info: {
          kra_pin: formData.kra_pin,
          billing_address: formData.billing_address,
          payment_method: formData.payment_method,
        },
        settings: {
          jurisdiction: formData.jurisdiction,
          default_language: formData.default_language,
          features_enabled: formData.features_enabled,
        },
        subscription_tier: formData.subscription_tier,
      };

      const response = await completeLawFirmSetup(setupData);

      if (response.success) {
        // Update user state cookies after successful onboarding
        document.cookie = 'first_time_user=false; path=/';
        document.cookie = 'law_firm_setup_required=false; path=/';
        document.cookie = 'subscription_active=true; path=/';
        
        router.push('/dashboard');
      } else {
        setApiError(response.error || 'Failed to complete setup. Please try again.');
      }
    } catch (error) {
      setApiError('Network error. Please check your connection and try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 py-6 lg:py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-6 lg:mb-8">
          <h1 className="text-2xl lg:text-4xl font-bold text-gray-900 mb-2 lg:mb-4">
            Complete Your Law Firm Setup
          </h1>
          <p className="text-gray-600 text-base lg:text-lg">
            Set up your law firm profile to start using Denning's powerful legal practice management tools.
          </p>
        </div>
        
        <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm">
          <CardContent className="p-4 sm:p-6 lg:p-8">
            <form onSubmit={handleSubmit} className="space-y-6 lg:space-y-8">
              {apiError && (
                <div className="flex items-center gap-2 text-red-600 text-sm bg-red-50 p-3 rounded-lg">
                  <AlertCircle className="h-4 w-4" />
                  <span>{apiError}</span>
                </div>
              )}

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
                {/* Left Column */}
                <div className="space-y-6 lg:space-y-8">
                  {/* Law Firm Information */}
                  <div className="space-y-4 lg:space-y-6">
                    <h3 className="text-lg lg:text-xl font-semibold text-gray-900 border-b border-gray-200 pb-2">
                      Law Firm Information
                    </h3>
                    
                    <FormField
                      id="law_firm_name"
                      label="Law Firm Name"
                      placeholder="Enter your law firm name"
                      value={formData.law_firm_name}
                      onChange={handleInputChange('law_firm_name')}
                      error={errors.law_firm_name}
                      required
                    />

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <FormField
                        id="city"
                        label="City"
                        placeholder="Enter city"
                        value={formData.city}
                        onChange={handleInputChange('city')}
                        error={errors.city}
                        required
                      />
                      <CountySelect
                        id="county"
                        label="County"
                        value={formData.county}
                        onChange={handleSelectChange('county')}
                        error={errors.county}
                        required
                      />
                    </div>

                    <FormField
                      id="postal_code"
                      label="Postal Code"
                      placeholder="Enter postal code"
                      value={formData.postal_code}
                      onChange={handleInputChange('postal_code')}
                      error={errors.postal_code}
                    />
                  </div>

                  {/* Contact Information */}
                  <div className="space-y-4 lg:space-y-6">
                    <h3 className="text-lg lg:text-xl font-semibold text-gray-900 border-b border-gray-200 pb-2">
                      Contact Information
                    </h3>
                    
                    <FormField
                      id="email"
                      label="Business Email"
                      type="email"
                      placeholder="Enter business email"
                      value={formData.email}
                      onChange={handleInputChange('email')}
                      error={errors.email}
                      required
                    />

                    <PhoneField
                      id="phone"
                      label="Business Phone"
                      value={formData.phone}
                      onChange={handleInputChange('phone')}
                      error={errors.phone}
                      required
                    />

                    <FormField
                      id="website"
                      label="Website (Optional)"
                      placeholder="https://your-law-firm.com"
                      value={formData.website}
                      onChange={handleInputChange('website')}
                      error={errors.website}
                    />
                  </div>
                </div>

                {/* Right Column */}
                <div className="space-y-6 lg:space-y-8">
                  {/* Billing Information */}
                  <div className="space-y-4 lg:space-y-6">
                    <h3 className="text-lg lg:text-xl font-semibold text-gray-900 border-b border-gray-200 pb-2">
                      Billing Information
                    </h3>
                    
                    <FormField
                      id="kra_pin"
                      label="KRA PIN"
                      placeholder="Enter your KRA PIN (e.g., A123456789)"
                      value={formData.kra_pin}
                      onChange={handleInputChange('kra_pin')}
                      error={errors.kra_pin}
                      required
                    />

                    <FormField
                      id="billing_address"
                      label="Billing Address"
                      placeholder="Enter billing address"
                      value={formData.billing_address}
                      onChange={handleInputChange('billing_address')}
                      error={errors.billing_address}
                      required
                    />

                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-gray-700">
                        Payment Method <span className="text-red-500">*</span>
                      </Label>
                      <Select value={formData.payment_method} onValueChange={handleSelectChange('payment_method')}>
                        <SelectTrigger className={errors.payment_method ? 'border-red-500' : ''}>
                          <SelectValue placeholder="Select payment method" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="mpesa">M-Pesa</SelectItem>
                          <SelectItem value="bank_transfer">Bank Transfer</SelectItem>
                          <SelectItem value="credit_card">Credit Card</SelectItem>
                        </SelectContent>
                      </Select>
                      {errors.payment_method && (
                        <div className="flex items-center gap-2 text-red-600 text-sm">
                          <AlertCircle className="h-4 w-4" />
                          <span>{errors.payment_method}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Subscription Plan */}
                  <div className="space-y-4 lg:space-y-6">
                    <h3 className="text-lg lg:text-xl font-semibold text-gray-900 border-b border-gray-200 pb-2">
                      Subscription Plan
                    </h3>
                    
                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-gray-700">
                        Subscription Tier <span className="text-red-500">*</span>
                      </Label>
                      <Select value={formData.subscription_tier} onValueChange={handleSelectChange('subscription_tier')}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select subscription plan" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="basic">Basic - KES 5,000/month</SelectItem>
                          <SelectItem value="professional">Professional - KES 10,000/month</SelectItem>
                          <SelectItem value="enterprise">Enterprise - KES 20,000/month</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
              </div>

              {/* Features Selection - Full Width */}
              <div className="space-y-4 lg:space-y-6">
                <h3 className="text-lg lg:text-xl font-semibold text-gray-900 border-b border-gray-200 pb-2">
                  Features to Enable
                </h3>
                
                <FeatureCheckbox
                  label="Select the features you want to enable for your law firm:"
                  selectedFeatures={formData.features_enabled}
                  onChange={handleFeaturesChange}
                />
              </div>

              <div className="pt-4">
                <SubmitButton
                  loading={isLoading}
                  loadingText="Completing Setup..."
                >
                  Complete Setup & Start Using Denning
                </SubmitButton>
              </div>

              <div className="text-center">
                <div className="text-xs text-gray-500">
                  💡 You can modify these settings later from your law firm admin panel
                </div>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}