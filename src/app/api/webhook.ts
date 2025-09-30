import type { NextApiRequest, NextApiResponse } from 'next';
import crypto from 'crypto';

export const config = {
  api: {
    bodyParser: false, // required for GoCardless signature validation
  },
};

async function getRawBody(req: any): Promise<Buffer> {
  const chunks = [];
  for await (const chunk of req) {
    chunks.push(typeof chunk === 'string' ? Buffer.from(chunk) : chunk);
  }
  return Buffer.concat(chunks);
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const rawBody = await getRawBody(req);
  const signature = req.headers['gocardless-signature'] as string;
  const webhookSecret = process.env.GOCARDLESS_WEBHOOK_SECRET || '';

  const computedSignature = crypto
    .createHmac('sha256', webhookSecret)
    .update(rawBody)
    .digest('hex');

  if (signature !== computedSignature) {
    console.warn('❌ Invalid webhook signature');
    return res.status(401).json({ error: 'Invalid signature' });
  }

  const event = JSON.parse(rawBody.toString());
  console.log('✅ Verified GoCardless webhook received:', event);

  // Handle event types here
  for (const e of event.events || []) {
    console.log(`Event type: ${e.resource_type}.${e.action}`);
    // Add your logic based on event types like:
    // payments.confirmed, mandates.failed, etc.
  }

  res.status(200).json({ received: true });
}
