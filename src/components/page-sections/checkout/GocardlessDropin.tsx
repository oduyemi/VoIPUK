'use client';
import React, { useEffect, useState } from 'react';
import {
  useGoCardlessDropin,
  GoCardlessDropinOptions,
} from '@gocardless/react-dropin';
import { Button } from '@/components/ui/button';
import { Banknote, LoaderCircle } from 'lucide-react';
import 'animate.css';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';

interface DropinProps {
  environment?: 'sandbox' | 'live';
}

export const GoCardlessDropinButton: React.FC<DropinProps> = ({
  environment = 'sandbox',
}) => {
  const [flowID, setFlowID] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const { toast } = useToast();
  const router = useRouter();

  const { open } = useGoCardlessDropin({
    billingRequestFlowID: flowID || '',
    environment,
    onSuccess: (result) => {
      toast({
        title: 'Payment Setup Complete',
        description: 'Your bank account is now linked successfully.',
        variant: 'default',
      });
      // Optional delay before redirect
      setTimeout(() => {
        router.push('/payment-success');
      }, 1500);
    },
    onExit: () => {
      toast({
        title: 'Payment Cancelled',
        description: 'You exited the GoCardless payment flow.',
        variant: 'destructive',
      });
    },
  });

  useEffect(() => {
    const createFlow = async () => {
      try {
        const response = await fetch('/api/flows', { method: 'POST' });
        const { flow_id } = await response.json();
        setFlowID(flow_id);
      } catch (err) {
        setError('Unable to create billing request flow.');
      } finally {
        setLoading(false);
      }
    };
    createFlow();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center py-10 animate__animated animate__fadeIn">
        <LoaderCircle className="animate-spin w-6 h-6 text-zinc-500" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-red-600 text-center animate__animated animate__fadeIn">
        {error}
      </div>
    );
  }

  return (
    <div className="flex justify-center animate__animated animate__fadeInUp">
      <Button
        onClick={() => open()}
        className="gap-2 px-6 py-3 text-base"
        variant="default"
      >
        <Banknote className="w-5 h-5" />
        Pay with GoCardless
      </Button>
    </div>
  );
};
