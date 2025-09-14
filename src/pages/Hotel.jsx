import React, { useEffect, useState } from 'react';
import placeholderImage from '../assets/Heroscreen.jpg';
import { Link } from 'react-router-dom';
import axios from 'axios';

// Your Unsplash Access Key - ideally, store this in .env
const UNSPLASH_ACCESS_KEY = 'YOUR_UNSPLASH_ACCESS_KEY';

function Hotel({ trip }) {

  // State to store images for each hotel
  const [hotelImages, setHotelImages] = useState({});

  // Function to fetch hotel image from Unsplash
  const fetchHotelImage = async (hotelName, index) => {
    try {
      const response = await axios.get(`https://api.unsplash.com/search/photos`, {
        params: {
          query: hotelName,
          client_id:"go7c6-bjhNxiNW8U8VsH0kAgEFYzruP42WqdOp19zaE",
          per_page: 1
        }
      });

      const imageUrl = response.data.results[0]?.urls?.regular || placeholderImage;
      setHotelImages(prev => ({ ...prev, [index]: imageUrl }));
    } catch (error) {
      console.error('Error fetching image for', hotelName, error);
      setHotelImages(prev => ({ ...prev, [index]: placeholderImage })); // fallback to placeholder
    }
  };

  // Fetch images for all hotels when component loads
  useEffect(() => {
    if (trip?.hotel_options?.length) {
      trip.hotel_options.forEach((hotel, index) => {
        fetchHotelImage(hotel.hotel_name, index);
      });
    }
  }, [trip]);

  return (
    <div className='text-black flex flex-col justify-center items-center text-lg mt-10'>
      <div>
        <h2 className='text-3xl font-semibold'>Hotel Recommendations 🏨</h2>
      </div>

      <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 mt-3 items-center gap-3 justify-center'>
        {trip?.hotel_options?.length > 0 ? (
          trip.hotel_options.map((hotel, index) => (
            <Link
            key={index}
            to={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(hotel.hotel_name)}`}
            target='_blank'
            rel="noopener noreferrer"
           >
          
              <div className='w-[300px] h-fit hover:scale-105 transition-all cursor-pointer border-b-richblack-800 bg-slate-100 gap-4 flex flex-col shadow-lg hover:shadow-xl'>
                <img
                  src={hotelImages[index] || placeholderImage}
                  alt={hotel.hotel_name}
                  className='rounded-lg'
                />
                <div className='gap-2 flex flex-col'>
                  <h2 className='font-medium'>{hotel?.hotel_name}</h2>
                  <h2 className='font-medium text-gray-600'>📍{hotel?.hotel_address}</h2>
                  <h2 className='font-medium text-gray-800'>🏷️{hotel?.price_range}</h2>
                  <h2 className='font-medium text-gray-800'>⭐{hotel?.rating}</h2>
                </div>
              </div>
            </Link>
          ))
        ) : (
          <p>No hotel options available</p>
        )}
      </div>
    </div>
  );
}

export default Hotel;
