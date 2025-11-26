import {useState} from "react";

export default function Image({src, alt , fallbackSrc, ...props}) {
    const [imgSrc, setImgSrc] = useState(src);
    const [hasError, setHasError] = useState(false);
    const handleError = () => {
        if (!hasError) {
            setImgSrc(fallbackSrc);
            setHasError(true);
        }
    };
    return <img  onError={handleError} src={imgSrc} alt={alt} {...props}/>
}