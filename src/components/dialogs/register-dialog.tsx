"use client";
import React, { FC, useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useForm } from "react-hook-form";
import { z } from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

type ComponentProps = {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
};

const ukPhoneNumbers = [
  "+44 20 7946 0958",
  "+44 161 850 5673",
  "+44 113 320 1234",
  "+44 121 285 6789",
  "+44 191 123 4567",
  "+44 151 654 3210",
  "+44 1865 123 456",
];

const packagePrices: Record<string, string> = {
  silver: "£5.99",
  gold: "£14.99",
  diamond: "£19.99",
};

const formSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  surname: z.string().min(1, "Surname is required"),
  businessName: z.string().min(1, "Business name is required"),
  contactNumber: z.string().min(1, "Contact number is required"),
  email: z.string().email("Invalid email address"),
  package: z.string().min(1, "Package selection is required"),
  phone: z.string().min(1, "Phone number is required"),
  extensions: z.string().min(1, "Extensions are required"),
  ipPhone: z.enum(["yes", "no"], { required_error: "Please select an option" }),
});

export const RegisterDialog: FC<ComponentProps> = ({ open, setOpen }) => {
  const [selectedPackage, setSelectedPackage] = useState<string>("");

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      firstName: "",
      surname: "",
      businessName: "",
      contactNumber: "",
      email: "",
      package: "",
      phone: "",
      extensions: "",
      ipPhone: undefined,
    },
  });

  const onSubmit = async (formData: z.infer<typeof formSchema>) => {
    console.log(formData);
    setOpen(false);
  };

  useEffect(() => {
    if (!open) {
      form.reset();
      setSelectedPackage("");
    }
  }, [open]);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent
        className="max-h-[90vh] overflow-y-auto rounded-2xl px-8 py-6 shadow-2xl border border-gray-200 bg-white transition-all duration-300"
      >
        <DialogHeader className="mb-4 text-center">
          <DialogTitle className="text-2xl font-semibold text-gray-800">
            Registration
          </DialogTitle>
          <DialogDescription className="text-gray-500">
            Join our premium VoIP service today
          </DialogDescription>
        </DialogHeader>

        <div className="w-full">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
              {[
                { name: "firstName", label: "First Name", inputType:"text", placeholder: "John" },
                { name: "surname", label: "Surname", inputType:"text", placeholder: "Doe" },
                { name: "businessName", label: "Business Name", inputType:"text", placeholder: "Acme Corp" },
                { name: "contactNumber", label: "Contact Number", inputType:"number", placeholder: "+44 7000 123456" },
                { name: "email", label: "Email Address", inputType:"email", placeholder: "john@example.com" },
                { name: "extensions", label: "Extensions", inputType:"number", placeholder: "e.g., 5" },
                ].map((field) => (
                  <FormField
                    key={field.name}
                    control={form.control}
                    name={field.name as keyof z.infer<typeof formSchema>}
                    render={({ field: formField }) => (
                      <FormItem>
                        <FormLabel className="text-sm text-gray-700 font-medium">
                          {field.label}
                        </FormLabel>
                        <FormControl>
                          <Input
                            type={["contactNumber", "extensions"].includes(field.name) ? "number" : field.inputType}
                            inputMode={["contactNumber", "extensions"].includes(field.name) ? "numeric" : undefined}
                            pattern={["contactNumber", "extensions"].includes(field.name) ? "\\d*" : undefined}
                            className="rounded-md bg-gray-50 border-gray-300 focus-visible:ring-1 focus-visible:ring-black"
                            placeholder={field.placeholder}
                            {...formField}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                ))}
              {/* Package Select */}
              <FormField
                control={form.control}
                name="package"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm text-gray-700 font-medium">
                      Select a Package
                    </FormLabel>
                    <FormControl>
                      <Select
                        onValueChange={(value) => {
                          field.onChange(value);
                          setSelectedPackage(value);
                        }}
                      >
                        <SelectTrigger className="bg-gray-50 border-gray-300 rounded-md">
                          <SelectValue placeholder="Choose a package" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="silver">Silver</SelectItem>
                          <SelectItem value="gold">Gold</SelectItem>
                          <SelectItem value="diamond">Diamond</SelectItem>
                        </SelectContent>
                      </Select>
                    </FormControl>
                    {selectedPackage && (
                      <p className="text-xs text-muted-foreground mt-1">
                        Price:{" "}
                        <span className="font-medium text-gray-800">
                          {packagePrices[selectedPackage]}
                        </span>
                      </p>
                    )}
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Phone Number Select */}
              <FormField
                control={form.control}
                name="phone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm text-gray-700 font-medium">
                      Phone Number
                    </FormLabel>
                    <FormControl>
                      <Select onValueChange={field.onChange}>
                        <SelectTrigger className="bg-gray-50 border-gray-300 rounded-md">
                          <SelectValue placeholder="Select a number" />
                        </SelectTrigger>
                        <SelectContent>
                          {ukPhoneNumbers.map((num) => (
                            <SelectItem key={num} value={num}>
                              {num}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* IP Phone Question */}
              <FormField
                control={form.control}
                name="ipPhone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm text-gray-700 font-medium">
                      Would you like to buy an IP Phone?
                    </FormLabel>
                    <FormControl>
                      <RadioGroup
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        className="flex gap-4 mt-2"
                      >
                        <FormItem className="flex items-center space-x-2">
                          <FormControl>
                            <RadioGroupItem value="yes" />
                          </FormControl>
                          <FormLabel className="text-sm font-normal text-gray-700">
                            Yes
                          </FormLabel>
                        </FormItem>
                        <FormItem className="flex items-center space-x-2">
                          <FormControl>
                            <RadioGroupItem value="no" />
                          </FormControl>
                          <FormLabel className="text-sm font-normal text-gray-700">
                            No
                          </FormLabel>
                        </FormItem>
                      </RadioGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Footer Actions */}
              <DialogFooter className="pt-4">
                <Button
                  type="button"
                  variant="outline"
                  className="w-full sm:w-auto rounded-md"
                  onClick={() => setOpen(false)}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  className="w-full sm:w-auto bg-[#010156] text-white hover:bg-gray-900 rounded-md"
                >
                  Register
                </Button>
              </DialogFooter>
            </form>
          </Form>
        </div>
      </DialogContent>
    </Dialog>
  );
};
