export const APP_NAME = 'Travetic';
export const APP_DOMAIN = 'travetic.com';
export const DEFAULT_CURRENCY = 'INR';
export const DEFAULT_STATE = 'Himachal Pradesh';

export const LEAD_STAGES = [
  { value: 'new', label: 'New', color: 'bg-blue-500/10 text-blue-600 border-blue-500/20' },
  { value: 'contacted', label: 'Contacted', color: 'bg-yellow-500/10 text-yellow-600 border-yellow-500/20' },
  { value: 'qualified', label: 'Qualified', color: 'bg-purple-500/10 text-purple-600 border-purple-500/20' },
  { value: 'quoted', label: 'Quoted', color: 'bg-indigo-500/10 text-indigo-600 border-indigo-500/20' },
  { value: 'won', label: 'Won', color: 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20' },
  { value: 'lost', label: 'Lost', color: 'bg-rose-500/10 text-rose-600 border-rose-500/20' },
] as const;

export const BOOKING_STATUSES = [
  { value: 'draft', label: 'Draft', color: 'bg-slate-500/10 text-slate-600 border-slate-500/20' },
  { value: 'pending', label: 'Pending', color: 'bg-amber-500/10 text-amber-600 border-amber-500/20' },
  { value: 'confirmed', label: 'Confirmed', color: 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20' },
  { value: 'in_progress', label: 'In Progress', color: 'bg-blue-500/10 text-blue-600 border-blue-500/20' },
  { value: 'completed', label: 'Completed', color: 'bg-teal-500/10 text-teal-600 border-teal-500/20' },
  { value: 'cancelled', label: 'Cancelled', color: 'bg-rose-500/10 text-rose-600 border-rose-500/20' },
] as const;

export const SUPPLIER_CATEGORIES = [
  { value: 'hotel', label: 'Hotel & Resort' },
  { value: 'homestay', label: 'Authentic Homestay' },
  { value: 'taxi_operator', label: 'Taxi & Transport Operator' },
  { value: 'activity_provider', label: 'Adventure & Activities' },
  { value: 'local_guide', label: 'Local Certified Guide' },
  { value: 'restaurant', label: 'Restaurant & Dhaba' },
  { value: 'other', label: 'Other Vendor' },
] as const;

export const PAYMENT_METHODS = [
  { value: 'upi', label: 'UPI (GPay / PhonePe / Paytm)' },
  { value: 'bank_transfer', label: 'NEFT / RTGS / IMPS' },
  { value: 'credit_card', label: 'Credit / Debit Card' },
  { value: 'cash', label: 'Cash' },
  { value: 'cheque', label: 'Cheque' },
  { value: 'other', label: 'Other' },
] as const;

export const HIMACHAL_DESTINATIONS = [
  'Manali & Solang Valley',
  'Shimla & Kufri',
  'Dharamshala & McLeod Ganj',
  'Karsog Valley',
  'Spiti Valley',
  'Jibhi & Tirthan Valley',
  'Mandi & Prashar Lake',
  'Dalhousie & Khajjiar',
  'Kasol & Parvati Valley',
  'Kinnaur (Kalpa & Sangla)',
] as const;
