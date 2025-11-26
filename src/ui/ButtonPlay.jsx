export default function ButtonPlay({currentTrack, isPlaying, playSound, track, className, ...props}) {
    return (
        <button
            {...props}
            className={`opacity-0 absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 group-hover:opacity-100 transition-opacity duration-300 ease-linear ${className}`}
            onClick={(event) => playSound(event, track)}
        >
            {currentTrack?.id === track.id && isPlaying ? (
                <svg className="w-2.5 h-2.5" stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 448 512">
                    <path d="M144 479H48c-26.5 0-48-21.5-48-48V79c0-26.5 21.5-48 48-48h96c26.5 0 48 21.5 48 48v352c0 26.5-21.5 48-48 48zm304-48V79c0-26.5-21.5-48-48-48h-96c-26.5 0-48 21.5-48 48v352c0 26.5 21.5 48 48 48h96c26.5 0 48-21.5 48-48z"></path>
                </svg>
            ) : (
                <svg className="w-2.5 h-2.5" stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 448 512">
                    <path d="M424.4 214.7L72.4 6.6C43.8-10.3 0 6.1 0 47.9V464c0 37.5 40.7 60.1 72.4 41.3l352-208c31.4-18.5 31.5-64.1 0-82.6z"></path>
                </svg>
            )}
        </button>
    )
}