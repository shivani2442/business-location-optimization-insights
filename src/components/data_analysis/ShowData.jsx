import { API_BASE_URL } from '../../config/Api';
import React, { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router'

import './../../stylesheets/location.css'
import LocationCard from './LocationCard'
import Loading from '../pure_components/Loading'

const ShowData = () => {
    const [placesData, setPlacesData] = useState(null)
    const [loading, setLoading] = useState(true)

    const navigate = useNavigate()


    useEffect(() => {
        const urlParams = new URLSearchParams(window.location.search);
        const typeRestParam = urlParams.get('typeRest');
        const locationsParam = urlParams.get('locations');

        if(!typeRestParam) {
            toast('Select the type of restaurant', {icon: '⚠️'});
            return navigate('/collect-data')
        }
        if(!locationsParam) {
            toast('Select atleast one location', {icon: '⚠️'});
            return navigate('/collect-data')
        }

        const fetchData = async () => {
            setLoading(true);

            const requestOptions = {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    target_restaurant_type: typeRestParam,
                    locations: locationsParam.split(" ")
                }),
            };

            try {
                const response = await fetch(
                    `${API_BASE_URL}/api/v1/get-locations/`,
                    requestOptions
                );

                const data = await response.json();

                console.log(data)

                if (!response.ok) {
                    toast.error(data.message)
                    navigate('/collect-data')
                    return
                }

                toast.success(data.message)

                setPlacesData(data.data)

                setLoading(false)
            } catch (error) {
                toast.error(error.message)
                navigate('/collect-data')
            }
        };

        fetchData();
    }, [navigate]);

    if (loading) {
        const loadingMessages = [
            "Fetching insights based on your chosen Cuisine and Location",
            "Collecting restaurants",
            "Analyzing restaurant locations",
            "Filtering out unnecessary restaurants",
            "Selecting the best locations",
            "Gathering local restaurant data",
            "Scouring the neighbourhood",
            "Calculating the ideal dining destinations",
            "Exploring nearby dining options",
        ]

        return (
            <Loading messages={loadingMessages} />
        )
    }

    return (
        <div className='mt-28'>
            <p className='text-4xl text-center'>
                Top recommended locations
            </p>
            <div className='flex flex-wrap justify-center align-center text-gray-600'>
                <div className='flex flex-wrap w-11/12'>
                    <div className='w-full flex flex-wrap justify-evenly gap-8 mt-8 mb-14'>
                        {
                            placesData?.littleCompetitiveAreas?.map((area, idx) => {
                                const areaName = area.Neighborhood.split(",");
                                if (!areaName || !area.Latitude || !area.Longitude) return <></>
                                return (
                                    <LocationCard key={idx} idx={idx} Neighborhood={area.Neighborhood} Latitude={area.Latitude} Longitude={area.Longitude} areaName={areaName} venues={area.venues} />
                                )
                            })
                        }
                    </div>

                </div>

                <div className='flex flex-wrap w-11/12 mt-14'>
                    <p className='w-full text-4xl text-center'>
                        Locations with less competition
                    </p>

                    <div className='w-full flex flex-wrap justify-center gap-4 mt-8 mb-14'>
                        {
                            placesData?.leastCompetitiveAreas?.map((area, idx) => {
                                const areaName = area.Neighborhood.split(",");
                                if (!areaName) return <></>

                                return (
                                    <div key={idx} className='location-cards flex flex-wrap p-5 rounded-2xl bg-gray-200'>
                                        <div className='w-full'>
                                            <iframe
                                                title={area.Neighborhood}
                                                width="100%"
                                                height="300"
                                                src={`https://www.google.com/maps/embed/v1/place?key=${process.env.REACT_APP_GOOGLE_MAPS_API_KEY}&q=${area.Latitude},${area.Longitude}`}
                                            />
                                        </div>
                                        <div className='w-full mt-4 tracking-wide font-normal'>
                                            <p className='text-2xl'>{areaName[0]}</p>
                                            <p>{areaName[1]}</p>
                                        </div>
                                    </div>
                                )
                            })
                        }
                    </div>

                </div>
            </div>
        </div>
    )
}

export default ShowData
