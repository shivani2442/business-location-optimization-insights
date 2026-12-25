import { useEffect, useState } from 'react'
import './../../stylesheets/data.css'

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBook, faCutlery, faPills, faShoppingCart, faUmbrellaBeach } from '@fortawesome/free-solid-svg-icons'

import { useNavigate } from 'react-router-dom'

import MultiSelect from '../utils/MutliSelect'
import toast from 'react-hot-toast'

const DataCollection = (props) => {
    useEffect(() => {
        props.setOnPage(5)
    }, [props])

    const navigate = useNavigate()

    const [businessType, setBusinessType] = useState("")

    const [typeRest, setTypeRest] = useState("");
    const [budget, setBudget] = useState("");
    const [selectedLocations, setSelectedLocations] = useState([]);

    const handleTypeRestChange = (e) => {
        setTypeRest(e.target.value);
    };

    const handleBudgetChange = (e) => {
        setBudget(e.target.value);
    };

    const handleContinueButton = (e) => {
        e.preventDefault()

        if(!typeRest) {
            toast("Select a type of restaurant", {icon: '⚠️'})
            return
        }

        if(!budget) {
            toast("Choose a budget", {icon: '⚠️'})
            return
        }

        if(!selectedLocations || selectedLocations?.length === 0) {
            toast("Select atleast one location", {icon: '⚠️'})
            return
        }

        const params = new URLSearchParams({ typeRest, budget, locations: selectedLocations.join(" ") });
        const createUrl = `/get-location?${params.toString()}`

        navigate(createUrl)

    }

    const options = [
        {
            label: 'Select locations',
            default: true
        },
        {
            label: 'Juhu',
        },
        {
            label: 'Vile_Parle',
        },
        {
            label: 'Andheri',
        },
        {
            label: 'Jogeswari',
        },
        {
            label: 'Goregaon',
        },
        {
            label: 'Malad',
        },
        {
            label: 'Borivali',
        }
    ];

    return (
        <div className='dataCollect mt-16'>
            <div className="collection-card mt-36 mb-28 flex flex-wrap items-center justify-center gap-4">
                {
                    !businessType?.length ?
                        <>
                            <div className="flex flex-wrap justify-center w-full">
                                <p className='text-2xl'>Type of Business</p>
                            </div>
                            <div className="data__list flex flex-wrap justify-center w-full gap-6">
                                <p onClick={() => setBusinessType("restaurant")} className="flex flex-wrap justify-center gap-2 cursor-pointer w-2/5 items-center">
                                    <FontAwesomeIcon icon={faCutlery} />
                                    restaurant
                                </p>
                                <p className="flex flex-wrap justify-center gap-2 cursor-pointer w-2/5 items-center">
                                    <FontAwesomeIcon icon={faBook} />
                                    library
                                </p>
                                <p className="flex flex-wrap justify-center gap-2 cursor-pointer w-2/5 items-center">
                                    <FontAwesomeIcon icon={faPills} />
                                    pharmacy
                                </p>
                                <p className="flex flex-wrap justify-center gap-2 cursor-pointer w-2/5 items-center">
                                    <FontAwesomeIcon icon={faShoppingCart} />
                                    grocery
                                </p>
                                <p className="flex flex-wrap justify-center gap-2 cursor-pointer w-2/5 items-center">
                                    <FontAwesomeIcon icon={faUmbrellaBeach} />
                                    resort
                                </p>
                            </div>
                        </>
                        : <>
                            <form className='data__form flex flex-wrap gap-8 align-center justify-center' action="">
                                <select className='w-5/6' name="type_rest" value={typeRest} onChange={handleTypeRestChange} id="">
                                    <option value="">Type of restaurant?</option>
                                    <option value="Restaurant">Restaurant</option>
                                    <option value="Diner">Diner</option>
                                    <option value="Bar/Pub">Bar/Pub</option>
                                    <option value="Café">Café</option>
                                    <option value="Pizzeria">Pizzeria</option>
                                    <option value="Punjabi Restaurant">Punjabi Restaurant</option>
                                    <option value="Indian Restaurant">Indian Restaurant</option>
                                    <option value="Fast Food Restaurant">Fast Food Restaurant</option>
                                    <option value="Bakery">Bakery</option>
                                    <option value="Food Court">Food Court</option>
                                    <option value="Vegan and Vegetarian Restaurant">Vegan and Vegetarian Restaurant</option>
                                    <option value="Dessert Shop">Dessert Shop</option>
                                    <option value="Italian Restaurant">Italian Restaurant</option>
                                    <option value="Ice Cream Parlor">Ice Cream Parlor</option>
                                    <option value="Chinese Restaurant">Chinese Restaurant</option>
                                    <option value="Fried Chicken Joint">Fried Chicken Joint</option>
                                    <option value="South Indian Restaurant">South Indian Restaurant</option>
                                    <option value="Seafood Restaurant">Seafood Restaurant</option>
                                    <option value="Dim Sum Restaurant">Dim Sum Restaurant</option>
                                    <option value="Juice Bar">Juice Bar</option>
                                    <option value="Mediterranean Restaurant">Mediterranean Restaurant</option>
                                    <option value="Bistro">Bistro</option>
                                    <option value="Comfort Food Restaurant">Comfort Food Restaurant</option>
                                    <option value="Coffee Shop">Coffee Shop</option>
                                    <option value="Asian Restaurant">Asian Restaurant</option>
                                    <option value="Spanish Restaurant">Spanish Restaurant</option>
                                    <option value="Mughlai Restaurant">Mughlai Restaurant</option>
                                    <option value="Sandwich Spot">Sandwich Spot</option>
                                    <option value="Falafel Restaurant">Falafel Restaurant</option>
                                    <option value="American Restaurant">American Restaurant</option>
                                    <option value="BBQ Joint">BBQ Joint</option>
                                    <option value="Snack Place">Snack Place</option>
                                    <option value="Maharashtrian Restaurant">Maharashtrian Restaurant</option>
                                    <option value="Bagel Shop">Bagel Shop</option>
                                    <option value="Food Truck">Food Truck</option>
                                    <option value="Tea Room">Tea Room</option>
                                    <option value="Modern European Restaurant">Modern European Restaurant</option>
                                    <option value="Bengali Restaurant">Bengali Restaurant</option>
                                    <option value="Cosmetics Store">Cosmetics Store</option>
                                    <option value="Mexican Restaurant">Mexican Restaurant</option>
                                    <option value="North Indian Restaurant">North Indian Restaurant</option>
                                    <option value="Gastropub">Gastropub</option>
                                    <option value="Creperie">Creperie</option>
                                    <option value="Steakhouse">Steakhouse</option>
                                    <option value="Breakfast Spot">Breakfast Spot</option>
                                    <option value="New American Restaurant">New American Restaurant</option>
                                    <option value="Cafeteria">Cafeteria</option>
                                    <option value="Afghan Restaurant">Afghan Restaurant</option>
                                    <option value="Burger Joint">Burger Joint</option>
                                    <option value="Australian Restaurant">Australian Restaurant</option>
                                </select>

                                <select className='w-5/6' name="budget" value={budget} onChange={handleBudgetChange} id="">
                                    <option defaultValue value="">Choose Budget</option>
                                    <option value="<5cr"> &lt; 5Cr</option>
                                    <option value="5_10Cr">5Cr - 10Cr</option>
                                    <option value="10_15Cr">10Cr - 15Cr</option>
                                    <option value="15_20Cr">15Cr - 20Cr</option>
                                    <option value=">20Cr">&gt; 20Cr</option>
                                </select>

                                <MultiSelect options={options} selectedValues={selectedLocations} setSelectedValues={setSelectedLocations} />
                            </form>
                            <button onClick={handleContinueButton} className='application-button'>Continue</button>
                        </>
                }
            </div>
        </div>
    )
}

export default DataCollection
