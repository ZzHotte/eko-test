import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SDG_COLORS } from "./constants";
import { StepwiseFormProps } from "./types";

interface MethodOption {
  value: string;
  label: string;
  description: string;
  icon: string;
}

interface StepwiseFormConfig {
  title: string;
  description: string;
  sdgGoals: number[];
  icon: string;
  methods: MethodOption[];
  onMethodSelect: (method: string) => void;
}

interface StepwiseFormState {
  currentStep: string | null;
  setCurrentStep: (step: string | null) => void;
}

export function StepwiseForm({
  config,
  state,
  children
}: {
  config: StepwiseFormConfig;
  state: StepwiseFormState;
  children: React.ReactNode;
}) {
  const { currentStep, setCurrentStep } = state;
  const { title, description, sdgGoals, icon, methods, onMethodSelect } = config;

  // Method selection step
  if (currentStep === 'method-selection' || currentStep === null) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <span className="text-2xl">{icon}</span>
            <span>{title}</span>
          </CardTitle>
          <CardDescription>{description}</CardDescription>
          <div className="flex flex-wrap gap-2 mt-2">
            {sdgGoals.map(sdg => (
              <Badge 
                key={sdg} 
                variant="secondary" 
                style={{ 
                  backgroundColor: SDG_COLORS[sdg as keyof typeof SDG_COLORS] + '20',
                  borderColor: SDG_COLORS[sdg as keyof typeof SDG_COLORS],
                  color: SDG_COLORS[sdg as keyof typeof SDG_COLORS]
                }}
              >
                SDG {sdg}
              </Badge>
            ))}
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {methods.map((method) => (
              <Card 
                key={method.value}
                className="cursor-pointer transition-all hover:shadow-md hover:scale-105 border-2 hover:border-primary/50"
                onClick={() => onMethodSelect(method.value)}
              >
                <CardContent className="p-6">
                  <div className="flex items-center space-x-3 mb-3">
                    <span className="text-2xl">{method.icon}</span>
                    <h3 className="font-semibold text-lg">{method.label}</h3>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {method.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  // Specific method step
  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="flex items-center space-x-2">
              <span className="text-2xl">{icon}</span>
              <span>{title}</span>
            </CardTitle>
            <CardDescription>{description}</CardDescription>
            <div className="flex flex-wrap gap-2 mt-2">
              {sdgGoals.map(sdg => (
                <Badge 
                  key={sdg} 
                  variant="secondary" 
                  style={{ 
                    backgroundColor: SDG_COLORS[sdg as keyof typeof SDG_COLORS] + '20',
                    borderColor: SDG_COLORS[sdg as keyof typeof SDG_COLORS],
                    color: SDG_COLORS[sdg as keyof typeof SDG_COLORS]
                  }}
                >
                  SDG {sdg}
                </Badge>
              ))}
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setCurrentStep('method-selection')}
            className="text-muted-foreground hover:text-foreground"
          >
            ← Back to method selection
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {children}
      </CardContent>
    </Card>
  );
}

// Reusable method selection component
export function MethodSelection({
  methods,
  onMethodSelect
}: {
  methods: MethodOption[];
  onMethodSelect: (method: string) => void;
}) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {methods.map((method) => (
        <Card 
          key={method.value}
          className="cursor-pointer transition-all hover:shadow-md hover:scale-105 border-2 hover:border-primary/50"
          onClick={() => onMethodSelect(method.value)}
        >
          <CardContent className="p-6">
            <div className="flex items-center space-x-3 mb-3">
              <span className="text-2xl">{method.icon}</span>
              <h3 className="font-semibold text-lg">{method.label}</h3>
            </div>
            <p className="text-sm text-muted-foreground">
              {method.description}
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

// Reusable step header component
export function StepHeader({
  title,
  description,
  icon,
  sdgGoals,
  onBack
}: {
  title: string;
  description: string;
  icon: string;
  sdgGoals: number[];
  onBack: () => void;
}) {
  return (
    <div className="flex items-start justify-between">
      <div>
        <CardTitle className="flex items-center space-x-2">
          <span className="text-2xl">{icon}</span>
          <span>{title}</span>
        </CardTitle>
        <CardDescription>{description}</CardDescription>
        <div className="flex flex-wrap gap-2 mt-2">
          {sdgGoals.map(sdg => (
            <Badge 
              key={sdg} 
              variant="secondary" 
              style={{ 
                backgroundColor: SDG_COLORS[sdg as keyof typeof SDG_COLORS] + '20',
                borderColor: SDG_COLORS[sdg as keyof typeof SDG_COLORS],
                color: SDG_COLORS[sdg as keyof typeof SDG_COLORS]
              }}
            >
              SDG {sdg}
            </Badge>
          ))}
        </div>
      </div>
      <Button
        variant="ghost"
        size="sm"
        onClick={onBack}
        className="text-muted-foreground hover:text-foreground"
      >
        ← Back to method selection
      </Button>
    </div>
  );
}
