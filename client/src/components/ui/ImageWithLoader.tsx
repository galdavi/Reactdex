import { ImageOffIcon, LoaderCircleIcon } from 'lucide-react'
import { useState } from 'react';

interface ImageWithLoaderProps {
    imageSrc: string;
    alt: string;
    width: string;
    maxWidth?: string;
    maxHeight?: string;
    height: string;
    background?: string;
    rounded?: string;
}
type ImageStatus = "loading" | "loaded" | "error";

//h-auto w-full max-w-3xs
export default function ImageWithLoader({ imageSrc,
    alt,
    width,
    maxWidth = "",
    height,
    maxHeight = "",
    background = "",
    rounded = ""
}: ImageWithLoaderProps) {
    const [status, setStatus] = useState<ImageStatus>("loading");
    //h-auto w-full
    const imageStyle = `${height} ${maxHeight} ${width} ${maxWidth} object-contain hover:scale-105 transition-transform duration-300 ease-in-out`;
    const imageError = status === "error";
    const imageLoading = status === "loading";
    return (
        <div className={`flex items-center justify-center ${background}${rounded}`}>
            <img
                src={imageSrc} alt={alt}
                onError={() => setStatus("error")}
                onLoad={() => setStatus("loaded")}
                className={status === "loaded" ? imageStyle : `hidden`}
            />
            {imageError && <ImageOffIcon className={`${height} ${width} max-w-3xs object-cover text-secondary`} />}
            {imageLoading &&
                <LoaderCircleIcon className={`${height} ${width} max-w-3xs object-cover animate-spin text-secondary`} />
            }
        </div>
    );
}