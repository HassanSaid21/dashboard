"use client";
import {
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "./textarea";
import { Checkbox } from "./checkbox";
import { Label } from "./label";

const categories = [
  "T-Shirts",
  "Shirts",
  "Jeans",
  "Trousers",
  "Shoes",
  "Accessories",
  "Hats",
  "Caps",
  "Gloves",
  "Socks",
  "Shoes",
  "Bags",
  "Wallets",
  "Belts",
  "Scarf",
  "Hat",
  "Cap",
  "Glove",
  "Sock",
  "Bag",
  "Wallet",
  "Belt",
  "Scarf",
] as const;
const colors = [
  "red",
  "blue",
  "green",
  "yellow",
  "purple",
  "orange",
  "pink",
  "brown",
  "gray",
  "black",
  "white",
] as const;
const sizes = [
  "s",
  "m",
  "l",
  "xl",
  "xxl",
  "xxxl",
  "34",
  "35",
  "36",
  "37",
  "38",
  "39",
  "40",
  "41",
  "42",
  "43",
  "44",
  "45",
  "46",
  "47",
  "48",
  "49",
  "50",
] as const;

const formSchema = z.object({
  name: z
    .string()
    .min(5, { error: "name must be at least 5 characters" })
    .trim(),
  shortDescription: z
    .string()
    .min(5, { error: "short description must be at least 5 characters" })
    .trim(),
  description: z
    .string()
    .min(5, { error: "description must be at least 5 characters" })
    .trim(),
  price: z.number().min(1, { error: "price must be at least 1" }),
  sizes: z.array(z.enum(sizes)).min(1, { error: "sizes must be at least 1" }),
  colors: z
    .array(z.enum(colors))
    .min(1, { error: "colors must be at least 1" }),
  images: z.record(z.enum(colors), z.string()),
  category: z.enum(categories),
});

const AddProduct = () => {
  // 1. Define your form.
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    // Do something with the form values.
    // ✅ This will be type-safe and validated.
    console.log(values);
  }
  return (
    <SheetContent className="overflow-y-auto">
      <SheetHeader>
        <SheetTitle className="mb-8">Add Product</SheetTitle>
        <SheetDescription asChild>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Product Name</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormDescription>Enter Product Name</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="shortDescription"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Short Description</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormDescription>
                      Enter Product Short Description
                    </FormDescription>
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
                      <Textarea {...field} />
                    </FormControl>
                    <FormDescription>Enter Product Description</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="price"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Price</FormLabel>
                    <FormControl>
                      <Input type="number" {...field} />
                    </FormControl>
                    <FormDescription>Enter Product Price</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="category"
                render={() => (
                  <FormItem>
                    <FormLabel>Category</FormLabel>
                    <FormControl>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="select a category" />
                        </SelectTrigger>
                        <SelectContent>
                          {categories.map((category) => (
                            <SelectItem key={category} value={category}>
                              {category}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </FormControl>
                    <FormDescription>Select Product Category</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="sizes"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Sizes</FormLabel>
                    <FormControl>
                      <div className="grid grid-cols-3 gap-4 my-2">
                        {sizes.map((size) => (
                          <div className="flex items-center gap-2" key={size}>
                            <Checkbox
                              id={size}
                              checked={field.value?.includes(size)}
                              onCheckedChange={(checked) => {
                                const currentValues = field.value || [];
                                if (checked) {
                                  field.onChange([...currentValues, size]);
                                
                                } else {
                                  field.onChange(
                                    currentValues.filter((v) => v !== size)
                                  );
                                }
                              }}
                            />
                            <Label htmlFor={size}>{size}</Label>
                          </div>
                        ))}
                      </div>
                    </FormControl>
                    <FormDescription>Select Product Sizes</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="colors"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Colors</FormLabel>
                    <FormControl>
                      <div className="space-y-12">
                      <div className="grid grid-cols-3 gap-4 my-2">
                        {colors.map((color) => (
                          <div className="flex items-center gap-2" key={color}>
                            <Checkbox
                              id={color}
                              checked={field.value?.includes(color)}
                              onCheckedChange={(checked) => {
                                const currentValues = field.value || [];
                                if (checked) {
                                  field.onChange([...currentValues, color]);
                                  
                                
                              } else {
                                field.onChange(currentValues.filter((v) => v !== color)
                              );
                              }}}
                            />
                            <Label htmlFor={color}>
                              <div className="w-3 h-3 rounded-full" style={{backgroundColor:color}}/>
                            </Label>
                          </div>
                        ))}
                      </div> 

                      {field.value && field.value.length >0 &&(
                        <div className="space-y-4 mt-4">
                          <p className="text-sm font-medium">Upload Images for selected colors</p>
                          {field.value.map(color=>(
                            <div className=" flex items-center gap-2 " key={color}>
                              
                              <div className="rounded-full w-2 h-2  " style={{backgroundColor:color}}/>
                              <span className="text-xs font-medium min-w-[50px]">{color}</span>
                              <Input accept="image/*" type="file" />
                            </div>
                          ))}
                        </div>
                      )}
                       </div>
                    </FormControl>
                    <FormDescription>Select Product Colors</FormDescription>
                    <FormMessage />


                  
                  </FormItem>
                )}
              />

            

              <Button type="submit">Submit</Button>
            </form>
          </Form>
        </SheetDescription>
      </SheetHeader>
    </SheetContent>
  );
};

export default AddProduct;
