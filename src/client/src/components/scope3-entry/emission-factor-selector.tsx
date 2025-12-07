import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Target } from "lucide-react";
import { EMISSION_FACTORS, EmissionFactorKey } from "./constants";

interface EmissionFactorSelectorProps {
  selectedEmissionFactor: EmissionFactorKey;
  onEmissionFactorChange: (factor: EmissionFactorKey) => void;
}

export function EmissionFactorSelector({ 
  selectedEmissionFactor, 
  onEmissionFactorChange 
}: EmissionFactorSelectorProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Target className="w-5 h-5" />
          <span>Select Emission Factor Standard</span>
        </CardTitle>
        <CardDescription>
          Choose the emission factor database for your calculations
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {Object.entries(EMISSION_FACTORS).map(([key, factor]) => (
            <div 
              key={key} 
              className={`p-4 border rounded-lg cursor-pointer transition-all ${
                selectedEmissionFactor === key 
                  ? 'border-primary bg-primary/5 ring-2 ring-primary/20' 
                  : 'bg-muted/50 hover:bg-muted/70'
              }`}
              onClick={() => onEmissionFactorChange(key as EmissionFactorKey)}
            >
               <div className="flex items-center justify-between mb-2">
                 <h4 className="font-semibold text-sm">{factor.name}</h4>
                 {selectedEmissionFactor === key && (
                   <div className="w-4 h-4 rounded-full bg-primary flex items-center justify-center">
                     <div className="w-2 h-2 rounded-full bg-white"></div>
                   </div>
                 )}
               </div>
               <p className="text-xs text-muted-foreground mb-1">{factor.fullName}</p>
               <p className="text-xs text-muted-foreground mb-2">{factor.coverage}</p>
               <div className="flex gap-2">
                 <Badge variant="outline" className="text-xs">
                   {factor.region}
                 </Badge>
                 <Badge variant="outline" className="text-xs">
                   {factor.year}
                 </Badge>
               </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
