export interface LocationPreset {
  id: string;
  labelBn: string;
  labelEn: string;
  timezone: string;
}

export const LOCATION_PRESETS: LocationPreset[] = [
  {
    id: 'kolkata',
    labelBn: 'কলকাতা, পশ্চিমবঙ্গ, ভারত',
    labelEn: 'Kolkata, West Bengal, India',
    timezone: 'Asia/Kolkata',
  },
  {
    id: 'dhaka',
    labelBn: 'ঢাকা, বাংলাদেশ',
    labelEn: 'Dhaka, Bangladesh',
    timezone: 'Asia/Dhaka',
  },
  {
    id: 'delhi',
    labelBn: 'নতুন দিল্লি, ভারত',
    labelEn: 'New Delhi, India',
    timezone: 'Asia/Kolkata',
  },
  {
    id: 'mumbai',
    labelBn: 'মুম্বাই, মহারাষ্ট্র, ভারত',
    labelEn: 'Mumbai, Maharashtra, India',
    timezone: 'Asia/Kolkata',
  },
  {
    id: 'bengaluru',
    labelBn: 'বেঙ্গালুরু, কর্ণাটক, ভারত',
    labelEn: 'Bengaluru, Karnataka, India',
    timezone: 'Asia/Kolkata',
  },
  {
    id: 'london',
    labelBn: 'লন্ডন, যুক্তরাজ্য',
    labelEn: 'London, United Kingdom',
    timezone: 'Europe/London',
  },
  {
    id: 'new_york',
    labelBn: 'নিউ ইয়র্ক, যুক্তরাষ্ট্র',
    labelEn: 'New York, United States',
    timezone: 'America/New_York',
  },
  {
    id: 'singapore',
    labelBn: 'সিঙ্গাপুর',
    labelEn: 'Singapore',
    timezone: 'Asia/Singapore',
  },
];

export const COMMON_TIMEZONES: string[] = [
  'Asia/Kolkata',
  'Asia/Dhaka',
  'Asia/Singapore',
  'Asia/Dubai',
  'Europe/London',
  'Europe/Berlin',
  'America/New_York',
  'America/Chicago',
  'America/Los_Angeles',
  'Australia/Sydney',
  'UTC',
];
