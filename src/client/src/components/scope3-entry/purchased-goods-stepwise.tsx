import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MethodBasedAmountField } from "./input-fields";
import { Control } from "react-hook-form";
import { SCOPE3_CATEGORIES, SDG_COLORS } from "./constants";

interface PurchasedGoodsStepwiseProps {
  purchasedGoodsStep: 'method-selection' | 'supplier-specific' | 'average-data' | 'spend-based' | null;
  setPurchasedGoodsStep: (step: 'method-selection' | 'supplier-specific' | 'average-data' | 'spend-based' | null) => void;
  control: Control<any>;
}

export function PurchasedGoodsStepwise({ 
  purchasedGoodsStep, 
  setPurchasedGoodsStep, 
  control 
}: PurchasedGoodsStepwiseProps) {
  if (purchasedGoodsStep === 'method-selection') {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <span className="text-2xl">🛒</span>
            <span>Purchased Goods & Services</span>
          </CardTitle>
          <CardDescription>Select your data collection method</CardDescription>
          <div className="flex flex-wrap gap-2 mt-2">
            {SCOPE3_CATEGORIES.PURCHASED_GOODS.sdgGoals.map(sdg => (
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
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <Button
              type="button"
              variant="outline"
              className="w-full justify-start h-auto p-4"
              onClick={() => setPurchasedGoodsStep('supplier-specific')}
            >
              <div className="text-left">
                <div className="font-semibold">Supplier-Specific Method</div>
                <div className="text-sm text-muted-foreground">
                  Use actual emission data from suppliers
                </div>
              </div>
            </Button>
            
            <Button
              type="button"
              variant="outline"
              className="w-full justify-start h-auto p-4"
              onClick={() => setPurchasedGoodsStep('average-data')}
            >
              <div className="text-left">
                <div className="font-semibold">Average-Data Method</div>
                <div className="text-sm text-muted-foreground">
                  Use average emission factors by spend category and weight
                </div>
              </div>
            </Button>
            
            <Button
              type="button"
              variant="outline"
              className="w-full justify-start h-auto p-4"
              onClick={() => setPurchasedGoodsStep('spend-based')}
            >
              <div className="text-left">
                <div className="font-semibold">Spend-Based Method</div>
                <div className="text-sm text-muted-foreground">
                  Use spend-based emission factors by category and USD amount
                </div>
              </div>
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  // Render input fields based on selected method
  if (purchasedGoodsStep === 'supplier-specific') {
    return (
      <Card>
        <CardHeader>
          <div className="flex items-start justify-between">
            <div>
              <CardTitle className="flex items-center space-x-2">
                <span className="text-2xl">🛒</span>
                <span>Supplier-Specific Method</span>
              </CardTitle>
              <CardDescription>Enter supplier emission data</CardDescription>
              <div className="flex flex-wrap gap-2 mt-2">
                {SCOPE3_CATEGORIES.PURCHASED_GOODS.sdgGoals.map(sdg => (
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
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => setPurchasedGoodsStep('method-selection')}
              className="text-muted-foreground hover:text-foreground"
            >
              ← Back to method selection
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <MethodBasedAmountField control={control} method="supplier-specific" category="purchased_goods_services" />
          </div>
        </CardContent>
      </Card>
    );
  }

  if (purchasedGoodsStep === 'average-data') {
    return (
      <Card>
        <CardHeader>
          <div className="flex items-start justify-between">
            <div>
              <CardTitle className="flex items-center space-x-2">
                <span className="text-2xl">🛒</span>
                <span>Average-Data Method</span>
              </CardTitle>
              <CardDescription>Enter spend category and weight data</CardDescription>
              <div className="flex flex-wrap gap-2 mt-2">
                {SCOPE3_CATEGORIES.PURCHASED_GOODS.sdgGoals.map(sdg => (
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
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => setPurchasedGoodsStep('method-selection')}
              className="text-muted-foreground hover:text-foreground"
            >
              ← Back to method selection
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <MethodBasedAmountField control={control} method="average-data" category="purchased_goods_services" />
          </div>
        </CardContent>
      </Card>
    );
  }

  if (purchasedGoodsStep === 'spend-based') {
    return (
      <Card>
        <CardHeader>
          <div className="flex items-start justify-between">
            <div>
              <CardTitle className="flex items-center space-x-2">
                <span className="text-2xl">🛒</span>
                <span>Spend-Based Method</span>
              </CardTitle>
              <CardDescription>Enter spend category and USD amount</CardDescription>
              <div className="flex flex-wrap gap-2 mt-2">
                {SCOPE3_CATEGORIES.PURCHASED_GOODS.sdgGoals.map(sdg => (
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
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => setPurchasedGoodsStep('method-selection')}
              className="text-muted-foreground hover:text-foreground"
            >
              ← Back to method selection
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <MethodBasedAmountField control={control} method="spend-based" category="purchased_goods_services" />
          </div>
        </CardContent>
      </Card>
    );
  }

  return null;
}
