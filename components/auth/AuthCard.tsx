import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface AuthCardProps {
  title: string;
  description?: string;
  children: React.ReactNode;
}

export default function AuthCard({ title, description, children }: AuthCardProps) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-indigo-50 px-4 py-12">
      <div className="w-full max-w-sm sm:max-w-md lg:max-w-lg xl:max-w-xl">
        <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm">
          <CardHeader className="text-center pb-6 pt-8 px-6 sm:px-8 lg:px-10">
            <CardTitle className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">
              {title}
            </CardTitle>
            {description && (
              <p className="text-gray-600 text-sm lg:text-base leading-relaxed">
                {description}
              </p>
            )}
          </CardHeader>
          <CardContent className="pb-8 px-6 sm:px-8 lg:px-10">
            {children}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}