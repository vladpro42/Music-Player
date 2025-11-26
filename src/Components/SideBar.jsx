import {useState} from "react";
import {Link, useLocation} from "react-router";
import {nav} from "../constants/nav";


export function SideBar({className}) {
    const [isActive, setIsActive] = useState(true)
    const location = useLocation();
    const curPath = location.pathname

    return <div className={` ${className}`}>
        <ul className={`flex flex-col w-full mt-8 pl-4 gap-4`}>
            {nav.map((item) => {
                const isActive = curPath === item.to;

                const linkClasses = `
            text-lg font-medium duration-200 ease-in 
            ${isActive
                    ? 'text-blue-600 border-r-4 border-blue-600 pr-4' 
                    : 'text-gray-500 hover:text-gray-700'             
                }
          `;

                return (
                    <li key={item.name} className={`flex`}>
                        <Link
                            className={linkClasses}
                            to={item.to}
                        >
                            {item.name}
                        </Link>
                    </li>
                );
            })}
        </ul>
    </div>
}