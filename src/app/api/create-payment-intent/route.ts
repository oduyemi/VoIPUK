import { NextRequest, NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe';
import { getTransactionById } from '@/actions/payment.actions';

export async function POST(request: NextRequest) {
  const { amount, transactionId } = await request.json();

  try {
    const transaction = await getTransactionById(transactionId);

    const paymentIntent = await stripe.paymentIntents.create({
      amount,
      currency: 'gbp',
      metadata: {
        transaction_id: transactionId,
        delivery_address: JSON.stringify(transaction?.deliveryAddress || {}),
        customer_id: transaction?.ownerId || 'unknown'
      },
      automatic_payment_methods: { enabled: true }
    });

    return NextResponse.json({ clientSecret: paymentIntent.client_secret });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
