export type Feature = {
  label: string;
  value: boolean;
};

export type PackagePlan = {
  name: string;
  price: number;
  description: string;
  features: Feature[];
};


export const PackagePlans: PackagePlan[] = [
  {
    name: "Silver",
    price: 5.99,
    description: "Ideal for individuals and small teams.",
    features: [
      { label: "Calls (Inbound only)", value: true },
      { label: "UK Number", value: true },
      { label: "Mobile/Desktop App Access", value: true },
      { label: "Call Logs", value: true },


    ],
    
  },
  {
    name: "Gold",
    price: 14.99,
    description: "Perfect for growing businesses.",
    features: [
      { label: "All Silver features", value: true },
      { label: "Free Minutes (1000 mins)", value: true },
      { label: "Call Monitoring", value: true },

      { label: "On-Demand Call Recording", value: true },
      { label: "Voicemail to email", value: true },
      { label: "Audio conferencing", value: true },
      { label: "VR, Ring groups", value: true },
      { label: "Call queuing", value: true },

      { label: "Multilevel Team managing", value: true },
      { label: "Quality-of-Service reports", value: true },
        
    ],
  },
  {
    name: "Diamond",
    price: 19.99,
    description: "Designed for large organizations.",
    features: [
     { label: "All Gold features", value: true },
      { label: "Free Minutes (2000 mins)", value: true },
      { label: "Video conferencing", value: true },
      { label: "Automatic call recording", value: true },
      { label: "Multisite Admin management", value: true },
      { label: "Powerful analytics and collabortation tools", value: true },
      { label: "CRM integration", value: true },
    ],
  },
];
