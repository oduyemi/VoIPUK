import type { NextApiRequest, NextApiResponse } from 'next';
import { gocardless } from '@/lib/gocardless';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).end();

  try {
    const redirectFlow = await gocardless.redirectFlows.create({
      description: 'Premium Service Payment',
      session_token: 'random_session_token',
      success_redirect_url: `${req.headers.origin}/gocardless-success`,
      prefilled_customer: {
        given_name: 'Test',
        family_name: 'User',
        email: 'test@example.com',
        address_line1: '1 Street',
        city: 'London',
        postal_code: 'SW1A 1AA',
        country_code: 'GB',
      },
    });

    res.status(200).json({ url: redirectFlow.redirect_url });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'GoCardless redirect flow failed.' });
  }
}
