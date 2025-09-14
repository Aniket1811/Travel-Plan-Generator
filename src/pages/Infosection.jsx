import React, { useEffect, useState } from 'react';
import placeholderImage from '../assets/Heroscreen.jpg';
import { fetchUnsplashPhoto } from './service/GlobalApi';

function Infosection({ trip }) {
    const [placePhoto, setPlacePhoto] = useState(placeholderImage);

    useEffect(() => {
        if (trip?.trip_name) {
            fetchPhoto();
        }
    }, [trip]);

    const fetchPhoto = async () => {
        const photoUrl = await fetchUnsplashPhoto(trip.trip_name);
        if (photoUrl) {
            setPlacePhoto(photoUrl);  // Set image if found
        }
    };

    return (
        <div className='text-black flex flex-col bg bg-white justify-center items-center'>
            <img 
                src={placePhoto} 
                alt="Trip Location" 
                className='flex mx-auto border rounded-xl w-[600px] h-[340px] object-cover items-center justify-center' 
            />
            <div className='my-2'>
                <h2 className='text-4xl font-bold'>{trip?.trip_name}</h2>
                <div className='flex gap-5 mt-3'>
                    <p className='bg-gray-300 border rounded-2xl p-1 border-black'>budget: {trip?.budget || "moderate"}</p>
                    <p className='bg-gray-300 border rounded-2xl p-1 border-black'>{trip?.duration || "undefined"}</p>
                    <p className='bg-gray-300 border rounded-2xl p-1 border-black'>{trip?.location}</p>
                </div>
            </div>
        </div>
    );
}

export default Infosection;
