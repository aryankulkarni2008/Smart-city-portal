import React from 'react';
import { MapPin } from 'lucide-react';
import { HOTEL_AREA_GROUPS } from '../data/hotels';
import ListingCard from './ListingCard';

export default function HotelListGrouped({ hotels, onDirections }) {
  return (
    <div className="space-y-8">
      {HOTEL_AREA_GROUPS.map((group) => {
        const groupHotels = hotels.filter((h) => h.area === group);
        if (groupHotels.length === 0) return null;

        return (
          <div key={group}>
            <div className="mb-4 flex items-center gap-2 border-b border-line pb-2">
              <MapPin className="h-5 w-5 text-brand-primary" aria-hidden="true" />
              <h4 className="text-lg font-bold text-text-heading">{group}</h4>
              <span className="rounded-full bg-surface-pale px-2.5 py-0.5 text-xs font-semibold text-brand-dark">
                {groupHotels.length}
              </span>
            </div>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {groupHotels.map((hotel) => (
                <ListingCard
                  key={hotel.id}
                  item={hotel}
                  categoryId="hotels"
                  onDirections={onDirections}
                />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
