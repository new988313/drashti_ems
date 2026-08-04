import React, { useState } from 'react';
import * as FaIcons from 'react-icons/fa';
import * as MdIcons from 'react-icons/md';
import * as GiIcons from 'react-icons/gi';
// import * as AiIcons from 'react-icons/ai';
// import * as BiIcons from "react-icons/bi";
// import * as RiIcons from "react-icons/ri";
// import * as CgIcons from "react-icons/cg";
// import * as BsIcons from "react-icons/bs";
// import * as FiIcons from "react-icons/fi";
// import * as IoIcons from "react-icons/io5";
// import * as HiIcons from "react-icons/hi";
// import * as GrIcons from "react-icons/gr";
// import * as DiIcons from "react-icons/di";


const allIcons = {
    ...FaIcons,
    ...MdIcons,
    ...GiIcons,
    // ...AiIcons,
    // ...BiIcons,
    // ...RiIcons,
    // ...CgIcons,
    // ...BsIcons,
    // ...FiIcons,
    // ...IoIcons,
    // ...HiIcons,
    // ...GrIcons,
    // ...DiIcons, 
    // Add more icon packs here if needed
};

const IconPicker = ({ onSelect, defaultIconKey }) => {
    const [searchTerm, setSearchTerm] = useState('');

    const filteredIcons = Object.keys(allIcons).filter(iconKey =>
        iconKey.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div>
            <input
                type="text"
                placeholder="Search icons..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{
                    marginBottom: '10px',
                    padding: '5px',
                    width: '100%',
                    borderColor: '#1B6E95',
                    color: '#1B6E95'
                }}
            />
            <div style={{ display: 'flex', flexWrap: 'wrap', maxHeight: '400px', overflowY: 'auto' }}>
                {filteredIcons.map((iconKey) => {
                    const IconComponent = allIcons[iconKey];
                    return (
                        <div
                            key={iconKey}
                            style={{
                                padding: '10px',
                                cursor: 'pointer',
                                color: '#1B6E95',
                                transition: 'transform 0.2s',
                            }}
                            onClick={() => onSelect(iconKey)}
                            onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.2)'}
                            onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                        >
                            <IconComponent size={32} color="#1B6E95" />
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default IconPicker;
