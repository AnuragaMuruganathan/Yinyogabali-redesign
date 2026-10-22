export const refundPolicy = [
  { title: "Deposit & enrolment", text: "A non-refundable deposit of 20% of the course fee secures your place once accepted." },
  { title: "Final payment", text: "The remaining balance is due 4 weeks before the course start date." },
  { title: "Cancellation by student", text: "The deposit is non-refundable but can be applied to another course within 12 months of enrolment." },
  { title: "Rescheduling", text: "Free of any extra fee when requested at least 4 weeks before the start date, valid for 12 months." },
  { title: "After the course starts", text: "No refunds — but you may join a future course within 12 months at no extra charge." },
  { title: "Cancellation by the school", text: "Transfer your full payment to another date, or receive a full refund." },
  { title: "Conduct", text: "The school may end a student’s participation without refund for unlawful activity or misconduct." },
  { title: "Agreement", text: "Enrolling in any course confirms you accept these terms." },
];

/** Share of the course fee taken as the deposit (see "Deposit & enrolment" above). */
export const depositRate = 0.2;

export const payment = {
  paypalUrl: "https://www.paypal.com/ncp/payment/Z4D9ULG5T6678",
  bank: [
    { label: "Account name", value: "PT Yin Yoga School Bali" },
    { label: "Bank", value: "BNI (Bank Negara Indonesia)" },
    { label: "Account no.", value: "1887821555", copy: true },
    { label: "SWIFT", value: "BNINIDJAXXX", copy: true },
    { label: "Address", value: "Bona Village Inn, Gianyar, Bali 80581" },
  ],
  notes: [
    "PayPal is accepted for the deposit only (6% fees apply to larger amounts).",
    "The balance is preferably paid in cash on arrival; cards carry an extra fee.",
    "We accept USD, EUR, GBP, AUD, CAD and INR.",
  ],
};
