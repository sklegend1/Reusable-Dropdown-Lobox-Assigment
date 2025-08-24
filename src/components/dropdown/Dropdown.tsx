import { useState } from "react";
import type { Option } from "./types";
import "./Dropdown.scss";



const Dropdown = (props : {defaultOptions:Option[]}) => {
    const [options, setOptions] = useState<Option[]>(props.defaultOptions);
    const [tempOption, setTempOption] = useState<Option>();
    const [selectedOption, setSelectedOption] = useState<Option >(options[0]);

    // Function to handle adding a new option
    const addOption = (e:React.ChangeEvent<HTMLInputElement>) => {
        const newOption: Option = {
            id: options.length + 1, // Simple ID generation
            label: e.target.value, // Use the input value as the label
            value: e.target.value // Use the input value as the value
            
        };
        setTempOption(newOption); // Update the temporary option state
    };

    // Function to handle selecting an option
    const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const selectedValue = e.target.value;
        const selected = options.find(option => option.value === selectedValue);
        if (!selected) return;
        setSelectedOption(selected);
    };

    return (
        <div >
            <div >
                <input type="text" placeholder="Add more ..." className="option-input" 
                onChange={(e)=>{addOption(e)}} 
                onKeyUp={(e) => {
                    if (e.key === 'Enter' && tempOption) {
                        setOptions([...options, tempOption]); // Add the new option to the list
                        setTempOption(undefined); // Clear the temporary option
                        e.currentTarget.value = ''; // Clear the input field
                        alert(`New option added: ${tempOption.label}`); // Alert the user
                    }
                }}
                />
            </div>

            <select className="dropdown" onChange={handleSelectChange} defaultValue={options[0].value} >
                {options.map((option) => (
                    <option key={option.id} value={option.value}  >
                         {option.label}
                    </option>
                ))}
            </select>
            <h3 className="selected-preview">Selected : {selectedOption?.label}</h3>
        </div>
    );
}

export default Dropdown;