import { useState, useContext } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { AuthContext } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { PurchasedGoodsStepwise } from "./purchased-goods-stepwise";
import { CapitalGoodsStepwise } from "./capital-goods-stepwise";
import { FuelAndEnergyStepwise } from "./fuel-and-energy-stepwise";
import { UpstreamTransportationStepwise } from "./upstream-transportation-stepwise";
import { BusinessTravelStepwise } from "./business-travel-stepwise";
import { WasteGeneratedStepwise } from "./waste-generated-stepwise";
import { EmployeeCommutingStepwise } from "./employee-commuting-stepwise";
import { UpstreamLeasedAssetsStepwise } from "./upstream-leased-assets-stepwise";
import { DownstreamTransportationStepwise } from "./downstream-transportation-stepwise";
import { ProcessingSoldProductsStepwise } from "./processing-sold-products-stepwise";
import { UseSoldProductsStepwise } from "./use-sold-products-stepwise";
import { EndOfLifeTreatmentStepwise } from "./end-of-life-treatment-stepwise";
import { DownstreamLeasedAssetsStepwise } from "./downstream-leased-assets-stepwise";
import { FranchisesStepwise } from "./franchises-stepwise";
import { InvestmentsStepwise } from "./investments-stepwise";
import { EmissionFactorSelector } from "./emission-factor-selector";
import { CategorySelector } from "./category-selector";
import { 
  SCOPE3_CATEGORIES, 
  SDG_COLORS, 
  EMISSION_FACTORS,
  DASHBOARD_CATEGORY_ORDER,
  EmissionFactorKey,
  Scope3CategoryKey,
  DashboardType,
  WASTE_TYPE_OPTIONS, 
  TRANSPORT_MODE_OPTIONS 
} from "./constants";
import { 
  Scope3EntryFormProps, 
  Scope3FormData, 
  PurchasedGoodsStep, 
  CapitalGoodsStep, 
  FuelEnergyStep,
  UpstreamTransportStep,
  BusinessTravelStep,
  WasteGeneratedStep,
  EmployeeCommutingStep,
  UpstreamLeasedAssetsStep,
  DownstreamTransportStep,
  ProcessingSoldProductsStep,
  UseSoldProductsStep,
  EndOfLifeTreatmentStep,
  DownstreamLeasedAssetsStep,
  FranchisesStep,
  InvestmentsStep,
  Scope3EntryPayload,
  Scope3EntryResponse,
  Scope3EvidencePayload,
  Scope3EvidenceResponse,
  CalculationMethod
} from "./types";
import { 
  NumericInputField, 
  SelectField, 
  WasteTypeField, 
  TransportModeField,
  SpendCategoryField,
  SpendAmountWeightField,
  SpendAmountUsdField,
  SupplierEmissionQuantityField
} from "./form-fields";
import { EvidenceUploadToggle } from "./evidence-upload-toggle";

// Helper function to extract method and itemName for each category
const extractMethodAndItemName = (
  category: string,
  data: Scope3FormData,
  steps: {
    purchasedGoodsStep: PurchasedGoodsStep;
    capitalGoodsStep: CapitalGoodsStep;
    fuelEnergyStep: FuelEnergyStep;
    businessTravelStep: BusinessTravelStep;
    wasteGeneratedStep: WasteGeneratedStep;
    employeeCommutingStep: EmployeeCommutingStep;
    upstreamTransportStep: UpstreamTransportStep;
    upstreamLeasedAssetsStep: UpstreamLeasedAssetsStep;
    downstreamTransportStep: DownstreamTransportStep;
    processingSoldProductsStep: ProcessingSoldProductsStep;
    useSoldProductsStep: UseSoldProductsStep;
    endOfLifeTreatmentStep: EndOfLifeTreatmentStep;
    downstreamLeasedAssetsStep: DownstreamLeasedAssetsStep;
    franchisesStep: FranchisesStep;
    investmentsStep: InvestmentsStep;
  }
): { method: CalculationMethod | null; itemName: string | null } => {
  const getMethod = (step: any) => (step && step !== 'method-selection') ? step as CalculationMethod : null;

  switch (category) {
    case "PURCHASED_GOODS":
      return {
        method: getMethod(steps.purchasedGoodsStep),
        itemName: (steps.purchasedGoodsStep === "supplier-specific") ? null : (data.spend_category || data.item_name || null)
      };
    
    case "CAPITAL_GOODS":
      return {
        method: getMethod(steps.capitalGoodsStep),
        itemName: (steps.capitalGoodsStep === "supplier-specific") ? null : (data.spend_category || data.item_name || null)
      };
    
    case "FUEL_ENERGY_ACTIVITIES":
      return {
        method: getMethod(steps.fuelEnergyStep),
        itemName: (steps.fuelEnergyStep === "supplier-specific") ? null : (data.energy_type || null)
      };
    
    case "BUSINESS_TRAVEL":
      return {
        method: getMethod(steps.businessTravelStep),
        itemName: null // Business travel doesn't use itemName
      };
    
    case "WASTE_OPERATIONS":
      return {
        method: getMethod(steps.wasteGeneratedStep),
        itemName: (steps.wasteGeneratedStep === "waste-type-specific") ? (data.waste_type || null) : (data.primary_disposal_method || null)
      };
    
    case "EMPLOYEE_COMMUTING":
      return {
        method: getMethod(steps.employeeCommutingStep),
        itemName: (steps.employeeCommutingStep === "distance-based") ? (data.transport_mode || null) : null
      };
    
    case "UPSTREAM_TRANSPORT":
      return {
        method: getMethod(steps.upstreamTransportStep),
        itemName: (steps.upstreamTransportStep === "distance-based") ? (data.transport_mode || null) : null
      };
    
    case "UPSTREAM_LEASED_ASSETS":
      return {
        method: getMethod(steps.upstreamLeasedAssetsStep),
        itemName: (steps.upstreamLeasedAssetsStep === "supplier-specific") ? null : 
                 (steps.upstreamLeasedAssetsStep === "asset-specific") ? (data.energy_type || null) :
                 (steps.upstreamLeasedAssetsStep === "average-data") ? (data.building_type || null) : null
      };
    
    case "DOWNSTREAM_TRANSPORT":
      return {
        method: getMethod(steps.downstreamTransportStep),
        itemName: (steps.downstreamTransportStep === "distance-based") ? (data.transport_mode || null) : null
      };
    
    case "PROCESSING_SOLD_PRODUCTS":
      return {
        method: getMethod(steps.processingSoldProductsStep),
        itemName: (steps.processingSoldProductsStep === "site-specific") ? (data.product_consumed || null) :
                 (steps.processingSoldProductsStep === "average-data") ? (data.process || null) : null
      };
    
    case "USE_SOLD_PRODUCTS":
      return {
        method: getMethod(steps.useSoldProductsStep),
        itemName: (steps.useSoldProductsStep === "direct-product-use") ? (data.product || null) :
                 (steps.useSoldProductsStep === "indirect-product-use") ? (data.usage_temperature_setting || null) :
                 (steps.useSoldProductsStep === "sold-intermediate-product") ? (data.intermediate_product || null) : null
      };
    
    case "END_OF_LIFE_TREATMENT":
      return {
        method: getMethod(steps.endOfLifeTreatmentStep),
        itemName: (steps.endOfLifeTreatmentStep === "waste-type-specific") ? (data.waste_treatment || null) : null
      };
    
    case "DOWNSTREAM_LEASED_ASSETS":
      return {
        method: getMethod(steps.downstreamLeasedAssetsStep),
        itemName: null // Supplier-specific method doesn't need itemName
      };
    
    case "FRANCHISES":
      return {
        method: getMethod(steps.franchisesStep),
        itemName: null // Supplier-specific method doesn't need itemName
      };
    
    case "INVESTMENTS":
      return {
        method: getMethod(steps.investmentsStep),
        itemName: (steps.investmentsStep === "investment-specific") ? null : 
                 (steps.investmentsStep === "average-data") ? (data.investee_company_sector || null) : null
      };
    
    default:
      return { method: null, itemName: null };
  }
};

const baseFormSchema = z.object({
  category: z.string().min(1, "Please select a category"),
  department: z.string().min(1, "Department is required"),
}).catchall(z.union([z.string(), z.number()]).optional()); // Make additional fields optional

interface EvidenceFile {
  id: string;
  file: File;
  type: 'image' | 'document';
  preview?: string;
  name: string;
  size: number;
  uploadDate: Date;
}

interface UploaderInfo {
  name: string;
  department: string;
  email: string;
  phone: string;
}

export function Scope3EntryForm({ onClose, userId }: Scope3EntryFormProps) {
  const { user } = useContext(AuthContext);
  const [selectedCategory, setSelectedCategory] = useState<Scope3CategoryKey | null>(null);
  
  // Get dashboard type from user's institution type
  const getDashboardType = (): DashboardType => {
    if (!user?.institutionType) return 'INDIVIDUAL';
    
    switch (user.institutionType) {
      case 'EDUCATION':
      case 'UNIVERSITY':
        return 'EDUCATION';
      case 'GOVERNMENT':
        return 'GOVERNMENT';
      case 'BUSINESS':
      case 'COMPANY':
        return 'BUSINESS';
      default:
        return 'INDIVIDUAL';
    }
  };
  
  // Get ordered categories based on dashboard type
  const getOrderedCategories = () => {
    const dashboardType = getDashboardType();
    const orderedKeys = DASHBOARD_CATEGORY_ORDER[dashboardType];
    
    return orderedKeys.map(key => ({
      key,
      config: SCOPE3_CATEGORIES[key]
    }));
  };
  const [purchasedGoodsStep, setPurchasedGoodsStep] = useState<PurchasedGoodsStep>(null);
  const [capitalGoodsStep, setCapitalGoodsStep] = useState<CapitalGoodsStep>(null);
  const [fuelEnergyStep, setFuelEnergyStep] = useState<FuelEnergyStep>(null);
  const [upstreamTransportStep, setUpstreamTransportStep] = useState<UpstreamTransportStep>(null);
  const [businessTravelStep, setBusinessTravelStep] = useState<BusinessTravelStep>(null);
  const [wasteGeneratedStep, setWasteGeneratedStep] = useState<WasteGeneratedStep>(null);
  const [employeeCommutingStep, setEmployeeCommutingStep] = useState<EmployeeCommutingStep>(null);
  const [upstreamLeasedAssetsStep, setUpstreamLeasedAssetsStep] = useState<UpstreamLeasedAssetsStep>(null);
  const [downstreamTransportStep, setDownstreamTransportStep] = useState<DownstreamTransportStep>(null);
  const [processingSoldProductsStep, setProcessingSoldProductsStep] = useState<ProcessingSoldProductsStep>(null);
  const [useSoldProductsStep, setUseSoldProductsStep] = useState<UseSoldProductsStep>(null);
  const [endOfLifeTreatmentStep, setEndOfLifeTreatmentStep] = useState<EndOfLifeTreatmentStep>(null);
  const [downstreamLeasedAssetsStep, setDownstreamLeasedAssetsStep] = useState<DownstreamLeasedAssetsStep>(null);
  const [franchisesStep, setFranchisesStep] = useState<FranchisesStep>(null);
  const [investmentsStep, setInvestmentsStep] = useState<InvestmentsStep>(null);
  const [selectedEmissionFactor, setSelectedEmissionFactor] = useState<EmissionFactorKey>('EPA_2024');
  const [evidenceFiles, setEvidenceFiles] = useState<EvidenceFile[]>([]);
  const [uploaderInfo, setUploaderInfo] = useState<UploaderInfo>({
    name: '',
    department: '',
    email: '',
    phone: ''
  });
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const form = useForm({
    resolver: zodResolver(baseFormSchema),
    defaultValues: {
      category: "",
      department: "",
    } as any,
  });

  const createEntryMutation = useMutation<Scope3EntryResponse, Error, Scope3FormData>({
    mutationFn: async (data: Scope3FormData) => {
      const hasEvidence = evidenceFiles.length > 0 && uploaderInfo.name.trim() !== '' && uploaderInfo.email.trim() !== '';
      let evidenceId: number | null = null;
      
      // Extract method and itemName using a more maintainable approach
      const { method, itemName } = extractMethodAndItemName(data.category, data, {
        purchasedGoodsStep,
        capitalGoodsStep,
        fuelEnergyStep,
        businessTravelStep,
        wasteGeneratedStep,
        employeeCommutingStep,
        upstreamTransportStep,
        upstreamLeasedAssetsStep,
        downstreamTransportStep,
        processingSoldProductsStep,
        useSoldProductsStep,
        endOfLifeTreatmentStep,
        downstreamLeasedAssetsStep,
        franchisesStep,
        investmentsStep
      });

      if (hasEvidence) {
        // Create FormData for file upload
        const formData = new FormData();
        formData.append('submitterName', uploaderInfo.name);
        formData.append('submitterDepartment', uploaderInfo.department || '');
        formData.append('submitterEmail', uploaderInfo.email);
        formData.append('submitterPhone', uploaderInfo.phone || '');
        
        // Append image files
        evidenceFiles.forEach((file, index) => {
          formData.append(`imageFiles`, file.file);
        });

        const evidenceResponse = await fetch(`/api/scope3/scope3-evidence`, {
          method: "POST",
          body: formData, // Don't set Content-Type header, let browser set it with boundary
        });
        
        if (!evidenceResponse.ok) {
          throw new Error("Failed to upload evidence");
        }
        
        const evidenceData: Scope3EvidenceResponse = await evidenceResponse.json();
        evidenceId = evidenceData.id;
      }
      
      const payload: Scope3EntryPayload = {
        categoryKey: data.category,
        inputData: Object.fromEntries(
          Object.entries(data).filter(([key]) => 
            !["category", "department"].includes(key)
          )
        ),
        department: data.department,
        emissionFactor: selectedEmissionFactor,
        method: method,
        itemName: itemName,
        userId: userId,
        evidenceId: evidenceId?evidenceId:null,
      };
      
      console.log("Submitting payload:", payload);

      const response = await fetch(`/api/scope3/entries`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error("Failed to submit Scope 3 entry");
      }

      return response.json();
    },
    onSuccess: async (data) => {
      toast({
        title: "Entry Submitted Successfully",
        description: `CO₂e calculated: ${data.calculatedCo2e} kg.`,
      });
      
      try {
        await Promise.all([
          queryClient.refetchQueries({ 
            queryKey: ["/api/scope3/dashboard/co2-reduction"],
          }),
          queryClient.refetchQueries({ 
            queryKey: ["/api/scope3/dashboard/active-users"],
          }),
          queryClient.refetchQueries({ 
            queryKey: ["/api/scope3/dashboard/action-distribution"],
          }),
          queryClient.refetchQueries({ 
            queryKey: ["/api/scope3/dashboard/department-engagement"],
          }),
          queryClient.refetchQueries({ 
            queryKey: ["/api/scope3/entries"],
            exact: false 
          }),
        ]);
      } catch (error) {
        console.error("Error refreshing dashboard data:", error);
      }
      
      onClose();
      form.reset();
    },
    onError: (error) => {
      toast({
        title: "Submission Failed", 
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: any) => {
    createEntryMutation.mutate(data);
  };

  const categoryConfig = selectedCategory ? SCOPE3_CATEGORIES[selectedCategory] : null;


  const renderInputField = (field: string) => {
    const fieldName = field.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
    
    if (field === "waste_type") {
      return (
        <FormField
          key={field}
          control={form.control}
          name={field}
          render={({ field: formField }) => (
            <FormItem>
              <FormLabel>{fieldName}</FormLabel>
              <Select onValueChange={formField.onChange} defaultValue={formField.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Select waste type" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="organic">Organic Waste</SelectItem>
                  <SelectItem value="paper">Paper/Cardboard</SelectItem>
                  <SelectItem value="plastic">Plastic</SelectItem>
                  <SelectItem value="mixed">Mixed Waste</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
      );
    }

    if (field === "transport_mode") {
      return (
        <FormField
          key={field}
          control={form.control}
          name={field}
          render={({ field: formField }) => (
            <FormItem>
              <FormLabel>{fieldName}</FormLabel>
              <Select onValueChange={formField.onChange} defaultValue={formField.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Select transport mode" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="car">Car</SelectItem>
                  <SelectItem value="bus">Bus</SelectItem>
                  <SelectItem value="train">Train</SelectItem>
                  <SelectItem value="bike">Bike</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
      );
    }

    // Special handling for purchased goods fields
    if (field === "spend_category") {
      const category = selectedCategory === "CAPITAL_GOODS" ? "capital_goods" : "purchased_goods_services";
      return <SpendCategoryField control={form.control} field={field} category={category} />;
    }

    if (field === "spend_amount_weight") {
      return <SpendAmountWeightField control={form.control} field={field} />;
    }

    if (field === "spend_amount_usd") {
      return <SpendAmountUsdField control={form.control} field={field} />;
    }

    if (field === "supplier_emission_quantity") {
      return <SupplierEmissionQuantityField control={form.control} field={field} />;
    }

    // Numeric input fields
    return (
      <FormField
        key={field}
        control={form.control}
        name={field}
        render={({ field: formField }) => (
          <FormItem>
            <FormLabel>{fieldName}</FormLabel>
            <FormControl>
              <Input
                type="number"
                step="0.01"
                min="0"
                placeholder={`Enter ${fieldName.toLowerCase()}`}
                {...formField}
                onChange={(e) => formField.onChange(parseFloat(e.target.value) || 0)}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
    );
  };

  return (
    <div className="space-y-6 relative">
      <div className="text-center">
        <h2 className="text-2xl font-bold">Scope 3 Emissions Entry</h2>
        <p className="text-muted-foreground">
          Submit your Scope 3 emissions data based on GHG Protocol standards
        </p>
      </div>

      {/* Emission Factor Selection */}
      <EmissionFactorSelector
        selectedEmissionFactor={selectedEmissionFactor}
        onEmissionFactorChange={setSelectedEmissionFactor}
      />

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="category"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Scope 3 Category</FormLabel>
                  <Select 
                    onValueChange={(value) => {
                      field.onChange(value);
                      setSelectedCategory(value as Scope3CategoryKey);
                      // Reset stepwise steps when category changes
                      setPurchasedGoodsStep(null);
                      setCapitalGoodsStep(null);
                      setFuelEnergyStep(null);
                      setUpstreamTransportStep(null);
                      setBusinessTravelStep(null);
                      setWasteGeneratedStep(null);
                      setEmployeeCommutingStep(null);
                      setUpstreamLeasedAssetsStep(null);
                      setDownstreamTransportStep(null);
                      setProcessingSoldProductsStep(null);
                      setUseSoldProductsStep(null);
                      setEndOfLifeTreatmentStep(null);
                      setDownstreamLeasedAssetsStep(null);
                      setFranchisesStep(null);
                      setInvestmentsStep(null);
                      
                      // Start with method selection for categories that need it
                      if (value === 'PURCHASED_GOODS') {
                        setPurchasedGoodsStep('method-selection');
                      } else if (value === 'CAPITAL_GOODS') {
                        setCapitalGoodsStep('method-selection');
                      } else if (value === 'FUEL_ENERGY_ACTIVITIES') {
                        setFuelEnergyStep('method-selection');
                      } else if (value === 'UPSTREAM_TRANSPORT') {
                        setUpstreamTransportStep('method-selection');
                      } else if (value === 'BUSINESS_TRAVEL') {
                        setBusinessTravelStep('method-selection');
                      } else if (value === 'WASTE_OPERATIONS') {
                        setWasteGeneratedStep('method-selection');
                      } else if (value === 'EMPLOYEE_COMMUTING') {
                        setEmployeeCommutingStep('method-selection');
                      } else if (value === 'UPSTREAM_LEASED_ASSETS') {
                        setUpstreamLeasedAssetsStep('method-selection');
                      } else if (value === 'DOWNSTREAM_TRANSPORT') {
                        setDownstreamTransportStep('method-selection');
                      } else if (value === 'PROCESSING_SOLD_PRODUCTS') {
                        setProcessingSoldProductsStep('method-selection');
                      } else if (value === 'USE_SOLD_PRODUCTS') {
                        setUseSoldProductsStep('method-selection');
                      } else if (value === 'END_OF_LIFE_TREATMENT') {
                        setEndOfLifeTreatmentStep('method-selection');
                      } else if (value === 'DOWNSTREAM_LEASED_ASSETS') {
                        setDownstreamLeasedAssetsStep('method-selection');
                      } else if (value === 'FRANCHISES') {
                        setFranchisesStep('method-selection');
                      } else if (value === 'INVESTMENTS') {
                        setInvestmentsStep('method-selection');
                      }
                    }}
                    defaultValue={field.value}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a Scope 3 category" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent 
                      className="max-h-[500px] overflow-y-auto"
                      style={{
                        scrollbarWidth: 'thin',
                        scrollbarColor: '#d1d5db #f3f4f6'
                      }}
                    >
                      {getOrderedCategories().map(({ key, config }) => (
                        <SelectItem key={key} value={key}>
                          <div className="flex items-center space-x-2">
                            <span>{config.icon}</span>
                            <span>{config.name}</span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />


            <FormField
              control={form.control}
              name="department"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Department</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select your department" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="engineering">Engineering</SelectItem>
                      <SelectItem value="business">Business</SelectItem>
                      <SelectItem value="arts">Arts & Sciences</SelectItem>
                      <SelectItem value="medicine">Medicine</SelectItem>
                      <SelectItem value="law">Law</SelectItem>
                      <SelectItem value="education">Education</SelectItem>
                      <SelectItem value="administration">Administration</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          {categoryConfig && (
            <>
              {selectedCategory === 'PURCHASED_GOODS' ? (
                <PurchasedGoodsStepwise 
                  purchasedGoodsStep={purchasedGoodsStep}
                  setPurchasedGoodsStep={setPurchasedGoodsStep}
                  control={form.control}
                />
              ) : selectedCategory === 'CAPITAL_GOODS' ? (
                <CapitalGoodsStepwise 
                  capitalGoodsStep={capitalGoodsStep}
                  setCapitalGoodsStep={setCapitalGoodsStep}
                  control={form.control}
                />
              ) : selectedCategory === 'FUEL_ENERGY_ACTIVITIES' ? (
                <FuelAndEnergyStepwise 
                  fuelEnergyStep={fuelEnergyStep}
                  setFuelEnergyStep={setFuelEnergyStep}
                  control={form.control}
                />
              ) : selectedCategory === 'BUSINESS_TRAVEL' ? (
                <BusinessTravelStepwise 
                  businessTravelStep={businessTravelStep}
                  setBusinessTravelStep={setBusinessTravelStep}
                  control={form.control}
                />
              ) : selectedCategory === 'WASTE_OPERATIONS' ? (
                <WasteGeneratedStepwise 
                  wasteGeneratedStep={wasteGeneratedStep}
                  setWasteGeneratedStep={setWasteGeneratedStep}
                  control={form.control}
                />
              ) : selectedCategory === 'EMPLOYEE_COMMUTING' ? (
                <EmployeeCommutingStepwise 
                  employeeCommutingStep={employeeCommutingStep}
                  setEmployeeCommutingStep={setEmployeeCommutingStep}
                  control={form.control}
                />
              ) : selectedCategory === 'UPSTREAM_TRANSPORT' ? (
                <UpstreamTransportationStepwise 
                  upstreamTransportStep={upstreamTransportStep}
                  setUpstreamTransportStep={setUpstreamTransportStep}
                  control={form.control}
                />
              ) : selectedCategory === 'UPSTREAM_LEASED_ASSETS' ? (
                <UpstreamLeasedAssetsStepwise 
                  upstreamLeasedAssetsStep={upstreamLeasedAssetsStep}
                  setUpstreamLeasedAssetsStep={setUpstreamLeasedAssetsStep}
                  control={form.control}
                />
              ) : selectedCategory === 'DOWNSTREAM_TRANSPORT' ? (
                <DownstreamTransportationStepwise 
                  downstreamTransportStep={downstreamTransportStep}
                  setDownstreamTransportStep={setDownstreamTransportStep}
                  control={form.control}
                />
              ) : selectedCategory === 'PROCESSING_SOLD_PRODUCTS' ? (
                <ProcessingSoldProductsStepwise 
                  processingSoldProductsStep={processingSoldProductsStep}
                  setProcessingSoldProductsStep={setProcessingSoldProductsStep}
                  control={form.control}
                />
              ) : selectedCategory === 'USE_SOLD_PRODUCTS' ? (
                <UseSoldProductsStepwise 
                  useSoldProductsStep={useSoldProductsStep}
                  setUseSoldProductsStep={setUseSoldProductsStep}
                  control={form.control}
                />
              ) : selectedCategory === 'END_OF_LIFE_TREATMENT' ? (
                <EndOfLifeTreatmentStepwise 
                  endOfLifeTreatmentStep={endOfLifeTreatmentStep}
                  setEndOfLifeTreatmentStep={setEndOfLifeTreatmentStep}
                  control={form.control}
                />
              ) : selectedCategory === 'DOWNSTREAM_LEASED_ASSETS' ? (
                <DownstreamLeasedAssetsStepwise 
                  downstreamLeasedAssetsStep={downstreamLeasedAssetsStep}
                  setDownstreamLeasedAssetsStep={setDownstreamLeasedAssetsStep}
                  control={form.control}
                />
              ) : selectedCategory === 'FRANCHISES' ? (
                <FranchisesStepwise 
                  franchisesStep={franchisesStep}
                  setFranchisesStep={setFranchisesStep}
                  control={form.control}
                />
              ) : selectedCategory === 'INVESTMENTS' ? (
                <InvestmentsStepwise 
                  investmentsStep={investmentsStep}
                  setInvestmentsStep={setInvestmentsStep}
                  control={form.control}
                />
              ) : (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <span className="text-2xl">{categoryConfig.icon}</span>
                      <span>{categoryConfig.name}</span>
                    </CardTitle>
                    <CardDescription>{categoryConfig.description}</CardDescription>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {categoryConfig.sdgGoals.map(sdg => (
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
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {Array.isArray(categoryConfig.inputFields) 
                        ? categoryConfig.inputFields.map(field => renderInputField(field))
                        : null
                      }
                    </div>
                  </CardContent>
                </Card>
              )}
            </>
          )}


          <div className="flex justify-between items-center space-x-4">
            <EvidenceUploadToggle
              files={evidenceFiles}
              uploaderInfo={uploaderInfo}
              onFilesChange={setEvidenceFiles}
              onUploaderInfoChange={setUploaderInfo}
            />
            <div className="flex space-x-2">
              <Button type="button" variant="outline" onClick={onClose}>
                Cancel
              </Button>
              <Button 
                type="submit" 
                disabled={createEntryMutation.isPending || !selectedCategory || 
                  (selectedCategory === "PURCHASED_GOODS" && !purchasedGoodsStep) ||
                  (selectedCategory === "CAPITAL_GOODS" && !capitalGoodsStep) ||
                  (selectedCategory === "FUEL_ENERGY_ACTIVITIES" && !fuelEnergyStep) ||
                  (selectedCategory === "UPSTREAM_TRANSPORT" && !upstreamTransportStep) ||
                  (selectedCategory === "BUSINESS_TRAVEL" && !businessTravelStep) ||
                  (selectedCategory === "WASTE_OPERATIONS" && !wasteGeneratedStep) ||
                  (selectedCategory === "EMPLOYEE_COMMUTING" && !employeeCommutingStep) ||
                  (selectedCategory === "UPSTREAM_LEASED_ASSETS" && !upstreamLeasedAssetsStep) ||
                  (selectedCategory === "DOWNSTREAM_TRANSPORT" && !downstreamTransportStep) ||
                  (selectedCategory === "PROCESSING_SOLD_PRODUCTS" && !processingSoldProductsStep) ||
                  (selectedCategory === "USE_SOLD_PRODUCTS" && !useSoldProductsStep) ||
                  (selectedCategory === "END_OF_LIFE_TREATMENT" && !endOfLifeTreatmentStep) ||
                  (selectedCategory === "DOWNSTREAM_LEASED_ASSETS" && !downstreamLeasedAssetsStep) ||
                  (selectedCategory === "FRANCHISES" && !franchisesStep) ||
                  (selectedCategory === "INVESTMENTS" && !investmentsStep)
                }
              >
                {createEntryMutation.isPending ? (
                  "Calculating..."
                ) : (
                  <>
                    <TrendingUp className="w-4 h-4 mr-2" />
                    Calculate & Submit CO₂e
                  </>
                )}
              </Button>
            </div>
          </div>
        </form>
      </Form>
    </div>
  );
}