import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Bike, Leaf, Droplet, Zap } from "lucide-react";

export interface EcoPreferences {
  transportGoal: number;
  energyGoal: number;
  waterGoal: number;
  recyclingEnabled: boolean;
}

const defaultPreferences: EcoPreferences = {
  transportGoal: 50,
  energyGoal: 30,
  waterGoal: 40,
  recyclingEnabled: true,
};

export function EcoPreferences({
  onSave
}: {
  onSave: (preferences: EcoPreferences) => void;
}) {
  const [preferences, setPreferences] = useState<EcoPreferences>(defaultPreferences);

  const handleSave = () => {
    onSave(preferences);
  };

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Leaf className="h-5 w-5 text-primary" />
          Eco Preferences
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="flex items-center gap-4 mb-4">
            <Bike className="h-5 w-5 text-primary" />
            <div className="flex-1">
              <Label>Sustainable Transport Goal</Label>
              <p className="text-sm text-gray-500">Target percentage of eco-friendly travel</p>
            </div>
            <span className="text-primary font-medium">{preferences.transportGoal}%</span>
          </div>
          <Slider
            value={[preferences.transportGoal]}
            onValueChange={([value]) => setPreferences({ ...preferences, transportGoal: value })}
            max={100}
            step={10}
            className="my-4"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex items-center gap-4 mb-4">
            <Zap className="h-5 w-5 text-primary" />
            <div className="flex-1">
              <Label>Energy Reduction Goal</Label>
              <p className="text-sm text-gray-500">Target percentage of energy savings</p>
            </div>
            <span className="text-primary font-medium">{preferences.energyGoal}%</span>
          </div>
          <Slider
            value={[preferences.energyGoal]}
            onValueChange={([value]) => setPreferences({ ...preferences, energyGoal: value })}
            max={100}
            step={10}
            className="my-4"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="flex items-center gap-4 mb-4">
            <Droplet className="h-5 w-5 text-primary" />
            <div className="flex-1">
              <Label>Water Conservation Goal</Label>
              <p className="text-sm text-gray-500">Target percentage of water savings</p>
            </div>
            <span className="text-primary font-medium">{preferences.waterGoal}%</span>
          </div>
          <Slider
            value={[preferences.waterGoal]}
            onValueChange={([value]) => setPreferences({ ...preferences, waterGoal: value })}
            max={100}
            step={10}
            className="my-4"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="flex items-center justify-between pt-4 border-t"
        >
          <div className="flex-1">
            <Label>Enable Recycling Reminders</Label>
            <p className="text-sm text-gray-500">Get notifications for recycling days</p>
          </div>
          <Switch
            checked={preferences.recyclingEnabled}
            onCheckedChange={(checked) => setPreferences({ ...preferences, recyclingEnabled: checked })}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="flex justify-end pt-4"
        >
          <Button onClick={handleSave} className="w-full md:w-auto">
            Save Preferences
          </Button>
        </motion.div>
      </CardContent>
    </Card>
  );
}
