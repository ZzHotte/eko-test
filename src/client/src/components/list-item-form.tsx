import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";

const listItemSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  category: z.enum(["Clothing", "Accessories", "Home Goods", "Electronics", "Sports Equipment"]),
  condition: z.enum(["New", "Like New", "Good", "Fair"]),
  priceUSD: z.number().min(0.01, "Price must be greater than 0"),
  priceCoins: z.number().min(1, "Eco-coins price must be at least 1"),
  impact: z.string().min(1, "Environmental impact description is required"),
  imageUrl: z.string().optional(),
});

type ListItemValues = z.infer<typeof listItemSchema>;

const CONDITIONS = [
  { value: "New", label: "New" },
  { value: "Like New", label: "Like New (Used only once or twice)" },
  { value: "Good", label: "Good (Minimal wear and tear)" },
  { value: "Fair", label: "Fair (Visible wear but functional)" },
];

const CATEGORIES = [
  "Clothing",
  "Accessories",
  "Home Goods",
  "Electronics",
  "Sports Equipment",
];

export function ListItemForm({ onSubmit, onClose }: { 
  onSubmit: (values: any) => void;
  onClose: () => void;
}) {
  const form = useForm({
    defaultValues: {
      title: "",
      description: "",
      category: "Clothing",
      condition: "New",
      priceUSD: 0,
      priceCoins: 0,
      impact: "",
      imageUrl: ""
    },
  });

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardContent className="p-6">
        <div className="mb-6">
          <h2 className="text-lg font-semibold">List an Item</h2>
          <p className="text-sm text-muted-foreground">Create a new listing for your sustainable item</p>
        </div>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="imageUrl"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Product Image</FormLabel>
                  <FormControl>
                    <div className="flex items-center gap-2">
                      <Input
                        type="file"
                        accept="image/*"
                        onChange={(e) => {
                          if (e.target.files && e.target.files.length > 0) {
                            console.log("Image selected");
                            // Use the uploaded image via createObjectURL
                            // In a real app, this should upload to a server and get a permanent URL
                            const file = e.target.files[0];
                            const url = URL.createObjectURL(file);
                            console.log("Image URL created:", url);
                            
                            // Create a FileReader to get the base64 encoded data
                            const reader = new FileReader();
                            reader.onloadend = () => {
                              // reader.result contains the base64 data, store this for persistence
                              const base64Data = reader.result as string;
                              console.log("Base64 data created");
                              // Store both the URL for preview and base64 for persistence
                              field.onChange(base64Data);
                            };
                            reader.readAsDataURL(file);
                          } else {
                            console.log("No image selected");
                          }
                        }}
                      />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Title</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter product title" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Describe your item's condition, history, and features"
                      className="min-h-[100px]"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="category"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Category</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a category" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {CATEGORIES.map((category) => (
                          <SelectItem key={category} value={category}>
                            {category}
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
                name="condition"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Condition</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select condition" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {CONDITIONS.map((condition) => (
                          <SelectItem key={condition.value} value={condition.value}>
                            {condition.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="priceUSD"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Price (USD)</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        placeholder="0.00"
                        step="0.01"
                        {...field}
                        onChange={(e) => field.onChange(parseFloat(e.target.value))}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="priceCoins"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Price (Eko-coins)</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        placeholder="0"
                        {...field}
                        onChange={(e) => field.onChange(parseInt(e.target.value))}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="impact"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Environmental Impact</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="e.g., Saves 2kg CO2, Reduces plastic waste"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="flex justify-end gap-2 pt-4">
              <Button variant="outline" onClick={onClose}>
                Cancel
              </Button>
              <Button type="submit">
                List Item
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}