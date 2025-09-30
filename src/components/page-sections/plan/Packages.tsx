export type Feature = {
  label: string;
  value: boolean;
};

export type PackagePlan = {
  id: string;
  name: string;
  price: number;
  description: string;
  features: Feature[];
};


export const PackagePlans: PackagePlan[] = [
  {
     id: "68c2c54c09f2dde36d80760b",
    name: "Starter",
    price: 5.99,
    description:
      "Ideal for individuals who only need a UK virtual number and softphone access. No outbound calls or extras.",
    features: [
      { label: "1 Free UK Virtual Number", value: true },
      { label: "Unlimited Inbound Calls (UK Landline/Mobile only)", value: true },
      { label: "Mobile/Desktop App Access", value: true },
      { label: "Call Logs", value: true },
      { label: "Voice/Chat Integration", value: true },
      { label: "Music on Hold", value: true },
      { label: "Call Transfer", value: true },
      { label: "Ring Group", value: true },
      { label: "IVR", value: true },
      { label: "Windows/Mac App", value: true },
    ],
  },
  {
     id: "68c2c54d09f2dde36d80760d",
    name: "Basic",
    price: 9.99,
    description: "Great for growing businesses needing reliable calls with free minutes included.",
    features: [
       { label: "Everything in Starter +", value: true },
      { label: "Unlimited UK Inbound & Outbound Calls", value: true },
      { label: "1000 Free minutes(UK Landline/Mobile only)", value: true },

    ],
  },
  {
     id: "68c2c54e09f2dde36d80760f",
    name: "Professional",
    price: 14.99,
    description: "Ideal for small teams and professionals needing advanced calling features.",
    features: [
       { label:"Everything in Basic +", value: true },
      { label: "1500 Free Minutes (UK Landline/Mobile only)", value: true },
      { label: "Call Reporting and Queuing", value: true },
      { label: "Team Management Tools", value: true },
      { label: "Hunt Group", value: true },
      { label: "DND", value: true },
      { label: "Call Forwarding & Directory", value: true },
      { label: "Call Filters & Blocking", value: true },
    ],
  },
  {
       id: "68c2c54e09f2dde36d807611",
    name: "Premium",
    price: 19.99,
    description: "Designed for large organizations with multi-site teams and advanced needs.",
    features: [
       { label: "Everything in Professional +", value: true },
      { label: "Call Forwarding & Directory", value: true },
      { label: "Call Filters & Blocking", value: true },
      { label: "CRM Integration", value: true },
      { label: "Multi-digit IVR", value: true },
      { label: "Pin-Based IVR", value: true },
      { label: "Multisite Admin Tools", value: true },
      { label: "Analytics & Autorecording", value: true },
    ],
  },
];
