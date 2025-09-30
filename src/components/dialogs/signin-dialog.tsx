"use client";
import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription, 
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { toast } from "sonner";
import { ChevronRight, Mail, Lock, User } from "lucide-react";
 import { loginUser, registerUser } from "./loginUser";
import { useRouter } from "next/navigation";
import axios from "axios";
import { useSession } from "@/context/SessionContext"; 
import useUser from "@/hooks/use-user"; 
import Image from "next/image";
import AuthImage from "@/images/authImage.png";



// Schema definitions
const emailSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
});

const signInSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

const signUpSchema = z.object({
  email: z.string().email("Invalid email address"),
  fullName: z.string().min(2, "Full name must be at least 2 characters"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  confirmPassword: z.string().min(6, "Passwords must match"),
});

interface SignInDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
    onSuccess?: () => void;
  onClose?: () => void;    
}

export const SignInDialog = ({ open, onOpenChange, onSuccess, onClose }: SignInDialogProps) => {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);
  const [step, setStep] = useState<"initial" | "details">("initial");
  const { setUser, setToken } = useSession();
  // const { googleSignIn } = useUser();
  const googleButtonDivRef = useRef<HTMLDivElement>(null);
   const { refetchUser } = useUser();

  // Form initializations
  const emailForm = useForm<z.infer<typeof emailSchema>>({
    resolver: zodResolver(emailSchema),
    defaultValues: { email: "" },
  });

  const signInForm = useForm<z.infer<typeof signInSchema>>({
    resolver: zodResolver(signInSchema),
    defaultValues: { email: "", password: "" },
  });

  const signUpForm = useForm<z.infer<typeof signUpSchema>>({
    resolver: zodResolver(signUpSchema),
    defaultValues: { email: "", fullName: "", password: "", confirmPassword: "" },
  });


  useEffect(() => {
  if (!open) return;

 const handleGoogleCredentialResponse = async (response: { credential: string }) => {
  if (!response?.credential) {
    toast.error("Google sign-in failed");
    return;
  }

  setIsLoading(true);

  try {
    const res = await axios.post(
      "https://api.linkorgvoip.com/v2/auth/google-auth",
      { credential: response.credential },
      { withCredentials: true }
    );

    console.log("Google auth response:", res.data); 

    let user, token;

    if (res.data?.user && res.data?.token) {
      // case 1
      user = res.data.user;
      token = res.data.token;
    } else if (res.data?.data?.user && res.data?.data?.token) {
      // case 2
      user = res.data.data.user;
      token = res.data.data.token;
    } else if (res.data?.user?.token) {
      // case 3
      token = res.data.user.token;
      const { token: _, ...u } = res.data.user;
      user = u;
    }

    if (!user) throw new Error("No user returned from server");
    setUser(user);
    if (token) setToken(token);

    // Persist locally
    if (typeof window !== "undefined" && token) {
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));
    }

    await refetchUser();
    toast.success("Signed in successfully!");
    onSuccess?.();
    onOpenChange(false);
  } catch (err: any) {
    const errorMessage = err?.response?.data?.message || err.message || "Google login failed";
    toast.error(errorMessage);
    console.error("Google sign-in error:", err.response?.data || err);
  } finally {
    setIsLoading(false);
  }
};


  const initializeGoogleButton = () => {
    if (googleButtonDivRef.current && window.google) {
      window.google.accounts.id.initialize({
        client_id: process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID!,
        callback: handleGoogleCredentialResponse,
      });

      window.google.accounts.id.renderButton(googleButtonDivRef.current, {
        theme: "outline",
        size: "large",
        width: 300,
      });
    }
  };

  if (!window.google) {
    const script = document.createElement("script");
    script.src = "https://accounts.google.com/gsi/client";
    script.async = true;
    script.defer = true;
    script.onload = initializeGoogleButton;
    document.body.appendChild(script);
  } else {
    initializeGoogleButton();
  }
}, [open, onOpenChange, refetchUser, setUser, setToken, onSuccess]);



  // Form handlers
  const onEmailSubmit = async (values: z.infer<typeof emailSchema>) => {
    if (isSignUp) {
      signUpForm.setValue("email", values.email);
    } else {
      signInForm.setValue("email", values.email);
    }
    setStep("details");
  };

const onSignInSubmit = async (values: z.infer<typeof signInSchema>) => {

  setIsLoading(true);
  try {
    const res = await loginUser(values);
     if (res?.user) {
    const { token, ...user } = res.user;

    setUser(user); 
    setToken(token); 
  }


    await refetchUser();
    toast.success("Signed in successfully!");
    onSuccess?.(); 
    onOpenChange(false);
  } catch (err: any) {
    console.error("Error during onSignInSubmit:", err);
    toast.error(err.message || "Login failed");
  } finally {
    setIsLoading(false);
  }
};


  const onSignUpSubmit = async (values: z.infer<typeof signUpSchema>) => {
    setIsLoading(true);  
    const formData = new FormData();
    formData.append("email", values.email);
    formData.append("fullName", values.fullName);
    formData.append("password", values.password);
    formData.append("confirmPassword", values.confirmPassword);

    try {
      const result = await registerUser(formData);
      if (!result.success) {
        throw new Error(result.error);
      }

      toast.success("Account created successfully!");
      setIsLoading(false);
      setIsSignUp(false);
      setStep("details"); 
      signInForm.reset({
        email: values.email,
        password: "",
      });


    } catch (err: any) {
      toast.error(err.message || "Registration failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleOpenChange = (open: boolean) => {
    if (!open) {
      setStep("initial");
      setIsSignUp(false);
      emailForm.reset();
      signInForm.reset();
      signUpForm.reset();
      onClose?.(); 
    }
    onOpenChange(open);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="gap-0 p-0 sm:max-w-[900px]">
        <div className="flex">
          {/* Left side - Form */}
          <div className="flex w-full items-center justify-center p-12 md:w-1/2">
            <div className="w-full max-w-[340px] space-y-8">
              <DialogHeader className="space-y-3">
                <DialogTitle className="text-center text-3xl font-semibold tracking-tight">
                    <DialogDescription className="text-center text-muted-foreground text-sm">
                  {step === "initial" 
                    ? isSignUp ? "Create an account" : "Welcome back" 
                    : isSignUp ? "Complete signup" : "Sign in"}
                     </DialogDescription>
                </DialogTitle>
               
                <div className="flex justify-center gap-2">
                  <Button 
                    variant="ghost" 
                    className={!isSignUp ? "font-semibold" : "text-muted-foreground"} 
                    onClick={() => setIsSignUp(false)} 
                    disabled={step === "details"}
                  >
                    Sign In
                  </Button>
                  <Button 
                    variant="ghost" 
                    className={isSignUp ? "font-semibold" : "text-muted-foreground"} 
                    onClick={() => setIsSignUp(true)} 
                    disabled={step === "details"}
                  >
                    Sign Up
                  </Button>
                </div>
              </DialogHeader>

              <div className="space-y-6">
                {step === "initial" ? (
                  <>
                    <div ref={googleButtonDivRef} />
                    
                    <div className="relative">
                      <div className="absolute inset-0 flex items-center">
                        <Separator className="w-full" />
                      </div>
                      <div className="relative flex justify-center text-xs uppercase">
                        <span className="bg-background px-4 text-muted-foreground">
                          Or continue with
                        </span>
                      </div>
                    </div>

                    <Form {...emailForm}>
                      <form onSubmit={emailForm.handleSubmit(onEmailSubmit)} className="space-y-5">
                        <FormField
                          control={emailForm.control}
                          name="email"
                          render={({ field }) => (
                            <FormItem>
                              <FormControl>
                                <div className="relative flex items-center">
                                  <Mail className="absolute left-3 text-muted-foreground/70" size={18} />
                                  <Input 
                                    placeholder="Email" 
                                    className="h-12 pl-10" 
                                    {...field} 
                                    disabled={isLoading} 
                                  />
                                </div>
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <Button 
                          type="submit" 
                          size="lg" 
                          className="w-full text-[15px]" 
                          disabled={isLoading}
                        >
                          Continue <ChevronRight className="ml-2 h-4 w-4" />
                        </Button>
                      </form>
                    </Form>
                  </>
                ) : isSignUp ? (
                  <Form {...signUpForm}>
                    <form onSubmit={signUpForm.handleSubmit(onSignUpSubmit)} className="space-y-5">
                      <FormField
                        control={signUpForm.control}
                        name="fullName"
                        render={({ field }) => (
                          <FormItem>
                            <FormControl>
                              <div className="relative flex items-center">
                                <User className="absolute left-3 text-muted-foreground/70" size={18} />
                                <Input 
                                  placeholder="Full Name" 
                                  className="h-12 pl-10" 
                                  {...field} 
                                  disabled={isLoading} 
                                />
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={signUpForm.control}
                        name="password"
                        render={({ field }) => (
                          <FormItem>
                            <FormControl>
                              <div className="relative flex items-center">
                                <Lock className="absolute left-3 text-muted-foreground/70" size={18} />
                                <Input 
                                  type="password" 
                                  placeholder="Password" 
                                  className="h-12 pl-10" 
                                  {...field} 
                                  disabled={isLoading} 
                                />
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={signUpForm.control}
                        name="confirmPassword"
                        render={({ field }) => (
                          <FormItem>
                            <FormControl>
                              <div className="relative flex items-center">
                                <Lock className="absolute left-3 text-muted-foreground/70" size={18} />
                                <Input 
                                  type="password" 
                                  placeholder="Confirm Password" 
                                  className="h-12 pl-10" 
                                  {...field} 
                                  disabled={isLoading} 
                                />
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <Button 
                        type="submit" 
                        size="lg" 
                        className="w-full text-[15px]" 
                        disabled={isLoading}
                      >
                        {isLoading ? "Processing..." : "Create Account"}
                      </Button>
                      <Button 
                        type="button" 
                        variant="ghost" 
                        className="w-full" 
                        onClick={() => setStep("initial")} 
                        disabled={isLoading}
                      >
                        Back
                      </Button>
                    </form>
                  </Form>
                ) : (
                 <Form key={isSignUp ? "signup" : "signin"} {...signInForm}>
                    <form onSubmit={signInForm.handleSubmit(onSignInSubmit)} className="space-y-5">
                      <FormField
                        control={signInForm.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormControl>
                              <div className="relative flex items-center">
                                <Mail className="absolute left-3 text-muted-foreground/70" size={18} />
                                <Input 
                                  placeholder="Email" 
                                  className="h-12 pl-10" 
                                  {...field} 
                                  disabled={isLoading} 
                                />
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={signInForm.control}
                        name="password"
                        render={({ field }) => (
                          <FormItem>
                            <FormControl>
                              <div className="relative flex items-center">
                                <Lock className="absolute left-3 text-muted-foreground/70" size={18} />
                                <Input 
                                  type="password" 
                                  placeholder="Password" 
                                  className="h-12 pl-10" 
                                  autoFocus
                                  {...field} 
                                  disabled={isLoading} 
                                />
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <Button 
                        type="submit" 
                        size="lg" 
                        className="w-full text-[15px]" 
                        disabled={isLoading}
                      >
                        {isLoading ? "Processing..." : "Sign In"}
                      </Button>
                      <Button 
                        type="button" 
                        variant="ghost" 
                        className="w-full" 
                        onClick={() => setStep("initial")} 
                        disabled={isLoading}
                      >
                        Back
                      </Button>
                    </form>
                  </Form>
                )}
              </div>
              <p className="text-center text-[13px] leading-relaxed text-muted-foreground">
                By continuing, you agree to our Terms of Service and Privacy Policy.
              </p>
            </div>
          </div>

          {/* Right side - Decorative */}
          <div className="hidden w-1/2 gap-0 p-0 md:block md:border">
             <Image
              src={AuthImage}
              alt="icon"
              className="h-[100%]"              
              />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};