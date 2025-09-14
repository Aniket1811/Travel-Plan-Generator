import React, { useEffect, useState } from 'react';
import placeholderImage from '../assets/hp.jpg';
import { fetchUnsplashPhoto } from '../pages/service/GlobalApi';
import { Link } from 'react-router-dom';

const ActivityCard = ({ activity }) => {
  const [imageUrl, setImageUrl] = useState(placeholderImage);

  useEffect(() => {
    const fetchImage = async () => {
      const fetchedImage = await fetchUnsplashPhoto(activity.place_name);
      if (fetchedImage) {
        setImageUrl(fetchedImage);
      }
    };

    fetchImage();
  }, [activity.place_name]);

  return (
    <div className="activity-card p-3 bg-white rounded-lg shadow-sm mb-4">
         <Link
                  
                   to={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(activity.place_name)}`}
                   target='_blank'
                   rel="noopener noreferrer"
             >
              <script type="module" src="https://unpkg.com/@splinetool/viewer@1.9.72/build/spline-viewer.js"></script>
              <spline-viewer url="https://prod.spline.design/2wFoPxqT6l-yOZ6t/scene.splinecode"></spline-viewer>
      <img src={imageUrl} alt={activity.place_name} className="w-full h-40 object-cover rounded-md mb-2" />
      <h4 className="font-semibold text-lg">{activity.place_name}</h4>
      <p className="text-sm text-gray-600">{activity.place}</p>
      <p className="text-sm text-gray-800">{activity.details}</p>
      <p className="text-sm text-gray-800">Ticket price: {activity.ticket_pricing}</p>
      <div className="flex items-center mt-2">
        <span className="text-yellow-500">★</span>
        <span className="ml-1">{activity.rating}</span>
      </div>
      </Link>
    </div>
  );
};

const Card = ({ day, dayPlan }) => {
  return (
    <div className="card p-4 bg-cyan-100 rounded-lg shadow-lg mb-4">
      <h2 className="text-xl font-bold mb-2">{day}</h2>
      <h3 className="text-lg text-gray-700">{dayPlan.theme}</h3>

      <div className="activities mt-4">
        {dayPlan.activities?.length > 0 ? (
          dayPlan.activities.map((activity, index) => (
            <ActivityCard key={index} activity={activity} />
          ))
        ) : (
          <p>No activities planned for this day.</p>
        )}
      </div>
    </div>
  );
};

export default Card;
