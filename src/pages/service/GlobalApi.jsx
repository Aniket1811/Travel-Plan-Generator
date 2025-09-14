import axios from "axios"

const Base_URL = "https://maps.googleapis.com/maps/api/place/textsearch/output?parameters"

const config ={
    headers:{
        'Content-Type':'application/json',
        'X-Goog-Api-Key': "AIzaSyAJNMOFgi-cg9He2flax0Ydc-RdcymATPs",
        'X-Goog-FieldMask':[
            ' places.photos',
            'places.displayName',
            'places.id'
        ]
    }
}

export const GetPlaceDetails =(data)=> axios.post(Base_URL, data , config)



const UNSPLASH_ACCESS_KEY = 'go7c6-bjhNxiNW8U8VsH0kAgEFYzruP42WqdOp19zaE';  // Replace with your Unsplash API key

export const fetchUnsplashPhoto = async (placeName) => {
    try {
        const response = await axios.get(`https://api.unsplash.com/search/photos`, {
            params: {
                query: placeName,
                per_page: 1,
            },
            headers: {
                Authorization: `Client-ID go7c6-bjhNxiNW8U8VsH0kAgEFYzruP42WqdOp19zaE`
            }
        });

        if (response.data.results.length > 0) {
            return response.data.results[0].urls.regular;  // Return the first photo URL
        } else {
            return null;  // No photos found
        }
    } catch (error) {
        console.error("Failed to fetch Unsplash photo:", error);
        return null;
    }
};
