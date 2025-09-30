import type { NextApiRequest, NextApiResponse } from "next";
import crypto from "crypto";

export const config = {
  api: {
    bodyParser: false, // Required to access raw body
  },
};

const rawBodyBuffer = (req: NextApiRequest) =>
  new Promise<Buffer>((resolve, reject) => {
    const chunks: Uint8Array[] = [];
    req.on("data", (chunk) => chunks.push(chunk));
    req.on("end", () => resolve(Buffer.concat(chunks)));
    req.on("error", reject);
  });

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") return res.status(405).end("Method Not Allowed");

  const rawBody = await rawBodyBuffer(req);
  const signature = req.headers["gocardless-signature"] as string;

  const hmac = crypto
    .createHmac("sha256", process.env.GOCARDLESS_WEBHOOK_SECRET!)
    .update(rawBody)
    .digest("hex");

  if (signature !== hmac) return res.status(403).end("Invalid Signature");

  const event = JSON.parse(rawBody.toString());

  // Log or handle event
  for (const webhookEvent of event.events) {
    if (webhookEvent.resource_type === "payments" && webhookEvent.action === "confirmed") {
      const paymentId = webhookEvent.links.payment;
      // ✅ Mark payment as confirmed in your DB
    }
  }

  res.status(200).end();
}
