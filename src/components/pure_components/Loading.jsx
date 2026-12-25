import { useEffect, useState } from 'react'
import loadingCube from './../../resources/images/loading_cube.gif'

const Loading = (props) => {
    let { messages } = props;

    if(!messages || !messages?.length === 0) {
        messages = ["Loading..."];
    }

    const [messageIndex, setMessageIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setMessageIndex(prevIndex => (prevIndex + 1) % messages.length);
        }, 5000);

        return () => clearInterval(interval);
    }, [messages.length]);

    return (
        <div className="dataCollect">
            <div className="data__loading w-full md:w-3/4 lg:w-1/2 pt-36 pb-28">
                <p className='text-4xl text-center text-white'>{messages[messageIndex]}</p>
                <div className="loading-cube flex justify-center mt-12">
                    <img className='w-auto md:w-1/2 lg:w-1/4' title='loading' src={loadingCube} alt="Loading..." />
                </div>
            </div>
        </div>
    )
}

export default Loading
