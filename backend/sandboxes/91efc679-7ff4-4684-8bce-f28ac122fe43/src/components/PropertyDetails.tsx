import React from 'react';
import { propertyData } from '../mockData';
import type { PropertyData, Review } from '../types';
import { StarIcon, WifiIcon, PoolIcon, ParkingIcon, PetIcon, KitchenIcon, AirConIcon } from '../icons';

interface PropertyDetailsProps {
  property: PropertyData;
}

const amenityIcons: Record<string, React.FC<{className: string}>> = {
  'Wifi': WifiIcon,
  'Pool': PoolIcon,
  'Free parking': ParkingIcon,
  'Pets allowed': PetIcon,
  'Kitchen': KitchenIcon,
  'Air conditioning': AirConIcon,
};

const ImageGallery: React.FC<{ images: string[] }> = ({ images }) => (
  <div className="grid grid-cols-2 md:grid-cols-4 gap-2 rounded-xl overflow-hidden h-96">
    <div className="col-span-2 row-span-2">
      <img src={images[0]} alt="Main property view" className="w-full h-full object-cover cursor-pointer hover:opacity-90 transition-opacity" />
    </div>
    {images.slice(1, 5).map((src, index) => (
      <div key={index} className={index > 1 ? 'hidden md:block' : ''}>
        <img src={src} alt={`Property view ${index + 2}`} className="w-full h-full object-cover cursor-pointer hover:opacity-90 transition-opacity" />
      </div>
    ))}
  </div>
);

const ReviewCard: React.FC<{ review: Review }> = ({ review }) => (
  <div className="space-y-3">
    <div className="flex items-center space-x-3">
      <img src={review.avatar} alt={review.author} className="h-12 w-12 rounded-full object-cover" />
      <div>
        <p className="font-semibold">{review.author}</p>
        <p className="text-sm text-gray-500">{review.date}</p>
      </div>
    </div>
    <p className="text-gray-700 leading-relaxed">
      {review.text.length > 150 ? `${review.text.substring(0, 150)}...` : review.text}
      {review.text.length > 150 && <button className="text-black font-semibold underline ml-1">Show more</button>}
    </p>
  </div>
);

export const PropertyDetails: React.FC<PropertyDetailsProps> = ({ property }) => {
  return (
    <div className="space-y-10">
      <section aria-labelledby="property-title">
        <h1 id="property-title" className="text-3xl font-bold">{property.name}</h1>
        <div className="flex items-center space-x-4 text-sm mt-2 text-gray-800">
          <div className="flex items-center">
            <StarIcon className="h-4 w-4 text-pink-500 mr-1" />
            <span className="font-semibold">{property.rating}</span>
            <span className="mx-1">·</span>
            <a href="#reviews" className="underline font-semibold">{property.reviewCount} reviews</a>
          </div>
          <span>·</span>
          {property.host.isSuperhost && <span className="font-semibold">Superhost</span>}
          {property.host.isSuperhost && <span>·</span>}
          <a href="#" className="underline font-semibold">{property.location}</a>
        </div>
      </section>

      <ImageGallery images={property.images} />

      <section aria-labelledby="property-info-heading" className="border-b border-gray-200 pb-8">
        <div className="flex justify-between items-start">
            <div>
                <h2 id="property-info-heading" className="text-2xl font-semibold">{property.type} hosted by {property.host.name}</h2>
                <p className="text-gray-600">
                    {property.specs.guests} guests · {property.specs.bedrooms} bedroom · {property.specs.beds} bed · {property.specs.baths} bath
                </p>
            </div>
            <img src={property.host.avatar} alt={property.host.name} className="h-14 w-14 rounded-full object-cover" />
        </div>
      </section>

      <section aria-labelledby="amenities-heading" className="border-b border-gray-200 pb-8">
        <h2 id="amenities-heading" className="text-2xl font-semibold mb-4">What this place offers</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
          {property.amenities.map(amenity => {
            const Icon = amenityIcons[amenity] || WifiIcon; // Fallback icon
            return (
              <div key={amenity} className="flex items-center space-x-3">
                <Icon className="h-6 w-6 text-gray-800" />
                <span>{amenity}</span>
              </div>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="reviews-heading" id="reviews">
        <h2 id="reviews-heading" className="text-2xl font-semibold mb-4 flex items-center">
            <StarIcon className="h-6 w-6 text-pink-500 mr-2" />
            {property.rating} · {property.reviewCount} reviews
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
          {property.reviews.map(review => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>
        <button className="mt-8 border border-black text-black font-semibold py-3 px-6 rounded-lg hover:bg-gray-100 transition-colors">Show all {property.reviewCount} reviews</button>
      </section>
    </div>
  );
};
