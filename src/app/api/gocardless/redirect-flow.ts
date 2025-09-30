import type { NextApiRequest, NextApiResponse } from "next";
import gocardless from "gocardless-nodejs";

const client = gocardless(
  process.env.GOCARDLESS_ACCESS_TOKEN!,
  process.env.GOCARDLESS_ENVIRONMENT === "live" ? "live" : "sandbox"
);

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") return res.status(405).end();

  try {
    const redirectFlow = await client.redirectFlows.create({
      description: "Monthly Subscription",
      session_token: "session_token_example", // Use user-specific session in production
      success_redirect_url: `${req.headers.origin}/gocardless/success`,
      prefilled_customer: {
        given_name: "Test",
        family_name: "User",
        email: "test@example.com",
        address_line1: "1 test street",
        city: "London",
        postal_code: "E1 8QS",
      },
    });

    res.status(200).json({ redirectUrl: redirectFlow.redirect_url });
  } catch (err) {
    console.error("GoCardless redirect flow error", err);
    res.status(500).json({ error: "GoCardless flow failed" });
  }
}
