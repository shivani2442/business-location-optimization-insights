// import { useEffect } from "react";

import './../../stylesheets/home.css'

import { Link } from "react-router-dom";

const Home = (props) => {

    // useEffect(() => {
    //     props.setOnPage(1)
    // }, [props])

    return (
        <>
            <div id="home">
                <div className="home__bg">
                    <div className="dark__overlay"></div>
                    <div className="home__content flex flex-wrap gap-10">
                        <p className="text-2xl w-full">Starting a business?</p>
                        <Link onClick={()=>props.setOnPage(5)} to="collect-data" className="flex justify-center w-full">
                            <button className=" home__start-btn">Find Ideal Location</button>
                        </Link>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Home
