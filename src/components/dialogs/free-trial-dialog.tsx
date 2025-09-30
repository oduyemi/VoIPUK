"use client";

import React, { FC, useState, useEffect } from "react";
import { z } from "zod";
import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import {
  RadioGroup,
  RadioGroupItem,
} from "@/components/ui/radio-group";
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@/components/ui/form";

const formSchema = z.object({
  firstName: z.string().min(1, "Required"),
  surname: z.string().min(1, "Required"),
  businessName: z.string().min(1, "Required"),
  contactNumber: z.string().min(1, "Required"),
  email: z.string().email("Invalid email"),
  package: z.string().min(1, "Select a plan"),
  country: z.string().min(1, "Required"),
  destinationType: z.string().min(1, "Required"),
  areaCode: z.string().min(1, "Required"),
  number: z.string().min(1, "Select a number"),
  deviceType: z.enum(["softphone", "hardphone"]),
});

type FormData = z.infer<typeof formSchema>;

const defaultValues: Partial<FormData> = {
  firstName: "",
  surname: "",
  businessName: "",
  contactNumber: "",
  email: "",
  package: "",
  country: "",
  destinationType: "",
  areaCode: "",
  number: "",
  deviceType: "softphone",
};

type ComponentProps = {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
};

export const FreeTrialForm: FC<ComponentProps> = ({ open, setOpen }) => {

  const formatLabel = (key: string) => {
  return key
    .replace(/([A-Z])/g, " $1") // Add space before capital letters
    .replace(/^./, (str) => str.toUpperCase()); // Capitalize first letter
};
  const [step, setStep] = useState<number>(0);
  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues,
    mode: "onBlur",
  });

  const { handleSubmit, watch, trigger, getValues, setValue } = form;

  const goNext = async () => {
    const stepFields: (keyof FormData)[][] = [
      ["package"],
      ["country", "destinationType", "areaCode"],
      ["number"],
      ["deviceType"],
      [],
    ];

    const fieldsToValidate = stepFields[step];
    const isValid = await trigger(fieldsToValidate);
    if (isValid) setStep((prev) => prev + 1);
  };

  const goBack = () => setStep((prev) => prev - 1);

  const onSubmit = (data: FormData) => {
    console.log("Final Submission", data);
    // TODO: redirect to cart or send to API
  };

  useEffect(() => {
    if (watch("deviceType") === "hardphone" && step === 3) {
      window.location.href = "/store";
    }
  }, [watch("deviceType"), step]);

  const renderStep = () => {
    switch (step) {
      case 0:
        return (
          <FormField name="package" control={form.control} render={({ field }) => (
            <FormItem>
              <FormLabel>Choose a Plan</FormLabel>
              <FormControl>
                <Select onValueChange={field.onChange} value={field.value}>
                  <SelectTrigger><SelectValue placeholder="Select a Plan" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="silver">Silver - £5.99</SelectItem>
                    <SelectItem value="gold">Gold - £14.99</SelectItem>
                    <SelectItem value="diamond">Diamond - £19.99</SelectItem>
                  </SelectContent>
                </Select>
              </FormControl>
              <FormMessage />
            </FormItem>
          )} />
        );
      case 1:
        return (
          <>
            <FormField name="country" control={form.control} render={({ field }) => (
              <FormItem><FormLabel>Country</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
            )} />
            <FormField name="destinationType" control={form.control} render={({ field }) => (
              <FormItem><FormLabel>Destination Type</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
            )} />
            <FormField name="areaCode" control={form.control} render={({ field }) => (
              <FormItem><FormLabel>Area Code</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
            )} />
          </>
        );
      case 2:
        return (
          <FormField name="number" control={form.control} render={({ field }) => (
            <FormItem>
              <FormLabel>Select Number</FormLabel>
              <FormControl>
                <Select onValueChange={field.onChange} value={field.value}>
                  <SelectTrigger><SelectValue placeholder="Available Numbers" /></SelectTrigger>
                  <SelectContent>
                    {["+44 20 7946 0958", "+44 161 850 5673"].map((num) => (
                      <SelectItem key={num} value={num}>{num}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </FormControl>
              <FormMessage />
            </FormItem>
          )} />
        );
      case 3:
        return (
          <FormField name="deviceType" control={form.control} render={({ field }) => (
            <FormItem>
              <FormLabel>Choose Device</FormLabel>
              <FormControl>
                <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="softphone" id="softphone" />
                    <label htmlFor="softphone" className="text-sm font-medium">Softphone</label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="hardphone" id="hardphone" />
                    <label htmlFor="hardphone" className="text-sm font-medium">Hard Phone (Redirects to Store)</label>
                  </div>
                </RadioGroup>
              </FormControl>
              <FormMessage />
            </FormItem>
          )} />
        );
      case 4:
        return (
    <>
  <h3 className="text-xl font-bold mb-4 text-center">Review & Confirm</h3>

  <div className="bg-gray-100 p-6 rounded-lg shadow-sm">
    <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 text-sm">
      {Object.entries(getValues())
        .filter(([_, value]) => value && String(value).trim() !== "")
        .map(([key, value]) => (
          <div key={key} className="flex flex-col">
            <dt className="text-muted-foreground font-medium">
              {formatLabel(key)}
            </dt>
            <dd className="font-semibold text-primary">
              {String(value)}
            </dd>
          </div>
        ))}
    </dl>
  </div>

  <p className="mt-4 text-sm text-center text-muted-foreground">
    You will be redirected to cart & payment after this step.
  </p>
</>


        );
      default:
        return null;
    }
  };

  return (
    <div className="max-w-xl mx-auto my-10 p-6 bg-white border rounded-xl shadow-lg">
      <h2 className="text-2xl font-semibold text-center mb-6">Start Your Free VoIP Trial</h2>
      <FormProvider {...form}>
        <Form {...form}>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {renderStep()}
            <div className="flex justify-between pt-6">
              {step > 0 && <Button onClick={goBack} type="button" variant="outline">Back</Button>}
              {step < 4 && <Button onClick={goNext} type="button">Next</Button>}
              {step === 4 && <Button type="submit">Proceed to Cart</Button>}
            </div>
          </form>
        </Form>
      </FormProvider>
    </div>
  );
};
