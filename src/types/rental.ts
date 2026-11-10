export interface Lender {
  name: string;
  avatar: string;
  rating: number;
  reviewsCount: number;
  department: string;
  hostel: string;
  verified: boolean;
  responseTime: string;
}

export interface RentalProduct {
  id: string;
  title: string;
  category: 'Study & Tech' | 'Hostel Kitchen' | 'Room Living' | 'Lab & Stationeries' | 'Travel & Essentials';
  tagline: string;
  description: string;
  dailyPrice: number;
  weeklyPrice: number;
  monthlyPrice: number;
  retailPrice: number;
  securityDeposit: number;
  image: string;
  campus: string;
  hostelBlock: string;
  availability: 'Available Today' | 'Available in 2 hrs' | 'Reserved until tomorrow';
  isPopular?: boolean;
  rating: number;
  lender: Lender;
  specs: string[];
}

export interface RoomBundle {
  id: string;
  title: string;
  tagline: string;
  monthlyPrice: number;
  buyNewPrice: number;
  savedPercentage: number;
  colorScheme: string;
  items: string[];
  description: string;
  iconName: string;
}

export interface LiveNotification {
  id: string;
  text: string;
  type: 'rental' | 'savings' | 'new_item';
  campus: string;
  timeAgo: string;
}

export interface ActiveBooking {
  id: string;
  product: RentalProduct;
  durationDays: number;
  startDate: string;
  totalPrice: number;
  deposit: number;
  pickupLocation: string;
  status: 'Confirmed' | 'Ready for Handshake' | 'Active';
}
