export interface Transaction {
  id: string;
  date: string;
  merchant: string;
  amount: number;
  category: string;
}

export interface Insight {
  totalTransactions: number;
  repeatedMerchants: number;
  topMerchants: { name: string; total: number; count: number; category: string }[];
  subscriptions: { name: string; amount: number; frequency: string }[];
  clusters: { label: string; emoji: string; description: string; total: number; count: number }[];
  distribution: { category: string; percentage: number; amount: number }[];
  consistency: { merchant: string; streak: number; avgAmount: number }[];
}

export const transactions: Transaction[] = [
  { id: "t001", date: "2025-03-01", merchant: "Uber Eats", amount: 18.40, category: "Food" },
  { id: "t002", date: "2025-03-01", merchant: "Spotify", amount: 9.99, category: "Subscription" },
  { id: "t003", date: "2025-03-02", merchant: "Starbucks", amount: 5.80, category: "Coffee" },
  { id: "t004", date: "2025-03-02", merchant: "Amazon", amount: 34.99, category: "Shopping" },
  { id: "t005", date: "2025-03-03", merchant: "Uber Eats", amount: 22.10, category: "Food" },
  { id: "t006", date: "2025-03-04", merchant: "Netflix", amount: 15.99, category: "Subscription" },
  { id: "t007", date: "2025-03-04", merchant: "Starbucks", amount: 6.20, category: "Coffee" },
  { id: "t008", date: "2025-03-05", merchant: "Zara", amount: 89.00, category: "Shopping" },
  { id: "t009", date: "2025-03-05", merchant: "Uber", amount: 12.30, category: "Transport" },
  { id: "t010", date: "2025-03-06", merchant: "Uber Eats", amount: 19.90, category: "Food" },
  { id: "t011", date: "2025-03-06", merchant: "Apple iCloud", amount: 2.99, category: "Subscription" },
  { id: "t012", date: "2025-03-07", merchant: "Starbucks", amount: 5.40, category: "Coffee" },
  { id: "t013", date: "2025-03-07", merchant: "Gym Membership", amount: 45.00, category: "Health" },
  { id: "t014", date: "2025-03-08", merchant: "Uber Eats", amount: 16.50, category: "Food" },
  { id: "t015", date: "2025-03-08", merchant: "Amazon", amount: 27.80, category: "Shopping" },
  { id: "t016", date: "2025-03-09", merchant: "Starbucks", amount: 7.10, category: "Coffee" },
  { id: "t017", date: "2025-03-09", merchant: "Uber", amount: 14.20, category: "Transport" },
  { id: "t018", date: "2025-03-10", merchant: "Uber Eats", amount: 21.30, category: "Food" },
  { id: "t019", date: "2025-03-10", merchant: "H&M", amount: 52.00, category: "Shopping" },
  { id: "t020", date: "2025-03-11", merchant: "Starbucks", amount: 5.90, category: "Coffee" },
  { id: "t021", date: "2025-03-11", merchant: "Uber Eats", amount: 17.80, category: "Food" },
  { id: "t022", date: "2025-03-12", merchant: "Amazon", amount: 19.99, category: "Shopping" },
  { id: "t023", date: "2025-03-12", merchant: "Uber", amount: 11.40, category: "Transport" },
  { id: "t024", date: "2025-03-13", merchant: "Starbucks", amount: 6.50, category: "Coffee" },
  { id: "t025", date: "2025-03-13", merchant: "Uber Eats", amount: 24.60, category: "Food" },
  { id: "t026", date: "2025-03-14", merchant: "Nike", amount: 129.00, category: "Shopping" },
  { id: "t027", date: "2025-03-14", merchant: "Uber Eats", amount: 15.20, category: "Food" },
  { id: "t028", date: "2025-03-15", merchant: "Starbucks", amount: 5.60, category: "Coffee" },
  { id: "t029", date: "2025-03-15", merchant: "Spotify", amount: 9.99, category: "Subscription" },
  { id: "t030", date: "2025-03-16", merchant: "Uber Eats", amount: 20.40, category: "Food" },
  { id: "t031", date: "2025-03-17", merchant: "Starbucks", amount: 6.80, category: "Coffee" },
  { id: "t032", date: "2025-03-18", merchant: "Amazon", amount: 42.50, category: "Shopping" },
  { id: "t033", date: "2025-03-19", merchant: "Uber Eats", amount: 18.90, category: "Food" },
  { id: "t034", date: "2025-03-20", merchant: "Starbucks", amount: 5.30, category: "Coffee" },
  { id: "t035", date: "2025-03-21", merchant: "Uber", amount: 16.70, category: "Transport" },
];

export const insights: Insight = {
  totalTransactions: 35,
  repeatedMerchants: 7,
  topMerchants: [
    { name: "Uber Eats", total: 195.10, count: 10, category: "Food" },
    { name: "Starbucks", total: 54.60, count: 9, category: "Coffee" },
    { name: "Amazon", total: 125.28, count: 4, category: "Shopping" },
    { name: "Uber", total: 54.60, count: 4, category: "Transport" },
    { name: "Spotify", total: 19.98, count: 2, category: "Subscription" },
    { name: "Netflix", total: 15.99, count: 1, category: "Subscription" },
    { name: "Zara", total: 89.00, count: 1, category: "Shopping" },
    { name: "Nike", total: 129.00, count: 1, category: "Shopping" },
  ],
  subscriptions: [
    { name: "Spotify", amount: 9.99, frequency: "monthly" },
    { name: "Netflix", amount: 15.99, frequency: "monthly" },
    { name: "Apple iCloud", amount: 2.99, frequency: "monthly" },
    { name: "Gym Membership", amount: 45.00, frequency: "monthly" },
  ],
  clusters: [
    { label: "Comfort Zone", emoji: "🍔", description: "17 separate decisions", total: 280, count: 17 },
    { label: "Impulse Zone", emoji: "🛍️", description: "unplanned behavior spikes", total: 190, count: 8 },
    { label: "Silent Drain", emoji: "🔁", description: "repeated unnoticed spending", total: 45, count: 12 },
    { label: "Ritual Spending", emoji: "☕", description: "daily patterns you don't question", total: 54.60, count: 9 },
  ],
  distribution: [
    { category: "Food", percentage: 32, amount: 280 },
    { category: "Shopping", percentage: 28, amount: 245 },
    { category: "Coffee", percentage: 8, amount: 54.60 },
    { category: "Transport", percentage: 8, amount: 54.60 },
    { category: "Subscriptions", percentage: 10, amount: 73.97 },
    { category: "Health", percentage: 6, amount: 45 },
  ],
  consistency: [
    { merchant: "Starbucks", streak: 9, avgAmount: 6.07 },
    { merchant: "Uber Eats", streak: 10, avgAmount: 19.51 },
    { merchant: "Uber", streak: 4, avgAmount: 13.65 },
  ],
};
