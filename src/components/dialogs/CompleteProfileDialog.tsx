"use client";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useForm } from "react-hook-form";
import { toast } from "sonner"; 
import useUser from "@/hooks/use-user";
import Image from "next/image";
import ProfileImage from "@/images/profile.png";
import Flag from "@/images/flag.png";
import { ArrowRight } from 'lucide-react';
import { Inter } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "700"], 
});

type ProfileData = {
  phone: string;
  tenantName: string;
  exactAddress: string;
  country: string;
  state: string;
  zipcode: string;
  town: string;
};

type CompleteProfileDialogProps = {
  open: boolean;
  onClose: () => void;
  onComplete?: () => void;
};

export function CompleteProfileDialog({
  open,
  onClose,
  onComplete,
}: CompleteProfileDialogProps) {
  const { user, refetchUser, isLoading } = useUser(); 
  const {
    register,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<ProfileData>();

  const [error, setError] = useState<string | null>(null);

  // const currentUser = user || localUser;
  const currentUser = user;
  // console.log(user, "user from context");

  if (isLoading) {
    return (
      <Dialog open={open}>
        <DialogContent>
          <p>Loading user data...</p>
        </DialogContent>
      </Dialog>
    );
  }

  const onSubmit = async (data: ProfileData) => {
    if (!currentUser) {
      setError("User session expired. Please login again.");
      return;
    }
  
    // Check if already completed
    if (currentUser.profileCompleted) {
      toast.info("Profile already completed");
      onComplete?.();
      onClose();
      return;
    }
  
    const userId = currentUser.id || currentUser._id;
    if (!userId) {
      setError("User ID not found in session");
      return;
    }
  
    const token = localStorage.getItem("token");
    if (!token) {
      setError("Authentication token missing");
      return;
    }
  
    try {
      console.log("Calling endpoint:", 
        `${process.env.NEXT_PUBLIC_API_USER_URL}/complete-profile/${userId}`
      );
  
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_USER_URL}/complete-profile/${userId}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`, 
          },
          credentials: "include",
          body: JSON.stringify({
            ...data,
            timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
          }),
        }
      );
  
      if (!res.ok) {
        const errorData = await res.json();
        console.error("API Error Details:", {
          status: res.status,
          url: res.url,
          error: errorData
        });
        throw new Error(errorData.error || "Profile update failed");
      }
  
      toast.success("Profile completed successfully!");
      await refetchUser();
      onComplete?.();
      onClose();
    } catch (err: any) {
      console.error("Full error details:", {
        error: err,
        userId,
        currentUser,
        tokenExists: !!token
      });
      setError(err.message || "Failed to update profile");
    }
  };

  if (!currentUser) {
    return (
      <Dialog open={open} onOpenChange={onClose}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Session Expired</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <p className="text-red-500">Please sign in again to complete your profile.</p>
            <Button onClick={onClose} className="w-full">
              Close
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    );
  }

const handleAutoDetect = (e: React.MouseEvent) => {
  e.preventDefault();
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        console.log("Lat:", latitude, "Lng:", longitude);
        // next step: send to geocoding API to fetch full address
      },
      (error) => {
        console.error("Error detecting location:", error);
      }
    );
  } else {
    alert("Geolocation is not supported by this browser.");
  }
};



return (
  <Dialog open={open} onOpenChange={onClose}>
    <DialogContent className="max-w-md rounded-2xl overflow-hidden">
      <DialogHeader className="pb-0">
        <DialogTitle className="!text-xl font-semibold border-b-0 !leading-tight">
          Complete Your Profile
          </DialogTitle>
        <DialogDescription className="text-sm text-[#717171] !mt-0.5">
          Please fill out the details to complete your profile
        </DialogDescription>
      </DialogHeader>

      {/* Banner / hero image like in the second image */}
      <div className="w-full rounded-xl overflow-hidden">
       <Image
        src={ProfileImage}
        alt="icon"
        className=""
                      
        />
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 pt-6">
        <div>
            <label className="flex items-center justify-between text-sm font-medium font-montserrat text-[#000000]" htmlFor="">Enter Your Phone Number</label>
          {/* If you have a country/phone input component, swap in. Otherwise simple input */}
            <div className="flex flex-cols items-center gap-2">
          <div className="flex items-center space-x-2">
            <span className="font-semibold border rounded-lg pl-2 flex justify-between items-center bg-[#FBFBFB] text-[#717171] gap-1">
                  <Image
                   src={Flag}
                   alt="icon"
                   className="w-5 h-5 mr-1 mb-1 rounded-full"
                 />
                 <p className="pr-3 text-[#000000]">+44</p>
                   <Button variant="link" className="text-[#FF7F33] underline"></Button>
                </span>
          </div>
          <Input
            className="flex-1 placeholder:text-sm placeholder:text-[#D7D7D7] font-medium"
            {...register("phone", { required: "Phone number is required" })}
            placeholder="Phone number"
          />
        </div>
           </div>
           <div>
         <label  className="flex items-center justify-between text-sm font-medium font-montserrat text-[#000000]" htmlFor="">Enter Your Company Name</label>
        <Input
          className="flex-1 placeholder:text-sm placeholder:text-[#D7D7D7] font-medium"
          {...register("tenantName", { required: "Company name is required" })}
          placeholder="Company name"
        />
           </div>
          
     <div>
 {/* Auto-detect hint near address (top-right) */}
        <div className="flex items-center justify-between text-sm font-medium font-montserrat text-[#000000]">
             <label htmlFor="">Enter Company Address</label>
          {/* <a href="#"onClick={handleAutoDetect} className={`${inter.className} underline text-[#000000] text-sm`}>Auto-detect</a> */}
          {/* className={`${inter.className} underline text-[#000000] text-sm`} */}
        </div>
        <div className="grid grid-cols-2 gap-2 mb-2"> 
          <Input
          className="text-sm placeholder:text-sm placeholder:text-[#D7D7D7] font-medium"
          {...register("country", { required: "Country is required" })}
          placeholder="Country"
        />
              <Input
              className="text-sm placeholder:text-sm placeholder:text-[#D7D7D7] font-medium"
          {...register("state", { required: "State is required" })}
          placeholder="County/State/Locality"
        />
        </div>

           <div className="grid grid-cols-2 gap-2 mb-2">
          <Input
             className="text-sm placeholder:text-sm placeholder:text-[#D7D7D7] font-medium"
          {...register("zipcode", { required: "Zipcode is required" })}
          placeholder="Zipcode"
        />
              <Input
                 className="text-sm placeholder:text-sm placeholder:text-[#D7D7D7] font-medium"
          {...register("town", { required: "Town is required" })}
          placeholder="Town"
        />
        </div>

         <div className="grid grid-cols-1">
          <Input
             className="text-sm placeholder:text-sm placeholder:text-[#D7D7D7] font-medium"
          {...register("exactAddress", { required: "Address is required" })}
          placeholder="Enter Your Exact Address"
        />
        </div>
  
     </div>
         

        {error && <p className="text-sm text-red-500">{error}</p>}

        <Button type="submit" className="w-full" disabled={isSubmitting}>
          {isSubmitting ? "Saving..." : "Save and Continue"}
          <ArrowRight/>
        </Button>
      </form>
    </DialogContent>
  </Dialog>
  );
}