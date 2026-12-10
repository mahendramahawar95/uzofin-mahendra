export interface Feature {
  title: string;
  description: string;
  value: string;
  label: string;
  margin?: string;
}

export const features: Feature[] = [
  {
    title: "AI Banking",
    description:
      "Smart, automated digital banking for businesses. Instant onboarding, intelligent insights, and real-time account operations.",
    value: "3,969",
    label: "Transactions per second",
    margin: "mt-0 sm:mt-2xl",
  },
  {
    title: "Payments",
    description:
      "Fast, secure, and scalable payment infrastructure. Send and receive money globally with ease.",
    value: "1,675",
    label: "Validator nodes",
    margin: "",
  },
  {
    title: "Payouts",
    description:
      "Bulk, automated payouts bui lt for high-volume businesses. Reliable, trackable, and lightning-fast disbursements.",
    value: "163,077,581,394",
    label: "Total transactions",
    margin: "mt-0 sm:mt-2xl",
  },
  {
    title: "Merchant Onboarding",
    description:
      "Frictionless onboarding for merchants at any scale. Automated KYC, verification, and risk assessments—done in minutes.",
    value: "100%",
    label: "On-time merchant onboard",
    margin: "",
  },
];
