import { useEffect, useRef, useState } from 'react';

let mapsReady;
function loadMaps() {
    if (window.google?.maps) return Promise.resolve();
    if (!mapsReady) {
        mapsReady = new Promise((resolve, reject) => {
            const script = document.createElement('script');
            script.src = `https://maps.googleapis.com/maps/api/js?key=${process.env.REACT_APP_GOOGLE_MAPS_API_KEY}&libraries=places`;
            script.async = true;
            script.onload = resolve;
            script.onerror = () => { mapsReady = null; script.remove(); reject(new Error('Unable to load Google Maps.')); };
            document.head.appendChild(script);
        });
    }
    return mapsReady;
}

function MapComponent({ initialQuery }) {
    const container = useRef(null);
    const map = useRef(null);
    const [error, setError] = useState('');
    useEffect(() => {
        let active = true;
        setError('');
        if (!process.env.REACT_APP_GOOGLE_MAPS_API_KEY) {
            setError('Configure the Google Maps API key to display maps.');
            return;
        }
        loadMaps().then(() => {
            if (!active) return;
            // The browser Geocoder avoids calling the server-only REST endpoint.
            new window.google.maps.Geocoder().geocode({ address: initialQuery }, (results, status) => {
                if (!active) return;
                if (status !== 'OK' || !results?.length) {
                    setError('No map location found.');
                    return;
                }
                const center = results[0].geometry.location;
                if (!map.current) map.current = new window.google.maps.Map(container.current, { center, zoom: 12 });
                else map.current.setCenter(center);
            });
        }).catch(err => { if (active) setError(err.message); });
        return () => { active = false; };
    }, [initialQuery]);
    return <div>{error && <p role="alert">{error}</p>}<div ref={container} style={{ height: '500px', width: '99%' }} /></div>;
}
export default MapComponent;
