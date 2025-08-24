import { useState } from "react";
import type { Option } from "./types";
import "./DropdownUl.scss";

const DropdownUl = (props: { defaultOptions: Option[] }) => {
  const [options, setOptions] = useState<Option[]>(props.defaultOptions);
  const [selectedOption, setSelectedOption] = useState<Option>(options[0]);
  const [tempOption, setTempOption] = useState<Option>();
  const [isOpen, setIsOpen] = useState(false);

  const handleSelect = (option: Option) => {
    setSelectedOption(option);
    setIsOpen(false);
  };

  // Function to handle adding a new option
  const addOption = (e:React.ChangeEvent<HTMLInputElement>) => {
    const newOption: Option = {
        id: options.length + 1, // Simple ID generation
        label: e.target.value, // Use the input value as the label
        value: e.target.value // Use the input value as the value
        
    };
    setTempOption(newOption); // Update the temporary option state
};

  return (
    <div className="dropdown-container">

        {/* Input for adding new options */}
        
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
      {/* Main Button */}
      <div
        className="dropdown-selected"
        onClick={() => setIsOpen(!isOpen)}
        tabIndex={0}
      >
        {selectedOption.label}
        <span className={`arrow ${isOpen ? "up" : "down"}`} />
      </div>

      {/* Items List */}
      {isOpen && (
        <ul className="dropdown-list">
          {options.map((option) => (
            <li
              key={option.id}
              className={`dropdown-item ${
                selectedOption.value === option.value ? "selected" : ""
              }`}
              onClick={() => handleSelect(option)}
            >
              <span>{option.label}</span>
              {selectedOption.value === option.value && (
                <span className="check">✔</span>
              )}
            </li>
          ))}
        </ul>
      )}
      <h3 className="selected-preview">Selected : {selectedOption?.label}</h3>
    </div>
  );
};

export default DropdownUl;
