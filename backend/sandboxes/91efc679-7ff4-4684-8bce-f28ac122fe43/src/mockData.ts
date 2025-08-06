import type { PropertyData } from './types';

export const propertyData: PropertyData = {
  name: 'Boutique Hotel in the Heart of the City',
  type: 'Entire suite in boutique hotel',
  location: 'SoHo, New York, United States',
  rating: 4.92,
  reviewCount: 168,
  host: {
    name: 'The Lux Collective',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=100&q=80',
    isSuperhost: true,
  },
  specs: {
    guests: 2,
    bedrooms: 1,
    beds: 1,
    baths: 1,
  },
  images: [
    'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
    'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
    'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
    'https://images.unsplash.com/photo-1611892440504-42a792e24d32?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
    'https://images.unsplash.com/photo-1540541338287-41700207dee6?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
  ],
  description: 'Experience unparalleled luxury and comfort in our exclusive suite. Located in the vibrant heart of SoHo, you are just steps away from world-class shopping, dining, and art galleries. Our suite offers breathtaking city views, a plush king-sized bed, and a spa-like bathroom. Perfect for a romantic getaway or a lavish solo retreat.',
  amenities: [
    'Wifi',
    'Kitchen',
    'Air conditioning',
    'Pool',
    'Free parking',
    'Pets allowed',
  ],
  pricePerNight: 245,
  reviews: [
    {
      id: 1,
      author: 'Michael',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=100&q=80',
      date: 'March 2023',
      rating: 5,
      text: 'Absolutely stunning hotel. The attention to detail was impeccable and the staff were incredibly welcoming. The location is perfect for exploring the city. Will definitely be back!',
    },
    {
      id: 2,
      author: 'Sarah',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=100&q=80',
      date: 'February 2023',
      rating: 4,
      text: 'Great stay! The room was clean, modern, and had a fantastic view. The pool area is a real highlight. The only minor issue was the street noise at night, but that\'s expected in such a central location.',
    },
  ],
};
