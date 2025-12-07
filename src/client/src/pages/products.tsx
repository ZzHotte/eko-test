import { useState, useEffect } from 'react';
import { useRoute, useLocation } from 'wouter';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { SDGIcon } from '@/components/sdg-icon';
import { Button } from '@/components/ui/button';
import { Tag, ShoppingBag, Leaf, ArrowLeft } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { apiRequest } from '@/lib/queryClient';
import { useQuery } from '@tanstack/react-query';
import { useToast } from '@/hooks/use-toast';
import { PaymentTypeModal } from '@/components/payment-type-modal';

interface Partner {
  id: number;
  name: string;
  logo: string;
  description: string;
}

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  discountedPrice?: number;
  coinCost: number;
  imageUrl: string;
  sdgGoal: number;
  impact: string;
  partner: Partner;
  inStock: boolean;
}

// Mock data - in a real app this would come from an API
const SDG_INFO = {
  11: {
    title: "Sustainable Cities & Communities",
    description: "Build inclusive, safe, resilient and sustainable cities and communities"
  },
  12: {
    title: "Responsible Consumption & Production",
    description: "Ensure sustainable consumption and production patterns"
  },
  13: {
    title: "Climate Action",
    description: "Take urgent action to combat climate change and its impacts"
  }
};

// Mock products data with partner information
const MOCK_PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Solar Power Bank",
    description: "Portable solar-powered charging station for all your devices.",
    price: 49.99,
    discountedPrice: 39.99,
    coinCost: 1000,
    imageUrl: "/solar-power-bank.jpg",
    sdgGoal: 13,
    impact: "Reduces reliance on grid electricity and promotes renewable energy use.",
    partner: {
      id: 1,
      name: "EcoTech Solutions",
      logo: "/partner-logos/ecotech.svg",
      description: "Leading provider of sustainable energy solutions"
    },
    inStock: true
  },
  {
    id: 2,
    name: "Smart Home Energy Monitor",
    description: "Real-time energy consumption tracking and optimization suggestions.",
    price: 79.99,
    coinCost: 1500,
    imageUrl: "/energy-monitor.jpg",
    sdgGoal: 13,
    impact: "Helps reduce household energy consumption and carbon footprint.",
    partner: {
      id: 2,
      name: "GreenHome",
      logo: "/partner-logos/greenhome.svg",
      description: "Smart solutions for sustainable living"
    },
    inStock: true
  },
  {
    id: 3,
    name: "Reusable Water Filter",
    description: "Long-lasting water filter that eliminates the need for plastic bottles.",
    price: 34.99,
    discountedPrice: 29.99,
    coinCost: 800,
    imageUrl: "/water-filter.jpg",
    sdgGoal: 12,
    impact: "Reduces plastic waste and saves money on bottled water.",
    partner: {
      id: 3,
      name: "PureFlow",
      logo: "/partner-logos/pureflow.svg",
      description: "Innovative water solutions for a sustainable future"
    },
    inStock: false
  }
];

export default function ProductsPage() {
  const [, params] = useRoute('/products/:sdgGoal');
  const [, navigate] = useLocation();
  const { toast } = useToast();
  const sdgGoal = params ? parseInt(params.sdgGoal) : null;
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);

  // Get user's eco-coin balance
  const { data: balanceData } = useQuery({
    queryKey: ['/api/eco-coins/balance/1'], // TODO: Replace with actual user ID
  });

  const handleAddToCart = (product: Product) => {
    console.log('Opening payment modal for product:', product);
    setSelectedProduct(product);
    setIsPaymentModalOpen(true);
  };

  const handlePaymentTypeSelect = (paymentType: 'usd' | 'eco-coins') => {
    console.log('Selected payment type:', paymentType);
    setIsPaymentModalOpen(false);
    // Handle payment logic here based on type
    if (selectedProduct) {
      if (paymentType === 'usd') {
        navigate(`/checkout?product=${selectedProduct.id}&type=usd`);
      } else {
        navigate(`/checkout?product=${selectedProduct.id}&type=eco-coins`);
      }
    }
    setSelectedProduct(null);
  };

  const handleGoBack = () => {
    const searchParams = new URLSearchParams(window.location.search);
    const fromPartner = searchParams.get('from');
    navigate(fromPartner || '/partners');
  };

  useEffect(() => {
    // Filter products by SDG goal and partner name if provided
    let filteredProducts = MOCK_PRODUCTS;

    if (sdgGoal) {
      filteredProducts = filteredProducts.filter(product => product.sdgGoal === sdgGoal);
    }

    const searchParams = new URLSearchParams(window.location.search);
    const partnerFilter = searchParams.get('partner');
    if (partnerFilter) {
      filteredProducts = filteredProducts.filter(product =>
        product.partner.name === partnerFilter
      );
    }

    setProducts(filteredProducts);
  }, [sdgGoal]);

  const sdgInfo = sdgGoal ? SDG_INFO[sdgGoal as keyof typeof SDG_INFO] : null;

  return (
    <div className="max-w-screen-xl mx-auto p-4 pb-20 md:pb-4">
      <div className="flex items-start gap-4 mb-8">
        <Button
          variant="outline"
          size="icon"
          onClick={handleGoBack}
          className="h-10 w-10 shrink-0 border-2 hover:bg-accent"
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div className="flex items-center gap-4">
          {sdgGoal && <SDGIcon goal={sdgGoal} className="h-12 w-12" clickable={false} />}
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold mb-2">
              {sdgInfo ? sdgInfo.title : "Sustainable Products"}
            </h1>
            {sdgInfo && (
              <p className="text-muted-foreground">{sdgInfo.description}</p>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-max">
        {products.map(product => (
          <Card key={product.id} className="overflow-hidden flex flex-col h-[500px]">
            <div className="aspect-video bg-primary/10 relative">
              <img
                src={product.imageUrl}
                alt={product.name}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>{product.name}</CardTitle>
                <SDGIcon goal={product.sdgGoal} className="h-6 w-6" clickable={false} />
              </div>
              <div className="flex items-center gap-2">
                {product.discountedPrice ? (
                  <>
                    <span className="text-lg font-bold text-primary">
                      ${product.discountedPrice.toFixed(2)}
                    </span>
                    <span className="text-sm line-through text-muted-foreground">
                      ${product.price.toFixed(2)}
                    </span>
                  </>
                ) : (
                  <span className="text-lg font-bold text-primary">
                    ${product.price.toFixed(2)}
                  </span>
                )}
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <div className="flex items-center gap-1 bg-primary/10 text-primary text-sm px-2 py-1 rounded-full cursor-help">
                        <Tag className="h-3 w-3" />
                        <span>{product.coinCost} coins</span>
                      </div>
                    </TooltipTrigger>
                    <TooltipContent>
                      Redeem your eco-coins for a discount on this product
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </div>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col">
              <p className="text-muted-foreground">{product.description}</p>

              <div className="flex items-start gap-3 p-3 bg-primary/5 rounded-lg mt-4">
                <Leaf className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <p className="text-sm text-primary">{product.impact}</p>
              </div>

              <div className="flex items-center gap-3 p-3 border rounded-lg mt-4">
                <img
                  src={product.partner.logo}
                  alt={product.partner.name}
                  className="h-8 w-8 rounded-full bg-gray-100"
                  loading="lazy"
                />
                <div>
                  <p className="font-medium text-sm">{product.partner.name}</p>
                  <p className="text-xs text-muted-foreground">{product.partner.description}</p>
                </div>
              </div>

              <Button
                className="w-full mt-auto"
                disabled={!product.inStock}
                onClick={() => product.inStock && handleAddToCart(product)}
              >
                <ShoppingBag className="h-4 w-4 mr-2" />
                {product.inStock ? "Add to Cart" : "Out of Stock"}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
      <PaymentTypeModal
        isOpen={isPaymentModalOpen}
        onClose={() => {
          setIsPaymentModalOpen(false);
          setSelectedProduct(null);
        }}
        onSelectPaymentType={handlePaymentTypeSelect}
      />
    </div>
  );
}