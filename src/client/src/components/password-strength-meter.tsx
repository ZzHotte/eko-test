// client/src/components/password-strength-meter.tsx
import React from 'react';
import { Check, X } from 'lucide-react';

interface PasswordStrengthMeterProps {
  value: string;
  showRequirements?: boolean;
}

interface PasswordRequirement {
  id: string;
  label: string;
  test: (password: string) => boolean;
}

const requirements: PasswordRequirement[] = [
  {
    id: 'length',
    label: 'At least 8 characters',
    test: (pwd) => pwd.length >= 8
  },
  {
    id: 'letter',
    label: 'Contains a letter',
    test: (pwd) => /[A-Za-z]/.test(pwd)
  },
  {
    id: 'number',
    label: 'Contains a number',
    test: (pwd) => /\d/.test(pwd)
  },
  {
    id: 'symbol',
    label: 'Contains a symbol',
    test: (pwd) => /[^A-Za-z0-9]/.test(pwd)
  }
];

export function PasswordStrengthMeter({ value, showRequirements = true }: PasswordStrengthMeterProps) {
  const metRequirements = requirements.filter(req => req.test(value));
  const strength = metRequirements.length;
  const percentage = (strength / requirements.length) * 100;

  const getStrengthColor = () => {
    if (strength === 0) return 'bg-gray-200';
    if (strength <= 1) return 'bg-red-500';
    if (strength <= 2) return 'bg-orange-500';
    if (strength <= 3) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  const getStrengthText = () => {
    if (strength === 0) return 'No password';
    if (strength <= 1) return 'Very weak';
    if (strength <= 2) return 'Weak';
    if (strength <= 3) return 'Good';
    return 'Strong';
  };

  return (
    <div className="space-y-2">
      {/* Strength Bar */}
      <div className="flex items-center space-x-2">
        <div className="flex-1 bg-gray-200 rounded-full h-2">
          <div
            className={`h-2 rounded-full transition-all duration-300 ${getStrengthColor()}`}
            style={{ width: `${percentage}%` }}
          />
        </div>
        <span className="text-xs text-muted-foreground min-w-16">
          {getStrengthText()}
        </span>
      </div>

      {/* Requirements List */}
      {showRequirements && value && (
        <div className="space-y-1">
          {requirements.map((req) => {
            const isMet = req.test(value);
            return (
              <div
                key={req.id}
                className={`flex items-center space-x-2 text-xs ${
                  isMet ? 'text-green-600' : 'text-gray-500'
                }`}
              >
                {isMet ? (
                  <Check className="h-3 w-3" />
                ) : (
                  <X className="h-3 w-3" />
                )}
                <span>{req.label}</span>
              </div>
            );
          })}
        </div>
      )}

      {/* Progress Summary */}
      {showRequirements && value && (
        <div className="text-xs text-muted-foreground">
          {strength} of {requirements.length} requirements met
          {strength < requirements.length && (
            <span className="text-orange-600">
              {' '}• {requirements.length - strength} more needed
            </span>
          )}
        </div>
      )}
    </div>
  );
}