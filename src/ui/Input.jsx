import {useInput} from "../hooks/useInput";

export default function Input ({ className = '', ...props}) {
    return (
        <input
            className={`h-9 py-2 px-2 rounded outline outline-transparent outline-offset-2 hover:outline-primary border border-slate-300 ${className}`}
            type="text"
            {...props}
        />
    );
}