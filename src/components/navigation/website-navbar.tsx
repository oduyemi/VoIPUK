"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { motion, easeOut } from "framer-motion";
import useWindowScroll from "beautiful-react-hooks/useWindowScroll";
import {
  Bookmark,
  ComputerIcon,
  Info,
  LogOut,
  MessageSquareText,
  Moon,
  MoonIcon,
  PackagePlus,
  Phone,
  ShoppingCart,
  Sun,
  SunIcon,
  User,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { SignInDialog } from "../dialogs/signin-dialog";
import useUser from "@/hooks/use-user";
import useProducts from "@/hooks/use-products";
import UserCartSheet from "../sheets/user-cart-sheet";
import UserWishlistSheet from "../sheets/user-wishlist-sheet";
import { cn } from "@/lib/utils";
import { FaBars } from "react-icons/fa";
import { SquareMenu } from "lucide-react";
import { AiOutlineClose } from "react-icons/ai";
import { ArrowRight } from "lucide-react";
import { Sparkle } from "lucide-react";

const WebsiteNavBar: React.FC = () => {
  const router = useRouter();
  const { setTheme, theme, resolvedTheme } = useTheme();
  const { user, signOut } = useUser(); 
  const { userCart } = useProducts();
  const onWindowScroll = useWindowScroll();
  const [scrollY, setScrollY] = useState(0);
  const [mounted, setMounted] = useState(false);
  const [showSigninDialog, setShowSigninDialog] = useState(false);
  const [showCartSheet, setShowCartSheet] = useState(false);
  const [showWishlistSheet, setShowWishlistSheet] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const effectThreshold = 20;

  const getAvatarFallback = () => {
    if (!user?.fullName) return <User size={16} />;
    const names = user.fullName.split(' ');
    return names.length > 1 
      ? `${names[0][0]}${names[1][0]}` 
      : `${names[0][0]}`;
  };

  useEffect(() => {
    setMounted(true);
  }, []);

  onWindowScroll(() => {
    setScrollY(window.scrollY);
  });

  const navItemVariants = {
    hidden: { opacity: 0, y: 5 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.3, ease: easeOut },
    },
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        when: "beforeChildren",
      },
    },
  };

  return (
    <>
      <nav
        className={cn(
          "fixed top-0 z-50 flex w-full items-center justify-between px-4 py-5 transition-all duration-300 ease-out md:px-8 lg:px-16 xl:px-24",
          scrollY > effectThreshold
            ? "border-b border-muted bg-background/80 shadow-lg backdrop-blur-md"
            : "bg-transparent"
        )}
      >
        {/* ==== Logo ==== */}
        <Link href="/">
          <motion.div
            className="cursor-pointer text-xl font-bold text-primary dark:text-secondary"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            {mounted ? (
              <Image
                alt="Logo"
                src={
                  resolvedTheme === "dark"
                    ? "/logos/logo_light.png"
                    : "/logos/voip-transparent-logo.png"
                }
                width={150}
                height={150}
                priority
              />
            ) : (
              <div className="h-[40px] w-[120px] animate-pulse rounded-md bg-muted" />
            )}
          </motion.div>
        </Link>

        {/* ==== Desktop Navigation ==== */}
        <motion.div
          className="hidden space-x-6 border-l border-primary/20 px-3 md:flex"
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          <motion.div variants={navItemVariants}>
            <Link href="/store?imageFilter=with-image" className="text-muted-foreground hover:text-primary dark:hover:text-accent-foreground">Shop</Link>
          </motion.div>
          <motion.div variants={navItemVariants}>
            <Link href="/packages" className="text-muted-foreground hover:text-primary dark:hover:text-accent-foreground">Packages</Link>
          </motion.div>
          <motion.div variants={navItemVariants}>
            <Link href="/faqs" className="text-muted-foreground hover:text-primary dark:hover:text-accent-foreground">FAQs</Link>
          </motion.div>
          <motion.div variants={navItemVariants}>
            <Link href="/contact" className="text-muted-foreground hover:text-primary dark:hover:text-accent-foreground">Contact us</Link>
          </motion.div>
        </motion.div>

        {/* ==== Desktop Right Section ==== */}
        <div className="hidden md:flex items-center space-x-4">
          <Button variant="default" onClick={() => router.push("/free-trial")}>
             <Sparkle />
            Free Trial
          </Button>
          
          {/* Show login button only if user is not logged in */}
          {!user && (
            <Button variant="outline" onClick={() => setShowSigninDialog(true)}>
              Login
               <ArrowRight />
            </Button>
          )}

          {/* Cart Icon */}
          <div className="relative">
            <Button variant="ghost" size="icon" onClick={() => setShowCartSheet(true)}>
              <ShoppingCart className="h-5 w-5" />
            </Button>
            {userCart && userCart.length > 0 && (
              <Badge
                variant="secondary"
                className="absolute -right-1.5 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full p-0 text-xs font-medium"
              >
                {userCart.length}
              </Badge>
            )}
          </div>

          {/* User Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className={cn(
                  "bg-transparent shadow-none",
                  scrollY > effectThreshold
                    ? "border-muted-foreground/50 dark:border-muted-foreground/30"
                    : "border-border"
                )}
              >
                {user ? (
                  <Avatar className="h-8 w-8 cursor-pointer ring-2 ring-primary/50 ring-offset-1 dark:ring-secondary/60 dark:ring-offset-0">
                    <AvatarImage 
                      src="/images/default-avatar.png" 
                      alt={user?.fullName || "User"} 
                    />
                    <AvatarFallback>
                      {getAvatarFallback()}
                    </AvatarFallback>
                  </Avatar>
                ) : (
                  <User size={16} />
                )}
              </Button>
            </DropdownMenuTrigger>

            <DropdownMenuContent 
              side="bottom" 
              align="end" 
              className="relative z-50 w-56 rounded-lg border border-muted/30 bg-background/90 p-2 shadow-lg ring-1 ring-black/5 dark:ring-accent/30"
            >
              <DropdownMenuSeparator className="my-2" />

              <DropdownMenuGroup>
                <DropdownMenuItem onClick={() => router.push("/contact")}>
                  <Phone size={16} className="mr-2" />
                  Call us
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => router.push("/contact")}>
                  <MessageSquareText size={16} className="mr-2" />
                  Leave us a mail
                </DropdownMenuItem>
              </DropdownMenuGroup>

              <DropdownMenuSeparator className="my-2" />

              <DropdownMenuSub>
                <DropdownMenuSubTrigger>
                  {theme === "light" && <><Sun size={16} className="mr-2" /> Light</>}
                  {theme === "dark" && <><Moon size={16} className="mr-2" /> Dark</>}
                  {theme === "system" && <><ComputerIcon size={16} className="mr-2" /> System</>}
                </DropdownMenuSubTrigger>
                <DropdownMenuSubContent>
                  <DropdownMenuItem onClick={() => setTheme("light")}>
                    <SunIcon size={16} className="mr-2" /> Light
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setTheme("dark")}>
                    <MoonIcon size={16} className="mr-2" /> Dark
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setTheme("system")}>
                    <ComputerIcon size={16} className="mr-2" /> System
                  </DropdownMenuItem>
                </DropdownMenuSubContent>
              </DropdownMenuSub>

              {user && (
                <>
                  <DropdownMenuSeparator className="my-2" />
                  <DropdownMenuItem onClick={signOut}>
                    <LogOut size={16} className="mr-2" />
                    Logout
                  </DropdownMenuItem>
                </>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* ==== Mobile Right Section ==== */}
        <div className="flex items-center space-x-3 md:hidden">
          <Button 
            variant="default" 
            size="sm"
            onClick={() => router.push("/free-trial")}
            className="h-9 px-3 text-sm"
          >
             <Sparkle />
            Free Trial
          </Button>
          
          {/* Mobile Menu Toggle */}
          <Button
            // variant="ghost"
            variant="outline"
            size="icon"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="h-9 w-9 bg-[#F3F3F3]"
          >
            {isMobileMenuOpen ? <AiOutlineClose size={18} /> : <SquareMenu size={24} />}
          </Button>
        </div>
      </nav>

      {/* ==== Mobile Menu ==== */}
      <div className={cn(
        "fixed top-0 left-0 w-full h-screen bg-background z-40 pt-20 px-6 transition-transform duration-300 ease-in-out md:hidden",
        isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="flex flex-col space-y-6">
          {/* Navigation Links */}
          <Link 
            href="/store?imageFilter=with-image" 
            className="text-lg font-medium py-2"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Shop
          </Link>
          <Link 
            href="/packages" 
            className="text-lg font-medium py-2"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Packages
          </Link>
          <Link 
            href="/faqs" 
            className="text-lg font-medium py-2"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            FAQs
          </Link>
          <Link 
            href="/contact" 
            className="text-lg font-medium py-2"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Contact us
          </Link>

          <div className="border-t border-gray-200 my-4"></div>

          {/* User Actions */}
          {!user ? (
            <div className="flex flex-col space-y-3">
              <Button 
                // variant="outline" 
                onClick={() => {
                  setShowSigninDialog(true);
                  setIsMobileMenuOpen(false);
                }}
                className="w-full"
              >
                Login
                 <ArrowRight />
              </Button>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="flex items-center space-x-3 p-2 bg-muted rounded-lg">
                <Avatar className="h-10 w-10">
                  <AvatarImage 
                    src="/images/default-avatar.png" 
                    alt={user?.fullName || "User"} 
                  />
                  <AvatarFallback>
                    {getAvatarFallback()}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-medium">{user.fullName}</p>
                  <p className="text-sm text-muted-foreground">{user.email}</p>
                </div>
              </div>
              
              <Button 
                variant="outline" 
                className="w-full justify-start"
                onClick={() => {
                  setShowWishlistSheet(true);
                  setIsMobileMenuOpen(false);
                }}
              >
                <Bookmark size={16} className="mr-2" />
                Wishlist
              </Button>
              
              <Button 
                variant="outline" 
                className="w-full justify-start"
                onClick={() => {
                  router.push("/orders");
                  setIsMobileMenuOpen(false);
                }}
              >
                <PackagePlus size={16} className="mr-2" />
                My orders
              </Button>
              
              <Button 
                variant="outline" 
                className="w-full justify-start"
                onClick={signOut}
              >
                <LogOut size={16} className="mr-2" />
                Logout
              </Button>
            </div>
          )}

          <div className="border-t border-gray-200 my-4"></div>

          {/* Additional Options */}
          <Button 
            variant="ghost" 
            className="w-full justify-start"
            onClick={() => {
              router.push("/contact");
              setIsMobileMenuOpen(false);
            }}
          >
            <Phone size={16} className="mr-2" />
            Call us
          </Button>
          
          <Button 
            variant="ghost" 
            className="w-full justify-start"
            onClick={() => {
              router.push("/contact");
              setIsMobileMenuOpen(false);
            }}
          >
            <MessageSquareText size={16} className="mr-2" />
            Leave us a mail
          </Button>

          <div className="border-t border-gray-200 my-4"></div>

          {/* Theme Switcher */}
          <div className="flex items-center justify-between p-2">
            <span>Theme</span>
            <div className="flex items-center space-x-2">
              <Button
                variant={theme === "light" ? "default" : "outline"}
                size="sm"
                onClick={() => setTheme("light")}
                className="h-8 w-8 p-0"
              >
                <SunIcon size={14} />
              </Button>
              <Button
                variant={theme === "dark" ? "default" : "outline"}
                size="sm"
                onClick={() => setTheme("dark")}
                className="h-8 w-8 p-0"
              >
                <MoonIcon size={14} />
              </Button>
            </div>
          </div>

          {/* Cart Button for Mobile */}
          <Button 
            variant="outline" 
            className="w-full justify-start"
            onClick={() => {
              setShowCartSheet(true);
              setIsMobileMenuOpen(false);
            }}
          >
            <ShoppingCart size={16} className="mr-2" />
            Cart
            {userCart && userCart.length > 0 && (
              <Badge variant="secondary" className="ml-2">
                {userCart.length}
              </Badge>
            )}
          </Button>
        </div>
      </div>

      {/* ==== Dialogs ==== */}
      <SignInDialog open={showSigninDialog} onOpenChange={setShowSigninDialog} />
      <UserCartSheet open={showCartSheet} onOpenChange={setShowCartSheet} />
      <UserWishlistSheet open={showWishlistSheet} onOpenChange={setShowWishlistSheet} />

      {/* Overlay for mobile menu */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 z-30 bg-black/20 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
    </>
  );
};

export default WebsiteNavBar;