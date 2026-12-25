import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faX } from '@fortawesome/free-solid-svg-icons';

function MultiSelect({ selectedValues, setSelectedValues, options }) {
    const toggleOption = (value) => {
        if (value === options[0].label) return;

        if (selectedValues.includes(value)) {
            setSelectedValues(selectedValues.filter((val) => val !== value));
        } else {
            setSelectedValues([...selectedValues, value]);
        }
    };


    const renderOptions = (option, idx) => {
        return (
            <option
                key={idx}
                className={`${selectedValues.includes(option.label) ? 'bg-gray-300' : ''} text-gray-950 rounded`}
                value={option.label}
                disabled={option?.default}
            >
                {option.label}
            </option>
        );

    };

    return (
        <div className='w-5/6 flex flex-wrap'>
            {
                selectedValues?.length ?
                    <div className='w-full flex flex-wrap gap-2 mb-2'>
                        {
                            selectedValues.map((option, idx) => {
                                return (
                                    <div
                                        key={idx}
                                        className='bg-gray-200 text-gray-800 rounded flex justify-center items-center overflow-hidden'
                                    >
                                        <p className='p-1'>
                                            {option}
                                        </p>
                                        <div onClick={() => toggleOption(option)} className='hover:bg-gray-300 cursor-pointer p-1'>
                                            <FontAwesomeIcon className='w-1/2 text-gray-600' icon={faX} />
                                        </div>
                                    </div>
                                )
                            })
                        }
                    </div>
                    : <></>
            }
            <select
                className='w-full text-gray-950 bg-gray-200 rounded-2xl p-2'
                value={options[0].label}
                onChange={(e) => toggleOption(e.target.value)}
            >
                {options.map((option, idx) => renderOptions(option, idx))}
            </select>
        </div>
    );
}


export default MultiSelect
