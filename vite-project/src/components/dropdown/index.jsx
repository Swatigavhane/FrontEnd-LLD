import React, { useEffect, useRef, useState } from 'react';
import "./index.css";

export const Option = ({ classname, children, onClick, item, ...rest }) => <div className={`option ${classname}`} onClick={() => onClick(item)} {...rest}>{children}</div>

export function Select({ options, defaultOption, value, onSelect, ...rest }) {

    const [isOpen, setOpen] = useState(false);
    const [inputValue, setInputValue] = useState(value.label || "");
    const [filteredList , setFilteredList] = useState(options);
    const selectWrapperRef = useRef(null);

    const closeDropDown = () => {
        setOpen(prev => !prev);
    }

    const handleOptionChange = (e) => {
        closeDropDown();
    }

    useEffect(() => {
        function handleBackDropClick(e) {
            if (selectWrapperRef.current.contains(e.target) || e.target == selectWrapperRef.current) {
                return;
            }
            closeDropDown();
        }

        window.addEventListener('click', handleBackDropClick)
        return () => {
            window.removeEventListener('click', handleBackDropClick);
        }
    }, [])

    useEffect(() => {
        setInputValue(value.label)
    },[value])

    const handleChange = (e) => {
        setInputValue(e.target.value);
    }

    const handleSearch = (e) => {
        if(e.key == "Enter") {
            const searchStr = e.target.value.toLowerCase();
            const temp = options.filter(item => searchStr ==  item.label.toLowerCase() || searchStr.startsWith(item.label.substr(0,4)))
            console.log({temp})
            setFilteredList([...temp])
        }
    }
    return <div ref={selectWrapperRef} className='select-wrapper' onClick={handleOptionChange} >
        <div className='input'>
            <input value={inputValue} onChange={handleChange} onKeyDown={handleSearch}></input>
            <span className='icon'>
                {
                    isOpen ? "🔻" : "^"
                }
            </span>
        </div>
        {
                isOpen && <div className='options' >
            {
                filteredList.length ? filteredList.map(item => <Option 
                    key={item.value} 
                    id={item.value} 
                    onClick={onSelect} 
                    className={value.value == item.value ? 'selected' : ''}
                    item={item}
                    >{item.label}</Option>) : <div className='option'>NA</div>
            }
        </div>
        }
    </div>
}   