import React from 'react';
import {FaSpinner} from 'react-icons/fa';

const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6',
    lg: 'w-8 h-8',
    xl: 'w-12 h-12'
};

const colorClasses = {
    blue: 'text-blue-500',
    gray: 'text-gray-500',
    white: 'text-white',
    red: 'text-red-500',
    green: 'text-green-500'
};

const Spinner = ({
                     size = 'md',
                     color = 'blue',
                     className = '',
                     text = ''
                 }) => {
    return (
        <div className={`inline-flex items-center gap-2 ${className}`}>
            <FaSpinner
                className={`animate-spin ${sizeClasses[size]} ${colorClasses[color]}`}
            />
            {text && <span className="text-sm text-gray-600">{text}</span>}
        </div>
    );
};

export default Spinner;