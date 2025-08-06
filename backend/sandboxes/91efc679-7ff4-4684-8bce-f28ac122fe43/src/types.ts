export interface Review {
  id: number;
  author: string;
  avatar: string;
  date: string;
  rating: number;
  text: string;
}

export interface PropertyData {
  name: string;
  type: string;
  location: string;
  rating: number;
  reviewCount: number;
  host: {
    name: string;
    avatar: string;
    isSuperhost: boolean;
  };
  specs: {
    guests: number;
    bedrooms: number;
    beds: number;
    baths: number;
  };
  images: string[];
  description: string;
  amenities: string[];
  pricePerNight: number;
  reviews: Review[];
}

export interface Guests {
  adults: number;
  children: number;
  infants: number;
}
