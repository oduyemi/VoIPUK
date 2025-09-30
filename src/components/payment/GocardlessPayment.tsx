"use client";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Loader2, User, Hash, Layout } from "lucide-react";
import { useSession } from "@/context/SessionContext";

export const GoCardlessPaymentForm: React.FC = () => {
  const { setUser, setToken } = useSession();
  const [isLoading, setIsLoading] = useState(false);
  const [accountName, setAccountName] = useState('');
  const [accountNumber, setAccountNumber] = useState('');
  const [sortCode, setSortCode] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleMandate = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch("https://api.linkorgvoip.com/v2/payment/gocardless", {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          accountName,
          accountNumber,
          sortCode,
          amount: 2.0, 
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Failed to create GoCardless mandate');
      }

      const data = await response.json();
      window.location.href = data.redirectUrl;
    } catch (err: any) {
      setError(err.message);
      setIsLoading(false);
    }
  };

  return (
    <motion.form
      onSubmit={handleMandate}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white border border-gray-200 rounded-2xl shadow-md p-8 w-full max-w-md mx-auto"
    >
      <h3 className="text-2xl font-semibold mb-6 text-center text-[#010156]">
        Set up Direct Debit
      </h3>

      <div className="space-y-5">
        {/* Account Name */}
        <div>
          <Label htmlFor="accountName" className="text-sm text-gray-700 mb-1 block">
            Account Holder Name
          </Label>
          <div className="relative">
            <User className="absolute left-3 top-2.5 h-4 w-4 text-gray-500" />
            <Input
              id="accountName"
              placeholder="John Smith"
              required
              className="pl-9"
              value={accountName}
              onChange={(e) => setAccountName(e.target.value)}
            />
          </div>
        </div>

        {/* Account Number & Sort Code */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="accountNumber" className="text-sm text-gray-700 mb-1 block">
              Account Number
            </Label>
            <div className="relative">
              <Hash className="absolute left-3 top-2.5 h-4 w-4 text-gray-500" />
              <Input
                id="accountNumber"
                placeholder="12345678"
                required
                className="pl-9"
                value={accountNumber}
                onChange={(e) => setAccountNumber(e.target.value)}
              />
            </div>
          </div>
          <div>
            <Label htmlFor="sortCode" className="text-sm text-gray-700 mb-1 block">
              Sort Code
            </Label>
            <div className="relative">
              <Layout className="absolute left-3 top-2.5 h-4 w-4 text-gray-500" />
              <Input
                id="sortCode"
                placeholder="12-34-56"
                required
                className="pl-9"
                value={sortCode}
                onChange={(e) => setSortCode(e.target.value)}
              />
            </div>
          </div>
        </div>
      </div>

      <p className="text-sm text-gray-600 text-center mt-5">
        You will be charged <strong>£2.00</strong> via Direct Debit.
      </p>

      {error && <p className="text-red-600 mt-3 text-center">{error}</p>}

      <Button
        type="submit"
        className="mt-6 w-full bg-[#010156] hover:bg-[#010156]/90 text-white font-medium rounded-xl"
        disabled={isLoading}
      >
        {isLoading && <Loader2 className="animate-spin mr-2 h-4 w-4" />}
        {isLoading ? 'Redirecting...' : 'Set Up Direct Debit'}
      </Button>
    </motion.form>
  );
};
