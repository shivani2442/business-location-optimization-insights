import { API_BASE_URL } from '../../config/Api';
import { faCaretRight, faLocationArrow } from "@fortawesome/free-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { useState } from "react"
import toast from "react-hot-toast"
import ReviewAnalysis from "./ReviewAnalysis"

const LocationCard = (props) => {
    const [locationAnalysis, setLocationAnalysis] = useState([])
    const [loading, setLoading] = useState(false)

    const getLocationAnalysis = async () => {
        setLoading(true)

        const requestOptions = {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                venues: props.venues
            }),
        };

        try {
            const response = await fetch(
                `${API_BASE_URL}/api/v1/get-analysis/`,
                requestOptions
            );

            const data = await response.json();

            setLoading(false)

            if (!response.ok) {
                toast.error(data?.message)
                setLocationAnalysis([])
                return
            }

            toast.success(data.message)
            setLocationAnalysis(data.data)
        } catch (error) {
            toast.error(error.message)

            setLocationAnalysis([])
            setLoading(false)
        }
    }

    return (
        <div key={props.idx} className={`location-cards ${(!locationAnalysis || !locationAnalysis.length) ? '' : 'location-cards-max'} flex flex-wrap rounded-2xl bg-gray-200 overflow-hidden`}>
            <div className="w-full h-full flex flex-wrap pb-2">
                <div className={`w-full ${(!locationAnalysis || !locationAnalysis.length) ? 'md:w-full' : 'md:w-1/2  h-1/2 md:h-full'}`}>
                    <div className='w-full'>
                        <iframe
                            title={props.Neighborhood}
                            width="100%"
                            height="300"
                            src={`https://www.google.com/maps/embed/v1/place?key=${process.env.REACT_APP_GOOGLE_MAPS_API_KEY}&q=${props.Latitude},${props.Longitude}`}
                        />
                    </div>
                    <div className='w-full flex flex-wrap mt-4 px-5 tracking-wide font-normal'>
                        <div className='w-1/2'>
                            <p className='text-2xl'>{props.areaName[0]}</p>
                            <p>{props.areaName[1]}</p>
                        </div>
                        <div className="w-1/2 flex items-center justify-end">
                            <a href={`https://maps.google.com/maps?q=${props.Latitude},${props.Longitude}&hl=en;z=14&amp;output=embed`} target='_blank' rel='noreferrer'>
                                <FontAwesomeIcon className="text-xl" icon={faLocationArrow} />
                            </a>
                        </div>
                    </div>
                    <hr className='w-11/12 mx-auto bg-gray-300 my-4 h-0.5' />
                    <div className='w-full px-5'>
                        <p className='text-xl pb-2'>Top Competitors in the area:</p>
                        <ul className=''>
                            {
                                props.venues?.map((venue, index) => {
                                    const name = venue.name
                                    if (!name) return <></>

                                    return <li key={index} className='underline m-2 ml-5 text-sm text-blue-400 list-disc'><a href={`https://maps.google.com/maps/place?q=${name},${props.Neighborhood}&hl=en;z=14&amp;output=embed`} target='_blank' rel='noreferrer'>{name}</a></li>
                                })
                            }
                        </ul>
                    </div>
                </div>
                <div className={`w-full ${(!locationAnalysis || !locationAnalysis.length) ? 'md:w-full' : 'md:w-1/2 h-1/2 md:h-full'}`}>
                    {
                        (!locationAnalysis || !locationAnalysis.length) && !loading
                            ? <p className='text-sm cursor-pointer flex items-center justify-center' onClick={getLocationAnalysis}>Get Location Analysis <FontAwesomeIcon icon={faCaretRight} /></p>
                            : !!loading
                                ? <p className="text-sm flex items-center justify-center">Loading...</p>
                                : <ReviewAnalysis reviewAnalysis={locationAnalysis} />
                    }
                </div>
            </div>
        </div>
    )
}

export default LocationCard
