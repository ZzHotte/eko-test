import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Control } from "react-hook-form";
import { useContext } from "react";
import { AuthContext } from "@/context/AuthContext";
import { SCOPE3_CATEGORIES, DASHBOARD_CATEGORY_ORDER, DEPARTMENT_OPTIONS, Scope3CategoryKey, DashboardType } from "./constants";
import { Scope3FormData } from "./types";

interface CategorySelectorProps {
  control: Control<Scope3FormData>;
  selectedCategory: Scope3CategoryKey | null;
  onCategoryChange: (category: Scope3CategoryKey | null) => void;
}

export function CategorySelector({ 
  control, 
  selectedCategory, 
  onCategoryChange 
}: CategorySelectorProps) {
  const { user } = useContext(AuthContext);
  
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

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <FormField
        control={control}
        name="category"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Scope 3 Category</FormLabel>
            <Select 
              onValueChange={(value) => {
                field.onChange(value);
                onCategoryChange(value as Scope3CategoryKey);
              }}
              defaultValue={field.value}
            >
              <FormControl>
                <SelectTrigger>
                  <SelectValue placeholder="Select a Scope 3 category" />
                </SelectTrigger>
              </FormControl>
              <SelectContent>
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
        control={control}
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
                {DEPARTMENT_OPTIONS.map((dept) => (
                  <SelectItem key={dept.value} value={dept.value}>
                    {dept.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <FormMessage />
          </FormItem>
        )}
      />
    </div>
  );
}
