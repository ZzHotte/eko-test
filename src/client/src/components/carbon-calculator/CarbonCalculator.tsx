import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Progress } from '@/components/ui/progress';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Slider } from '@/components/ui/slider';
import { Separator } from '@/components/ui/separator';
import { 
  Leaf, ArrowRight, RefreshCw, X, Coins, Bike, Home, Trees, Recycle, Coffee, Utensils,
  Car, Train, Plane, ShoppingBag, Droplet, Globe, Zap, ChevronLeft, ChevronRight, 
  Beef, Milk, Fish, Apple, PawPrint, ArrowUpRight, CheckCircle, ChevronDown, ThumbsUp
} from 'lucide-react';

interface CalculatorProps {
  isOpen: boolean;
  onClose: () => void;
}

// Carbon footprint constants and conversion factors
const CARBON_FACTORS = {
  // Diet factors (kg CO2 per serving)
  DIET: {
    beef: 7.2,
    lamb: 5.8,
    pork: 1.9,
    poultry: 1.1,
    fish: 1.3,
    dairy: 0.7,
    cheese: 2.1,
    eggs: 0.6,
    rice: 0.3,
    vegetables: 0.2,
    fruits: 0.1
  },
  // Transportation (kg CO2 per km)
  TRANSPORT: {
    car_petrol: 0.192,
    car_diesel: 0.171,
    car_hybrid: 0.111,
    car_electric: 0.053,
    bus: 0.105,
    train: 0.041,
    plane_economy: 0.255,
    plane_business: 0.520,
    bike: 0,
    walk: 0
  },
  // Home energy (kg CO2 per kWh/unit)
  HOME: {
    electricity: 0.309,
    natural_gas: 0.203,
    heating_oil: 0.242,
    propane: 0.221,
    wood: 0.025
  },
  // Water usage (kg CO2 per cubic meter)
  WATER: {
    standard: 0.376
  },
  // Shopping (kg CO2 per $100 spent)
  SHOPPING: {
    clothing: 16.5,
    electronics: 22.1,
    household: 10.2,
    personal_care: 8.9
  }
};

// Categories to be displayed in the calculator
const CALCULATOR_CATEGORIES = [
  {
    id: 'diet',
    label: 'Diet',
    icon: Utensils,
    shortDescription: 'Food consumption and its impact',
    description: 'The food you eat has a significant carbon footprint based on production, transportation, and processing.',
    color: 'green'
  },
  {
    id: 'home',
    label: 'Home Size',
    icon: Home,
    shortDescription: 'Living space and energy usage',
    description: 'Your home size and energy consumption contribute to your carbon footprint.',
    color: 'blue'
  },
  {
    id: 'pets',
    label: 'Pets',
    icon: PawPrint,
    shortDescription: 'Impact of pet ownership',
    description: 'Pets require food, products, and services that add to your carbon footprint.',
    color: 'amber'
  },
  {
    id: 'transport',
    label: 'Public Transit',
    icon: Train,
    shortDescription: 'Use of public transportation',
    description: 'Public transportation typically has lower emissions per passenger than individual vehicles.',
    color: 'indigo'
  },
  {
    id: 'car',
    label: 'Car Usage',
    icon: Car,
    shortDescription: 'Personal vehicle impact',
    description: 'Personal vehicles contribute significantly to carbon emissions through fuel consumption.',
    color: 'red'
  },
  {
    id: 'air_travel',
    label: 'Air Travel',
    icon: Plane,
    shortDescription: 'Flights taken per year',
    description: 'Air travel has a large carbon footprint, especially for long-distance flights.',
    color: 'sky'
  },
  {
    id: 'shopping',
    label: 'Shopping',
    icon: ShoppingBag,
    shortDescription: 'Purchases and consumption',
    description: 'Products you buy have embedded carbon from manufacturing, packaging, and shipping.',
    color: 'pink'
  },
  {
    id: 'waste',
    label: 'Waste',
    icon: Recycle,
    shortDescription: 'Garbage and recycling habits',
    description: 'Your waste management practices affect your environmental impact.',
    color: 'lime'
  }
];

// Diet frequency options
const DIET_FREQUENCY = [
  { value: 'never', label: 'Never', servings: 0, description: "I don't eat this at all" },
  { value: 'rarely', label: 'Rarely', servings: 1, description: "Once or twice a month" },
  { value: 'sometimes', label: 'Sometimes', servings: 4, description: "Once a week" },
  { value: 'often', label: 'Often', servings: 8, description: "Couple times a week" },
  { value: 'daily', label: 'Daily', servings: 14, description: "Once a day" },
  { value: 'multiple', label: 'Multiple daily', servings: 28, description: "Multiple times a day" }
];

// Home size options
const HOME_SIZE_OPTIONS = [
  { value: 'apartment_small', label: 'Small Apartment', area: 60, description: "Studio or 1-bedroom (approx. 60m²)" },
  { value: 'apartment_medium', label: 'Medium Apartment', area: 90, description: "2-bedroom (approx. 90m²)" },
  { value: 'apartment_large', label: 'Large Apartment', area: 120, description: "3+ bedroom apartment (approx. 120m²)" },
  { value: 'house_small', label: 'Small House', area: 150, description: "Small house (approx. 150m²)" },
  { value: 'house_medium', label: 'Medium House', area: 200, description: "Medium house (approx. 200m²)" },
  { value: 'house_large', label: 'Large House', area: 300, description: "Large house (approx. 300m²)" },
  { value: 'house_xl', label: 'Extra Large House', area: 450, description: "Extra large house (approx. 450m²+)" }
];

// Interface for calculator state
interface CalculatorState {
  currentCategory: number;
  diet: {
    beef: string;
    dairy: string;
    fish: string;
    other_meat: string;
    vegetables: string;
  };
  home: {
    size: string;
    occupants: number;
    energy_type: string;
    efficiency: number;
  };
  pets: {
    dogs: number;
    cats: number;
    other: number;
  };
  transport: {
    bus_trips: number;
    train_trips: number;
    subway_trips: number;
  };
  car: {
    type: string;
    km_per_week: number;
  };
  air_travel: {
    short_flights: number;
    medium_flights: number;
    long_flights: number;
  };
  shopping: {
    clothing: number;
    electronics: number;
    other: number;
  };
  waste: {
    recycling: boolean;
    composting: boolean;
    reduction_efforts: number;
  };
  results: {
    footprint: number;
    breakdown: {
      diet: number;
      home: number;
      transportation: number;
      lifestyle: number;
    };
    comparisons: {
      national_average: number;
      global_average: number;
      sustainable_target: number;
    };
    region: string;
  } | null;
  region: string;
}

const DEFAULT_STATE: CalculatorState = {
  currentCategory: 0,
  diet: {
    beef: 'sometimes',
    dairy: 'daily',
    fish: 'rarely',
    other_meat: 'sometimes',
    vegetables: 'daily'
  },
  home: {
    size: 'apartment_medium',
    occupants: 2,
    energy_type: 'electricity',
    efficiency: 50
  },
  pets: {
    dogs: 0,
    cats: 0,
    other: 0
  },
  transport: {
    bus_trips: 0,
    train_trips: 0,
    subway_trips: 0
  },
  car: {
    type: 'none',
    km_per_week: 0
  },
  air_travel: {
    short_flights: 0,
    medium_flights: 0,
    long_flights: 0
  },
  shopping: {
    clothing: 3,
    electronics: 2,
    other: 5
  },
  waste: {
    recycling: true,
    composting: false,
    reduction_efforts: 30
  },
  results: null,
  region: 'Australia' // Default region
};

// Regional carbon data (in tons CO2 per capita)
const REGIONAL_CARBON_DATA: Record<string, { nationalAverage: number, globalAverage: number, sustainableTarget: number }> = {
  'USA': { nationalAverage: 17.0, globalAverage: 4.8, sustainableTarget: 2.0 },
  'Canada': { nationalAverage: 15.4, globalAverage: 4.8, sustainableTarget: 2.0 },
  'Australia': { nationalAverage: 16.8, globalAverage: 4.8, sustainableTarget: 2.0 },
  'UK': { nationalAverage: 5.5, globalAverage: 4.8, sustainableTarget: 2.0 },
  'Germany': { nationalAverage: 9.4, globalAverage: 4.8, sustainableTarget: 2.0 },
  'France': { nationalAverage: 5.5, globalAverage: 4.8, sustainableTarget: 2.0 },
  'China': { nationalAverage: 7.4, globalAverage: 4.8, sustainableTarget: 2.0 },
  'India': { nationalAverage: 1.9, globalAverage: 4.8, sustainableTarget: 2.0 },
  'Brazil': { nationalAverage: 2.3, globalAverage: 4.8, sustainableTarget: 2.0 },
  'Japan': { nationalAverage: 9.0, globalAverage: 4.8, sustainableTarget: 2.0 },
  'South Africa': { nationalAverage: 8.2, globalAverage: 4.8, sustainableTarget: 2.0 },
  'Mexico': { nationalAverage: 3.7, globalAverage: 4.8, sustainableTarget: 2.0 },
  'Other': { nationalAverage: 4.8, globalAverage: 4.8, sustainableTarget: 2.0 },
};

// Get region-specific carbon averages
const getRegionalAverages = (region: string) => {
  return REGIONAL_CARBON_DATA[region] || REGIONAL_CARBON_DATA['USA'];
};

// Primary Carbon Calculator Component
export function CarbonCalculator({ isOpen, onClose }: CalculatorProps) {
  const [state, setState] = useState<CalculatorState>(DEFAULT_STATE);
  const [isCalculating, setIsCalculating] = useState(false);
  const [view, setView] = useState<'questionnaire' | 'results'>('questionnaire');
  
  // Helper function to update state
  const updateState = (category: keyof CalculatorState, key: string, value: any) => {
    setState(prev => {
      const categoryData = prev[category] as Record<string, any>;
      return {
        ...prev,
        [category]: {
          ...categoryData,
          [key]: value
        }
      };
    });
  };

  // Navigation between categories
  const nextCategory = () => {
    if (state.currentCategory < CALCULATOR_CATEGORIES.length - 1) {
      setState(prev => ({ ...prev, currentCategory: prev.currentCategory + 1 }));
    } else {
      calculateFootprint();
    }
  };

  const prevCategory = () => {
    if (state.currentCategory > 0) {
      setState(prev => ({ ...prev, currentCategory: prev.currentCategory - 1 }));
    }
  };

  const goToCategory = (index: number) => {
    setState(prev => ({ ...prev, currentCategory: index }));
  };

  // Calculate the carbon footprint
  const calculateFootprint = () => {
    setIsCalculating(true);
    
    setTimeout(() => {
      // Calculate diet footprint
      const dietFootprint = calculateDietFootprint();
      
      // Calculate home footprint
      const homeFootprint = calculateHomeFootprint();
      
      // Calculate transportation footprint
      const transportFootprint = calculateTransportFootprint();
      
      // Calculate lifestyle footprint (pets, shopping, waste)
      const lifestyleFootprint = calculateLifestyleFootprint();
      
      // Total carbon footprint
      const totalFootprint = dietFootprint + homeFootprint + transportFootprint + lifestyleFootprint;
      
      // Get region-specific carbon averages
      const selectedRegion = state.region;
      console.log("Using region for calculation:", selectedRegion);
      const { nationalAverage, globalAverage, sustainableTarget } = getRegionalAverages(selectedRegion);
      console.log("Regional averages:", { nationalAverage, globalAverage, sustainableTarget });
      
      // Update state with results
      setState(prev => ({
        ...prev,
        results: {
          footprint: parseFloat(totalFootprint.toFixed(1)),
          breakdown: {
            diet: parseFloat(dietFootprint.toFixed(1)),
            home: parseFloat(homeFootprint.toFixed(1)),
            transportation: parseFloat(transportFootprint.toFixed(1)),
            lifestyle: parseFloat(lifestyleFootprint.toFixed(1))
          },
          comparisons: {
            national_average: nationalAverage,
            global_average: globalAverage,
            sustainable_target: sustainableTarget
          },
          region: selectedRegion // Make sure region is passed correctly
        }
      }));
      
      setIsCalculating(false);
      setView('results');
    }, 1500);
  };
  
  // Calculate diet footprint
  const calculateDietFootprint = () => {
    const { beef, dairy, fish, other_meat, vegetables } = state.diet;
    
    // Convert frequency to servings per year
    const beefServings = DIET_FREQUENCY.find(f => f.value === beef)?.servings || 0;
    const dairyServings = DIET_FREQUENCY.find(f => f.value === dairy)?.servings || 0;
    const fishServings = DIET_FREQUENCY.find(f => f.value === fish)?.servings || 0;
    const otherMeatServings = DIET_FREQUENCY.find(f => f.value === other_meat)?.servings || 0;
    const vegetablesServings = DIET_FREQUENCY.find(f => f.value === vegetables)?.servings || 0;
    
    // Calculate CO2 impact
    const beefImpact = (beefServings * 52) * CARBON_FACTORS.DIET.beef / 1000; // Convert to tons
    const dairyImpact = (dairyServings * 52) * CARBON_FACTORS.DIET.dairy / 1000;
    const fishImpact = (fishServings * 52) * CARBON_FACTORS.DIET.fish / 1000;
    const otherMeatImpact = (otherMeatServings * 52) * CARBON_FACTORS.DIET.poultry / 1000;
    const vegetablesImpact = (vegetablesServings * 52) * CARBON_FACTORS.DIET.vegetables / 1000;
    
    return beefImpact + dairyImpact + fishImpact + otherMeatImpact + vegetablesImpact;
  };
  
  // Calculate home footprint
  const calculateHomeFootprint = () => {
    const { size, occupants, energy_type, efficiency } = state.home;
    
    // Get home size in square meters
    const homeSize = HOME_SIZE_OPTIONS.find(h => h.value === size)?.area || 90;
    
    // Baseline energy usage per square meter per year (kWh)
    const baselineEnergyUsage = 100;
    
    // Adjust for occupants (diminishing returns for more occupants)
    const occupancyFactor = 1 / Math.sqrt(occupants);
    
    // Adjust for energy efficiency (0-100%)
    const efficiencyFactor = 1 - (efficiency / 100) * 0.5;
    
    // Calculate energy consumption
    const energyConsumption = homeSize * baselineEnergyUsage * occupancyFactor * efficiencyFactor;
    
    // Calculate CO2 impact based on energy type
    let carbonFactor = CARBON_FACTORS.HOME.electricity;
    if (energy_type === 'natural_gas') carbonFactor = CARBON_FACTORS.HOME.natural_gas;
    if (energy_type === 'heating_oil') carbonFactor = CARBON_FACTORS.HOME.heating_oil;
    
    return (energyConsumption * carbonFactor) / 1000; // Convert to tons
  };
  
  // Calculate transportation footprint
  const calculateTransportFootprint = () => {
    const { bus_trips, train_trips, subway_trips } = state.transport;
    const { type, km_per_week } = state.car;
    const { short_flights, medium_flights, long_flights } = state.air_travel;
    
    // Public transport (assume average trip is 10km)
    const busImpact = (bus_trips * 52) * 10 * CARBON_FACTORS.TRANSPORT.bus / 1000;
    const trainImpact = (train_trips * 52) * 10 * CARBON_FACTORS.TRANSPORT.train / 1000;
    const subwayImpact = (subway_trips * 52) * 10 * CARBON_FACTORS.TRANSPORT.train / 1000;
    
    // Car impact
    let carImpact = 0;
    if (type !== 'none') {
      let carFactor = CARBON_FACTORS.TRANSPORT.car_petrol;
      if (type === 'diesel') carFactor = CARBON_FACTORS.TRANSPORT.car_diesel;
      if (type === 'hybrid') carFactor = CARBON_FACTORS.TRANSPORT.car_hybrid;
      if (type === 'electric') carFactor = CARBON_FACTORS.TRANSPORT.car_electric;
      
      carImpact = (km_per_week * 52) * carFactor / 1000;
    }
    
    // Air travel (short: 500km, medium: 2000km, long: 6000km)
    const shortFlightImpact = short_flights * 500 * CARBON_FACTORS.TRANSPORT.plane_economy / 1000;
    const mediumFlightImpact = medium_flights * 2000 * CARBON_FACTORS.TRANSPORT.plane_economy / 1000;
    const longFlightImpact = long_flights * 6000 * CARBON_FACTORS.TRANSPORT.plane_economy / 1000;
    
    return busImpact + trainImpact + subwayImpact + carImpact + shortFlightImpact + mediumFlightImpact + longFlightImpact;
  };
  
  // Calculate lifestyle footprint
  const calculateLifestyleFootprint = () => {
    const { dogs, cats } = state.pets;
    const { clothing, electronics, other } = state.shopping;
    const { recycling, composting, reduction_efforts } = state.waste;
    
    // Pet impact (tons CO2 per year)
    const dogImpact = dogs * 0.84;
    const catImpact = cats * 0.15;
    
    // Shopping impact (based on number of new items per year)
    const clothingImpact = clothing * 0.1;
    const electronicsImpact = electronics * 0.2;
    const otherImpact = other * 0.05;
    
    // Waste impact
    const baseWasteImpact = 0.5; // tons CO2 per year
    const recyclingReduction = recycling ? 0.2 : 0;
    const compostingReduction = composting ? 0.15 : 0;
    const reductionFactor = reduction_efforts / 100;
    
    const wasteImpact = baseWasteImpact * (1 - recyclingReduction - compostingReduction - reductionFactor);
    
    return dogImpact + catImpact + clothingImpact + electronicsImpact + otherImpact + wasteImpact;
  };
  
  // Reset the calculator
  const resetCalculator = () => {
    setState(DEFAULT_STATE);
    setView('questionnaire');
  };
  
  // Close the calculator
  const handleClose = () => {
    resetCalculator();
    onClose();
  };
  
  // Get color class based on category
  const getCategoryColorClass = (colorName: string) => {
    const colors: Record<string, string> = {
      'green': 'bg-green-500',
      'blue': 'bg-blue-500',
      'amber': 'bg-amber-500',
      'indigo': 'bg-indigo-500',
      'red': 'bg-red-500',
      'sky': 'bg-sky-500',
      'pink': 'bg-pink-500',
      'lime': 'bg-lime-500'
    };
    
    return colors[colorName] || 'bg-primary';
  };
  
  if (!isOpen) return null;
  
  // Current category
  const currentCat = CALCULATOR_CATEGORIES[state.currentCategory];
  
  return (
    <motion.div
      className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="w-full max-w-3xl bg-white rounded-lg overflow-hidden max-h-[90vh] flex flex-col"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
      >
        <Card className="flex-1 overflow-hidden flex flex-col">
          <CardHeader className="bg-primary/10 flex flex-row items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Leaf className="h-5 w-5" />
              Carbon Footprint Calculator
            </CardTitle>
            <Button
              variant="ghost"
              size="icon"
              onClick={handleClose}
              className="h-8 w-8 p-0"
            >
              <X className="h-4 w-4" />
              <span className="sr-only">Close</span>
            </Button>
          </CardHeader>
          
          {/* Main content */}
          <CardContent className="p-0 flex-1 overflow-hidden flex flex-col">
            {view === 'questionnaire' ? (
              <>
                {/* Categories sidebar - visible on medium screens and up */}
                <div className="grid grid-cols-1 md:grid-cols-4">
                  <div className="hidden md:block bg-muted/30 p-2 border-r">
                    <ScrollArea className="h-[60vh]">
                      {/* Region selector */}
                      <div className="p-2 mb-4 border-b">
                        <Label className="text-sm mb-1 block">Select your region:</Label>
                        <Select 
                          value={state.region} 
                          onValueChange={(value) => setState(prev => ({ ...prev, region: value }))}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select region" />
                          </SelectTrigger>
                          <SelectContent>
                            {Object.keys(REGIONAL_CARBON_DATA).map((region) => (
                              <SelectItem key={region} value={region}>
                                {region}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      
                      <div className="space-y-1 pr-2">
                        {CALCULATOR_CATEGORIES.map((category, index) => {
                          const CategoryIcon = category.icon;
                          const isActive = index === state.currentCategory;
                          const isCompleted = index < state.currentCategory;
                          
                          return (
                            <Button
                              key={category.id}
                              variant={isActive ? "default" : "ghost"}
                              className={`w-full justify-start ${isActive ? '' : 'hover:bg-muted/50'}`}
                              onClick={() => goToCategory(index)}
                            >
                              <div className="mr-2 flex h-6 w-6 items-center justify-center rounded-full">
                                {isCompleted ? (
                                  <CheckCircle className="h-4 w-4 text-primary" />
                                ) : (
                                  <CategoryIcon className="h-4 w-4" />
                                )}
                              </div>
                              {category.label}
                            </Button>
                          );
                        })}
                      </div>
                    </ScrollArea>
                  </div>
                  
                  {/* Question area */}
                  <div className="md:col-span-3 flex flex-col">
                    {/* Region selector and progress indicator for mobile */}
                    <div className="md:hidden p-4 border-b">
                      {/* Region selector for mobile */}
                      <div className="mb-4">
                        <Label className="text-sm mb-1 block">Select your region:</Label>
                        <Select 
                          value={state.region} 
                          onValueChange={(value) => setState(prev => ({ ...prev, region: value }))}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select region" />
                          </SelectTrigger>
                          <SelectContent>
                            {Object.keys(REGIONAL_CARBON_DATA).map((region) => (
                              <SelectItem key={region} value={region}>
                                {region}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      
                      {/* Progress indicator */}
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-sm font-medium">
                          {state.currentCategory + 1} of {CALCULATOR_CATEGORIES.length}
                        </span>
                        <span className="text-sm text-muted-foreground">
                          {Math.round(((state.currentCategory + 1) / CALCULATOR_CATEGORIES.length) * 100)}%
                        </span>
                      </div>
                      <Progress value={((state.currentCategory + 1) / CALCULATOR_CATEGORIES.length) * 100} />
                    </div>
                    
                    {/* Current question */}
                    <ScrollArea className="flex-1">
                      <div className="p-6">
                        <div className="flex items-center gap-2 mb-2">
                          <div className={`rounded-full p-2 ${getCategoryColorClass(currentCat.color)}`}>
                            <currentCat.icon className="h-5 w-5 text-white" />
                          </div>
                          <h3 className="text-xl font-semibold">{currentCat.label}</h3>
                        </div>
                        
                        <p className="text-muted-foreground mb-6">{currentCat.description}</p>
                        
                        {/* Diet category */}
                        {currentCat.id === 'diet' && (
                          <div className="space-y-6">
                            <div className="space-y-4">
                              <Label className="font-medium">How often do you have milk, cheese, or other dairy products?</Label>
                              <div className="grid gap-2">
                                {DIET_FREQUENCY.map((frequency) => (
                                  <div 
                                    key={frequency.value}
                                    className={`
                                      p-3 rounded-lg border-2 cursor-pointer transition-colors
                                      ${state.diet.dairy === frequency.value ? 'border-primary bg-primary/5' : 'border-transparent hover:border-primary/30 bg-muted/30'}
                                    `}
                                    onClick={() => updateState('diet', 'dairy', frequency.value)}
                                  >
                                    <div className="flex justify-between items-center">
                                      <span className="font-medium">{frequency.label}</span>
                                      <span className="text-sm text-muted-foreground">{frequency.servings} servings</span>
                                    </div>
                                    <p className="text-sm text-muted-foreground">{frequency.description}</p>
                                  </div>
                                ))}
                              </div>
                            </div>
                            
                            <div className="space-y-4">
                              <Label className="font-medium">How often do you eat beef or lamb?</Label>
                              <RadioGroup value={state.diet.beef} onValueChange={(value) => updateState('diet', 'beef', value)}>
                                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                                  {DIET_FREQUENCY.map((frequency) => (
                                    <div key={frequency.value} className="flex items-center space-x-2">
                                      <RadioGroupItem value={frequency.value} id={`beef-${frequency.value}`} />
                                      <Label htmlFor={`beef-${frequency.value}`}>{frequency.label}</Label>
                                    </div>
                                  ))}
                                </div>
                              </RadioGroup>
                            </div>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                              <div className="space-y-4">
                                <Label className="font-medium">How often do you eat fish?</Label>
                                <Select value={state.diet.fish} onValueChange={(value) => updateState('diet', 'fish', value)}>
                                  <SelectTrigger>
                                    <SelectValue placeholder="Select frequency" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    {DIET_FREQUENCY.map((frequency) => (
                                      <SelectItem key={frequency.value} value={frequency.value}>{frequency.label}</SelectItem>
                                    ))}
                                  </SelectContent>
                                </Select>
                              </div>
                              
                              <div className="space-y-4">
                                <Label className="font-medium">How often do you eat other meat (chicken, pork)?</Label>
                                <Select value={state.diet.other_meat} onValueChange={(value) => updateState('diet', 'other_meat', value)}>
                                  <SelectTrigger>
                                    <SelectValue placeholder="Select frequency" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    {DIET_FREQUENCY.map((frequency) => (
                                      <SelectItem key={frequency.value} value={frequency.value}>{frequency.label}</SelectItem>
                                    ))}
                                  </SelectContent>
                                </Select>
                              </div>
                            </div>
                          </div>
                        )}
                        
                        {/* Home category */}
                        {currentCat.id === 'home' && (
                          <div className="space-y-6">
                            <div className="space-y-4">
                              <Label className="font-medium">What size is your home?</Label>
                              <div className="grid gap-2">
                                {HOME_SIZE_OPTIONS.map((option) => (
                                  <div 
                                    key={option.value}
                                    className={`
                                      p-3 rounded-lg border-2 cursor-pointer transition-colors
                                      ${state.home.size === option.value ? 'border-primary bg-primary/5' : 'border-transparent hover:border-primary/30 bg-muted/30'}
                                    `}
                                    onClick={() => updateState('home', 'size', option.value)}
                                  >
                                    <div className="flex justify-between items-center">
                                      <span className="font-medium">{option.label}</span>
                                      <span className="text-sm text-muted-foreground">{option.area}m²</span>
                                    </div>
                                    <p className="text-sm text-muted-foreground">{option.description}</p>
                                  </div>
                                ))}
                              </div>
                            </div>
                            
                            <div className="space-y-4">
                              <Label className="font-medium">How many people live in your home?</Label>
                              <div className="flex flex-wrap gap-2">
                                {[1, 2, 3, 4, 5, 6].map((num) => (
                                  <Button 
                                    key={num}
                                    type="button"
                                    variant={state.home.occupants === num ? "default" : "outline"}
                                    className="w-16 h-16"
                                    onClick={() => updateState('home', 'occupants', num)}
                                  >
                                    {num}
                                  </Button>
                                ))}
                              </div>
                            </div>
                            
                            <div className="space-y-4">
                              <Label className="font-medium">Primary energy source</Label>
                              <RadioGroup value={state.home.energy_type} onValueChange={(value) => updateState('home', 'energy_type', value)}>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                  <div className="flex items-center space-x-2">
                                    <RadioGroupItem value="electricity" id="energy-electricity" />
                                    <Label htmlFor="energy-electricity">Electricity</Label>
                                  </div>
                                  <div className="flex items-center space-x-2">
                                    <RadioGroupItem value="natural_gas" id="energy-gas" />
                                    <Label htmlFor="energy-gas">Natural Gas</Label>
                                  </div>
                                  <div className="flex items-center space-x-2">
                                    <RadioGroupItem value="heating_oil" id="energy-oil" />
                                    <Label htmlFor="energy-oil">Heating Oil</Label>
                                  </div>
                                  <div className="flex items-center space-x-2">
                                    <RadioGroupItem value="renewable" id="energy-renewable" />
                                    <Label htmlFor="energy-renewable">Renewable Energy</Label>
                                  </div>
                                </div>
                              </RadioGroup>
                            </div>
                            
                            <div className="space-y-4">
                              <div className="flex justify-between items-center">
                                <Label className="font-medium">Energy efficiency of your home</Label>
                                <span className="text-sm font-medium">{state.home.efficiency}%</span>
                              </div>
                              <Slider
                                value={[state.home.efficiency]}
                                min={0}
                                max={100}
                                step={5}
                                onValueChange={(value) => updateState('home', 'efficiency', value[0])}
                              />
                              <div className="flex justify-between text-sm text-muted-foreground">
                                <span>Not efficient</span>
                                <span>Average</span>
                                <span>Very efficient</span>
                              </div>
                            </div>
                          </div>
                        )}
                        
                        {/* Pets category */}
                        {currentCat.id === 'pets' && (
                          <div className="space-y-6">
                            <div className="space-y-4">
                              <Label className="font-medium">How many dogs do you have?</Label>
                              <div className="flex flex-wrap gap-2">
                                {[0, 1, 2, 3, 4, 5].map((num) => (
                                  <Button 
                                    key={num}
                                    type="button"
                                    variant={state.pets.dogs === num ? "default" : "outline"}
                                    className="w-12 h-12"
                                    onClick={() => updateState('pets', 'dogs', num)}
                                  >
                                    {num}
                                  </Button>
                                ))}
                              </div>
                            </div>
                            
                            <div className="space-y-4">
                              <Label className="font-medium">How many cats do you have?</Label>
                              <div className="flex flex-wrap gap-2">
                                {[0, 1, 2, 3, 4, 5].map((num) => (
                                  <Button 
                                    key={num}
                                    type="button"
                                    variant={state.pets.cats === num ? "default" : "outline"}
                                    className="w-12 h-12"
                                    onClick={() => updateState('pets', 'cats', num)}
                                  >
                                    {num}
                                  </Button>
                                ))}
                              </div>
                            </div>
                            
                            <div className="space-y-4">
                              <Label className="font-medium">How many other pets do you have?</Label>
                              <Input
                                type="number"
                                min={0}
                                value={state.pets.other}
                                onChange={(e) => updateState('pets', 'other', parseInt(e.target.value) || 0)}
                              />
                            </div>
                          </div>
                        )}
                        
                        {/* Transport category */}
                        {currentCat.id === 'transport' && (
                          <div className="space-y-6">
                            <div className="space-y-4">
                              <Label className="font-medium">How many times per week do you take the bus?</Label>
                              <div className="flex flex-wrap gap-2">
                                {[0, 1, 2, 3, 4, 5, 10, 15].map((num) => (
                                  <Button 
                                    key={num}
                                    type="button"
                                    variant={state.transport.bus_trips === num ? "default" : "outline"}
                                    className="min-w-[3rem]"
                                    onClick={() => updateState('transport', 'bus_trips', num)}
                                  >
                                    {num}
                                  </Button>
                                ))}
                              </div>
                            </div>
                            
                            <div className="space-y-4">
                              <Label className="font-medium">How many times per week do you take the train?</Label>
                              <Input
                                type="number"
                                min={0}
                                value={state.transport.train_trips}
                                onChange={(e) => updateState('transport', 'train_trips', parseInt(e.target.value) || 0)}
                              />
                            </div>
                            
                            <div className="space-y-4">
                              <Label className="font-medium">How many times per week do you take the subway/metro?</Label>
                              <Input
                                type="number"
                                min={0}
                                value={state.transport.subway_trips}
                                onChange={(e) => updateState('transport', 'subway_trips', parseInt(e.target.value) || 0)}
                              />
                            </div>
                          </div>
                        )}
                        
                        {/* Car category */}
                        {currentCat.id === 'car' && (
                          <div className="space-y-6">
                            <div className="space-y-4">
                              <Label className="font-medium">What type of car do you drive?</Label>
                              <RadioGroup value={state.car.type} onValueChange={(value) => updateState('car', 'type', value)}>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                  <div className="flex items-center space-x-2">
                                    <RadioGroupItem value="none" id="car-none" />
                                    <Label htmlFor="car-none">No car</Label>
                                  </div>
                                  <div className="flex items-center space-x-2">
                                    <RadioGroupItem value="petrol" id="car-petrol" />
                                    <Label htmlFor="car-petrol">Petrol/Gasoline</Label>
                                  </div>
                                  <div className="flex items-center space-x-2">
                                    <RadioGroupItem value="diesel" id="car-diesel" />
                                    <Label htmlFor="car-diesel">Diesel</Label>
                                  </div>
                                  <div className="flex items-center space-x-2">
                                    <RadioGroupItem value="hybrid" id="car-hybrid" />
                                    <Label htmlFor="car-hybrid">Hybrid</Label>
                                  </div>
                                  <div className="flex items-center space-x-2">
                                    <RadioGroupItem value="electric" id="car-electric" />
                                    <Label htmlFor="car-electric">Electric</Label>
                                  </div>
                                </div>
                              </RadioGroup>
                            </div>
                            
                            {state.car.type !== 'none' && (
                              <div className="space-y-4">
                                <Label className="font-medium">
                                  How many kilometers do you drive per week? (approximately)
                                </Label>
                                <div className="flex flex-wrap gap-2">
                                  {[0, 50, 100, 200, 300, 500].map((num) => (
                                    <Button 
                                      key={num}
                                      type="button"
                                      variant={state.car.km_per_week === num ? "default" : "outline"}
                                      className="min-w-[4rem]"
                                      onClick={() => updateState('car', 'km_per_week', num)}
                                    >
                                      {num}
                                    </Button>
                                  ))}
                                </div>
                                <Input
                                  type="number"
                                  min={0}
                                  value={state.car.km_per_week}
                                  onChange={(e) => updateState('car', 'km_per_week', parseInt(e.target.value) || 0)}
                                  placeholder="Custom value"
                                  className="mt-2"
                                />
                              </div>
                            )}
                          </div>
                        )}
                        
                        {/* Air travel category */}
                        {currentCat.id === 'air_travel' && (
                          <div className="space-y-6">
                            <div className="space-y-4">
                              <Label className="font-medium">How many short flights do you take per year? (under 3 hours)</Label>
                              <div className="flex flex-wrap gap-2">
                                {[0, 1, 2, 4, 6, 10].map((num) => (
                                  <Button 
                                    key={num}
                                    type="button"
                                    variant={state.air_travel.short_flights === num ? "default" : "outline"}
                                    className="min-w-[3rem]"
                                    onClick={() => updateState('air_travel', 'short_flights', num)}
                                  >
                                    {num}
                                  </Button>
                                ))}
                              </div>
                            </div>
                            
                            <div className="space-y-4">
                              <Label className="font-medium">How many medium flights do you take per year? (3-6 hours)</Label>
                              <div className="flex flex-wrap gap-2">
                                {[0, 1, 2, 4, 6].map((num) => (
                                  <Button 
                                    key={num}
                                    type="button"
                                    variant={state.air_travel.medium_flights === num ? "default" : "outline"}
                                    className="min-w-[3rem]"
                                    onClick={() => updateState('air_travel', 'medium_flights', num)}
                                  >
                                    {num}
                                  </Button>
                                ))}
                              </div>
                            </div>
                            
                            <div className="space-y-4">
                              <Label className="font-medium">How many long flights do you take per year? (over 6 hours)</Label>
                              <div className="flex flex-wrap gap-2">
                                {[0, 1, 2, 4].map((num) => (
                                  <Button 
                                    key={num}
                                    type="button"
                                    variant={state.air_travel.long_flights === num ? "default" : "outline"}
                                    className="min-w-[3rem]"
                                    onClick={() => updateState('air_travel', 'long_flights', num)}
                                  >
                                    {num}
                                  </Button>
                                ))}
                              </div>
                            </div>
                          </div>
                        )}
                        
                        {/* Shopping category */}
                        {currentCat.id === 'shopping' && (
                          <div className="space-y-6">
                            <div className="space-y-4">
                              <Label className="font-medium">
                                How many new clothing items do you buy per month? (on average)
                              </Label>
                              <div className="flex flex-wrap gap-2">
                                {[0, 1, 2, 3, 5, 10].map((num) => (
                                  <Button 
                                    key={num}
                                    type="button"
                                    variant={state.shopping.clothing === num ? "default" : "outline"}
                                    className="min-w-[3rem]"
                                    onClick={() => updateState('shopping', 'clothing', num)}
                                  >
                                    {num}
                                  </Button>
                                ))}
                              </div>
                            </div>
                            
                            <div className="space-y-4">
                              <Label className="font-medium">
                                How many electronic devices do you buy per year? (on average)
                              </Label>
                              <div className="flex flex-wrap gap-2">
                                {[0, 1, 2, 3, 5].map((num) => (
                                  <Button 
                                    key={num}
                                    type="button"
                                    variant={state.shopping.electronics === num ? "default" : "outline"}
                                    className="min-w-[3rem]"
                                    onClick={() => updateState('shopping', 'electronics', num)}
                                  >
                                    {num}
                                  </Button>
                                ))}
                              </div>
                            </div>
                            
                            <div className="space-y-4">
                              <Label className="font-medium">
                                How many other shopping items do you buy per month? (household goods, etc.)
                              </Label>
                              <Input
                                type="number"
                                min={0}
                                value={state.shopping.other}
                                onChange={(e) => updateState('shopping', 'other', parseInt(e.target.value) || 0)}
                              />
                            </div>
                          </div>
                        )}
                        
                        {/* Waste category */}
                        {currentCat.id === 'waste' && (
                          <div className="space-y-6">
                            <div className="space-y-4">
                              <div className="flex items-center justify-between">
                                <Label className="font-medium">Do you recycle?</Label>
                                <div className="flex items-center space-x-2">
                                  <Button
                                    variant={state.waste.recycling ? "default" : "outline"}
                                    size="sm"
                                    onClick={() => updateState('waste', 'recycling', true)}
                                  >
                                    Yes
                                  </Button>
                                  <Button
                                    variant={!state.waste.recycling ? "default" : "outline"}
                                    size="sm"
                                    onClick={() => updateState('waste', 'recycling', false)}
                                  >
                                    No
                                  </Button>
                                </div>
                              </div>
                            </div>
                            
                            <div className="space-y-4">
                              <div className="flex items-center justify-between">
                                <Label className="font-medium">Do you compost?</Label>
                                <div className="flex items-center space-x-2">
                                  <Button
                                    variant={state.waste.composting ? "default" : "outline"}
                                    size="sm"
                                    onClick={() => updateState('waste', 'composting', true)}
                                  >
                                    Yes
                                  </Button>
                                  <Button
                                    variant={!state.waste.composting ? "default" : "outline"}
                                    size="sm"
                                    onClick={() => updateState('waste', 'composting', false)}
                                  >
                                    No
                                  </Button>
                                </div>
                              </div>
                            </div>
                            
                            <div className="space-y-4">
                              <div className="flex justify-between items-center">
                                <Label className="font-medium">
                                  How much effort do you put into reducing waste?
                                </Label>
                                <span className="text-sm font-medium">{state.waste.reduction_efforts}%</span>
                              </div>
                              <Slider
                                value={[state.waste.reduction_efforts]}
                                min={0}
                                max={100}
                                step={10}
                                onValueChange={(value) => updateState('waste', 'reduction_efforts', value[0])}
                              />
                              <div className="flex justify-between text-sm text-muted-foreground">
                                <span>Minimal effort</span>
                                <span>Average</span>
                                <span>Maximum effort</span>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    </ScrollArea>
                  </div>
                </div>
                
                {/* Navigation footer */}
                <div className="border-t p-4 flex items-center justify-between">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={prevCategory}
                    disabled={state.currentCategory === 0}
                  >
                    <ChevronLeft className="h-4 w-4 mr-2" />
                    Previous
                  </Button>
                  
                  {state.currentCategory < CALCULATOR_CATEGORIES.length - 1 ? (
                    <Button
                      size="sm"
                      onClick={nextCategory}
                    >
                      Next
                      <ChevronRight className="h-4 w-4 ml-2" />
                    </Button>
                  ) : (
                    <Button
                      size="sm"
                      onClick={calculateFootprint}
                      disabled={isCalculating}
                    >
                      {isCalculating ? (
                        <>
                          <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                          Calculating...
                        </>
                      ) : (
                        <>
                          <ArrowRight className="h-4 w-4 mr-2" />
                          Calculate Footprint
                        </>
                      )}
                    </Button>
                  )}
                </div>
              </>
            ) : (
              // Results view
              <ScrollArea className="h-[70vh]">
                <div className="p-6">
                  {state.results && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="space-y-8"
                    >
                      {/* Main result */}
                      <div className="text-center">
                        <h2 className="text-2xl font-semibold mb-2">Your Carbon Footprint</h2>
                        <div className="text-6xl font-bold text-primary">
                          {state.results.footprint}
                        </div>
                        <div className="text-xl text-muted-foreground mb-4">
                          tons of CO₂ per year
                        </div>
                        
                        <div className="inline-flex items-center gap-2 rounded-full bg-muted px-4 py-1">
                          {state.results.footprint < state.results.comparisons.national_average ? (
                            <>
                              <span className="font-medium">That's</span>
                              <span className="font-bold text-green-600">
                                {Math.round((1 - state.results.footprint / state.results.comparisons.national_average) * 100)}% less than
                              </span>
                              <span>the {state.results.region} average.</span>
                            </>
                          ) : (
                            <>
                              <span className="font-medium">That's</span>
                              <span className="font-bold text-red-600">
                                {Math.round((state.results.footprint / state.results.comparisons.national_average - 1) * 100)}% more than
                              </span>
                              <span>the {state.results.region} average.</span>
                            </>
                          )}
                        </div>
                      </div>
                      
                      {/* Breakdown */}
                      <div>
                        <h3 className="text-xl font-semibold mb-4">Breakdown by Category</h3>
                        <div className="space-y-4">
                          <div className="space-y-2">
                            <div className="flex justify-between items-center">
                              <div className="flex items-center gap-2">
                                <Utensils className="h-4 w-4 text-green-600" />
                                <span>Diet</span>
                              </div>
                              <span className="font-medium">{state.results.breakdown.diet} tons</span>
                            </div>
                            <Progress 
                              value={(state.results.breakdown.diet / state.results.footprint) * 100} 
                              className="h-2"
                              indicatorClassName="bg-green-600"
                            />
                          </div>
                          
                          <div className="space-y-2">
                            <div className="flex justify-between items-center">
                              <div className="flex items-center gap-2">
                                <Home className="h-4 w-4 text-blue-600" />
                                <span>Home Energy</span>
                              </div>
                              <span className="font-medium">{state.results.breakdown.home} tons</span>
                            </div>
                            <Progress 
                              value={(state.results.breakdown.home / state.results.footprint) * 100} 
                              className="h-2"
                              indicatorClassName="bg-blue-600"
                            />
                          </div>
                          
                          <div className="space-y-2">
                            <div className="flex justify-between items-center">
                              <div className="flex items-center gap-2">
                                <Car className="h-4 w-4 text-red-600" />
                                <span>Transportation</span>
                              </div>
                              <span className="font-medium">{state.results.breakdown.transportation} tons</span>
                            </div>
                            <Progress 
                              value={(state.results.breakdown.transportation / state.results.footprint) * 100} 
                              className="h-2"
                              indicatorClassName="bg-red-600"
                            />
                          </div>
                          
                          <div className="space-y-2">
                            <div className="flex justify-between items-center">
                              <div className="flex items-center gap-2">
                                <ShoppingBag className="h-4 w-4 text-purple-600" />
                                <span>Lifestyle & Consumption</span>
                              </div>
                              <span className="font-medium">{state.results.breakdown.lifestyle} tons</span>
                            </div>
                            <Progress 
                              value={(state.results.breakdown.lifestyle / state.results.footprint) * 100} 
                              className="h-2"
                              indicatorClassName="bg-purple-600"
                            />
                          </div>
                        </div>
                      </div>
                      
                      {/* Comparisons */}
                      <div>
                        <h3 className="text-xl font-semibold mb-4">How You Compare</h3>
                        <div className="grid gap-4 grid-cols-1 sm:grid-cols-3">
                          <Card>
                            <CardContent className="pt-6">
                              <div className="text-center">
                                <span className="text-sm text-muted-foreground">Your Footprint</span>
                                <div className="text-3xl font-bold">{state.results.footprint}</div>
                                <span className="text-xs text-muted-foreground">tons CO₂/year</span>
                              </div>
                            </CardContent>
                          </Card>
                          
                          <Card>
                            <CardContent className="pt-6">
                              <div className="text-center">
                                <span className="text-sm text-muted-foreground">{state.results.region} Average</span>
                                <div className="text-3xl font-bold">{state.results.comparisons.national_average}</div>
                                <span className="text-xs text-muted-foreground">tons CO₂/year</span>
                              </div>
                            </CardContent>
                          </Card>
                          
                          <Card>
                            <CardContent className="pt-6">
                              <div className="text-center">
                                <span className="text-sm text-muted-foreground">Sustainable Target</span>
                                <div className="text-3xl font-bold">{state.results.comparisons.sustainable_target}</div>
                                <span className="text-xs text-muted-foreground">tons CO₂/year</span>
                              </div>
                            </CardContent>
                          </Card>
                        </div>
                      </div>
                      
                      {/* Regional Comparison */}
                      <div>
                        <Card className="bg-primary/5 border-primary/20">
                          <CardContent className="pt-6">
                            <div className="flex flex-col sm:flex-row items-center gap-6">
                              <div className="bg-primary/10 w-24 h-24 rounded-full flex items-center justify-center">
                                <Globe className="h-12 w-12 text-primary" />
                              </div>
                              
                              <div className="flex-1 text-center sm:text-left">
                                <h3 className="text-xl font-semibold mb-1">Regional Comparison</h3>
                                <p className="text-muted-foreground mb-2">
                                  Your carbon footprint is <span className="font-semibold">{state.results.footprint < state.results.comparisons.national_average 
                                    ? 'below' : 'above'}</span> the <span className="font-semibold">{state.results.region}</span> national average.
                                </p>
                                <div className="text-sm text-muted-foreground">
                                  <p>Average footprint in {state.results.region}: <span className="font-semibold">{state.results.comparisons.national_average} tons CO2/year</span></p>
                                  <p>Global average: <span className="font-semibold">{state.results.comparisons.global_average} tons CO2/year</span></p>
                                  <p>Sustainable target: <span className="font-semibold">{state.results.comparisons.sustainable_target} tons CO2/year</span></p>
                                </div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                      
                      {/* Personalized Recommendations */}
                      <div>
                        <h3 className="text-xl font-semibold mb-4">Personalized Recommendations</h3>
                        <div className="space-y-4">
                          {/* Diet recommendations based on actual diet choices */}
                          {state.diet.beef === 'daily' || state.diet.beef === 'multiple' ? (
                            <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
                              <div className="rounded-full p-2 bg-green-100 text-green-600">
                                <Utensils className="h-4 w-4" />
                              </div>
                              <div>
                                <h4 className="font-medium">High-Impact Diet Change: Reduce Beef Consumption</h4>
                                <p className="text-sm text-muted-foreground">
                                  You indicated frequent beef consumption, which has the highest carbon footprint of all foods.
                                  Reducing beef to once or twice a week could save approximately {(2.5 * 52 / 1000).toFixed(1)} tons of CO₂ per year.
                                  Try substituting with plant-based proteins, chicken, or sustainably sourced fish.
                                </p>
                              </div>
                            </div>
                          ) : state.diet.other_meat === 'daily' || state.diet.other_meat === 'multiple' ? (
                            <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
                              <div className="rounded-full p-2 bg-green-100 text-green-600">
                                <Utensils className="h-4 w-4" />
                              </div>
                              <div>
                                <h4 className="font-medium">Diet Adjustment: Reduce Meat Consumption</h4>
                                <p className="text-sm text-muted-foreground">
                                  Based on your frequent meat consumption, trying 2-3 plant-based days per week could reduce your dietary footprint by up to 20%.
                                  Plant-based meals centered around legumes, nuts, and whole grains provide complete nutrition while significantly reducing emissions.
                                </p>
                              </div>
                            </div>
                          ) : null}
                          
                          {/* Home energy recommendations based on home size and efficiency */}
                          {state.home.size.includes('large') && state.home.efficiency < 60 ? (
                            <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
                              <div className="rounded-full p-2 bg-amber-100 text-amber-600">
                                <Zap className="h-4 w-4" />
                              </div>
                              <div>
                                <h4 className="font-medium">Large Home Energy Efficiency</h4>
                                <p className="text-sm text-muted-foreground">
                                  Your large home with lower energy efficiency represents a significant opportunity for improvement.
                                  For immediate impact: Seal windows and doors, improve insulation in the attic, and install a smart thermostat.
                                  For larger returns: Consider a home energy audit and upgrading to energy-efficient appliances.
                                  These changes could reduce your home energy footprint by 25-40%.
                                </p>
                              </div>
                            </div>
                          ) : state.home.energy_type === 'electricity' && state.home.efficiency < 70 ? (
                            <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
                              <div className="rounded-full p-2 bg-amber-100 text-amber-600">
                                <Zap className="h-4 w-4" />
                              </div>
                              <div>
                                <h4 className="font-medium">Electricity Optimization</h4>
                                <p className="text-sm text-muted-foreground">
                                  With your electricity usage, consider switching to LED lighting (saving up to 80% on lighting energy),
                                  using power strips to eliminate phantom energy use, and upgrading to ENERGY STAR certified appliances.
                                  Also explore green energy options from your utility provider or consider rooftop solar if you own your home.
                                </p>
                              </div>
                            </div>
                          ) : null}
                          
                          {/* Transportation recommendations based on car type and usage */}
                          {state.car.type === 'petrol' && state.car.km_per_week > 150 ? (
                            <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
                              <div className="rounded-full p-2 bg-blue-100 text-blue-600">
                                <Car className="h-4 w-4" />
                              </div>
                              <div>
                                <h4 className="font-medium">High-Mileage Petrol Vehicle Impact</h4>
                                <p className="text-sm text-muted-foreground">
                                  Your petrol vehicle usage of {state.car.km_per_week} km per week contributes approximately {((state.car.km_per_week * 52 * CARBON_FACTORS.TRANSPORT.car_petrol) / 1000).toFixed(1)} tons of CO₂ yearly.
                                  Consider: Carpooling (saving 50% per shared trip), combining errands to reduce trips, using public transit for commuting once or twice weekly,
                                  and keeping your vehicle well-maintained for optimal efficiency. Long-term, an electric or hybrid vehicle could reduce emissions by 50-70%.
                                </p>
                              </div>
                            </div>
                          ) : state.air_travel.long_flights > 1 ? (
                            <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
                              <div className="rounded-full p-2 bg-blue-100 text-blue-600">
                                <Plane className="h-4 w-4" />
                              </div>
                              <div>
                                <h4 className="font-medium">Air Travel Footprint</h4>
                                <p className="text-sm text-muted-foreground">
                                  Your {state.air_travel.long_flights} long-distance flights create approximately {(state.air_travel.long_flights * 6000 * CARBON_FACTORS.TRANSPORT.plane_economy / 1000).toFixed(1)} tons of CO₂.
                                  Options to consider: Combine trips when possible, choose direct flights (takeoff and landing use the most fuel),
                                  investigate train alternatives for shorter trips, and consider purchasing quality carbon offsets from verified projects.
                                </p>
                              </div>
                            </div>
                          ) : null}
                          
                          {/* Lifestyle recommendations based on consumption patterns */}
                          {state.shopping.electronics > 3 ? (
                            <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
                              <div className="rounded-full p-2 bg-purple-100 text-purple-600">
                                <ShoppingBag className="h-4 w-4" />
                              </div>
                              <div>
                                <h4 className="font-medium">Electronic Consumption Impact</h4>
                                <p className="text-sm text-muted-foreground">
                                  Your electronics purchases contribute significantly to your carbon footprint. The manufacturing of devices creates substantial emissions.
                                  Recommendations: Extend device lifespans through maintenance and repairs, consider refurbished devices for replacements,
                                  and responsibly recycle electronics through certified programs to recover valuable materials.
                                </p>
                              </div>
                            </div>
                          ) : state.shopping.clothing > 5 ? (
                            <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
                              <div className="rounded-full p-2 bg-purple-100 text-purple-600">
                                <ShoppingBag className="h-4 w-4" />
                              </div>
                              <div>
                                <h4 className="font-medium">Fashion Footprint</h4>
                                <p className="text-sm text-muted-foreground">
                                  Your clothing purchases suggest a significant fashion footprint. Each new clothing item produces approximately 10-20kg of CO₂.
                                  Consider: Building a capsule wardrobe of versatile, high-quality items, exploring second-hand and vintage clothing,
                                  choosing natural, sustainable fabrics, and supporting brands with transparent, eco-friendly manufacturing practices.
                                </p>
                              </div>
                            </div>
                          ) : null}
                          
                          {/* Waste management recommendations */}
                          {!state.waste.recycling || !state.waste.composting ? (
                            <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
                              <div className="rounded-full p-2 bg-lime-100 text-lime-600">
                                <Recycle className="h-4 w-4" />
                              </div>
                              <div>
                                <h4 className="font-medium">Waste Management Improvements</h4>
                                <p className="text-sm text-muted-foreground">
                                  {!state.waste.recycling && !state.waste.composting 
                                    ? "Starting both recycling and composting could reduce your waste-related emissions by up to 35%." 
                                    : !state.waste.recycling 
                                      ? "Adding recycling to your existing composting efforts could reduce waste emissions by an additional 20%." 
                                      : "Adding composting to your recycling routine could divert up to 30% more waste from landfills."}
                                  Food waste composting prevents methane emissions from landfills, while recycling reduces the need for energy-intensive new materials.
                                </p>
                              </div>
                            </div>
                          ) : null}
                        </div>
                        
                        {/* Fallback recommendation if none of the targeted ones apply */}
                        {!(state.diet.beef === 'daily' || state.diet.beef === 'multiple' || 
                           state.diet.other_meat === 'daily' || state.diet.other_meat === 'multiple' ||
                           (state.home.size.includes('large') && state.home.efficiency < 60) || 
                           (state.home.energy_type === 'electricity' && state.home.efficiency < 70) ||
                           (state.car.type === 'petrol' && state.car.km_per_week > 150) ||
                           state.air_travel.long_flights > 1 ||
                           state.shopping.electronics > 3 ||
                           state.shopping.clothing > 5 ||
                           !state.waste.recycling || !state.waste.composting) && (
                          <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
                            <div className="rounded-full p-2 bg-primary/20 text-primary">
                              <ThumbsUp className="h-4 w-4" />
                            </div>
                            <div>
                              <h4 className="font-medium">Looking Good! Here are some general tips</h4>
                              <p className="text-sm text-muted-foreground">
                                Based on your responses, you're already making many sustainable choices! To further reduce your impact:
                                <br/>• Consider joining or starting community sustainability initiatives
                                <br/>• Track your consumption and look for patterns where you can improve
                                <br/>• Invest in quality items that last longer and reduce waste
                                <br/>• Support companies with strong environmental commitments
                              </p>
                            </div>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </div>
              </ScrollArea>
            )}
          </CardContent>
          
          {/* Footer actions for results view */}
          {view === 'results' && (
            <div className="border-t p-4 flex items-center justify-between">
              <Button
                variant="outline"
                onClick={() => setView('questionnaire')}
              >
                <ChevronLeft className="h-4 w-4 mr-2" />
                Back to Calculator
              </Button>
              
              <Button onClick={resetCalculator}>
                <RefreshCw className="h-4 w-4 mr-2" />
                Start Over
              </Button>
            </div>
          )}
        </Card>
      </motion.div>
    </motion.div>
  );
}