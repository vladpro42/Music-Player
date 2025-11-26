import { useSongsContext} from "../../contexts/SongContext";
import Image from "../Image";
import {DOMAIN} from "../../env";
import {formatTime} from "../../utils/formatData"
import ButtonPlay from "../../ui/ButtonPlay";
import {MusicDuration} from "../MusicDuration";

export default function MusicList() {
    const {tracks, currentTrack, playSound, isPlaying} = useSongsContext();
    return <div className={`music-app__sidebar flex flex-wrap gap-4 p-6 bg-white rounded-2xl border border-slate-300`}>
        {
            tracks.length > 0 && tracks.map((track) => (
                <div key={track.id}
                    className={`flex w-[calc(100%/2-8px)] rounded-xl h-14 items-center p-2 flex-grow duration-200 ease-in hover:bg-backround ${currentTrack?.id === track.id ? 'bg-blue-100' : ''}`}>
                    <div className={`mr-3 group parent relative `}>
                        <Image className="cover" src={DOMAIN + track.imagePreview} fallbackSrc={`/logo192.png`}
                            width={40} height={40} alt={track.name}/>
                        <ButtonPlay className={`w-6 h-6 rounded-[50%] bg-white flex items-center justify-center `}
                            track={track} playSound={playSound} isPlaying={isPlaying} currentTrack={currentTrack}/>
                    </div>

                    <div className="flex items-center flex-grow justify-between">
                        <div className="flex flex-col text-sm cursor-pointer">
                            <strong className={`text-stone-950 font-medium hover:underline`}>{track.name}</strong>
                            <p className={`text-gray-600 uppercase font-medium hover:text-stone-950`}>{track.authorName ?? 'Не указан'}</p>
                        </div>
                        <div className={` flex items-center gap-8
                        `}>
                            <button className={`w-4 h-4 flex justify-center items-center parent group `}>
                                <svg className={`opacity-60 group-hover:opacity-100 duration-200 ease-in `} stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 512 512"
                                    xmlns="http://www.w3.org/2000/svg">
                                    <path
                                        d="M458.4 64.3C400.6 15.7 311.3 23 256 79.3 200.7 23 111.4 15.6 53.6 64.3-21.6 127.6-10.6 230.8 43 285.5l175.4 178.7c10 10.2 23.4 15.9 37.6 15.9 14.3 0 27.6-5.6 37.6-15.8L469 285.6c53.5-54.7 64.7-157.9-10.6-221.3zm-23.6 187.5L259.4 430.5c-2.4 2.4-4.4 2.4-6.8 0L77.2 251.8c-36.5-37.2-43.9-107.6 7.3-150.7 38.9-32.7 98.9-27.8 136.5 10.5l35 35.7 35-35.7c37.8-38.5 97.8-43.2 136.5-10.6 51.1 43.1 43.5 113.9 7.3 150.8z"></path>
                                </svg>
                            </button>
                            <MusicDuration duration={track.duration}/>
                        </div>

                    </div>
                </div>
            ))
        }
    </div>
}

