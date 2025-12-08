import { useMusicContext } from "../../contexts/SongContext";
import { BiHeart, BiPause, BiPlay, BiRepeat, BiShuffle, BiSkipNext, BiSkipPrevious, BiStop } from "react-icons/bi";
import { TbHeartOff } from "react-icons/tb";
import { DOMAIN } from "../../env";
import Image from "../Image";

export default function MusicPlayer() {

    const {
        isPlaying,
        playFirstSound,
        stopSound,
        nextSound,
        prevSound,
        isShuffleMode,
        toggleShuffle,
        setVolume,
        audioElement,
        currentTrack,
        currentTrackId,
        tracks,
        playSound,
        togglePlay,
    } = useMusicContext();

    return (
        <div className="music-app__player bg-slate-200 mt-4 rounded-2xl flex py-4 items-center px-4 justify-between mb-2 fixed bottom-0 left-0 right-0">

            <div className="track-info flex items-center">
                {audioElement && currentTrack && (<>

                    <Image className="cover" src={currentTrack.imagePreview ? DOMAIN + currentTrack.imagePreview : '/logo192.png'} fallbackSrc={`/logo192.png`}
                        width={64} height={64} alt={currentTrack.name} />
                    <div className={`flex flex-col ml-3`}>
                        <strong className={`text-stone-950 font-medium hover:underline`}>{currentTrack.name}</strong>
                        <p className={`text-gray-600 uppercase font-medium hover:text-stone-950`}>{currentTrack.authorName ?? 'Не указан'}</p>
                    </div>
                </>
                )}
            </div>

            <div className={`flex w-auto`}>

                <button className={`py-2 px-4 rounded-sm bg-slate-200 mr-2 hover:bg-slate-300`} onClick={prevSound}
                >
                    <BiHeart size={21} />
                </button>
                <button
                    className={`py-2 px-4 rounded-sm ${isShuffleMode ? 'bg-green-400' : 'bg-slate-200'} mr-2 hover:bg-slate-300`}
                    onClick={toggleShuffle}
                >
                    <BiShuffle size={21} />
                </button>
                <button className={`py-2 px-4 rounded-sm bg-slate-200 mr-2 hover:bg-slate-300`} onClick={prevSound}
                >
                    <BiSkipPrevious size={32} />
                </button>

                <button
                    className={`w-12 h-12 flex rounded-full items-center justify-center bg-primary mr-2`}
                    /*onClick={(event) => playFirstSound(event, tracks[0])}*/
                    onClick={togglePlay}
                >
                    {isPlaying ? <BiPause size={32} /> : <BiPlay size={32} />}
                </button>

                <button className={`rounded-sm px-4 py-2 bg-slate-200 mr-2 hover:bg-slate-300`} onClick={nextSound}
                >
                    <BiSkipNext size={32} />
                </button>
                <button className={`py-2 px-4 rounded-sm bg-slate-200 mr-2 hover:bg-slate-300`} onClick={() => playSound(currentTrack)}
                >
                    <BiRepeat size={21} />
                </button>
                <button className={`py-2 px-4 rounded-sm bg-slate-200 mr-2 hover:bg-slate-300`} onClick={nextSound}
                >
                    <TbHeartOff size={21} />
                </button>


            </div>


            <div className="volume-control">
                <label>Громкость:</label>
                <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.1"
                    defaultValue="1"
                    onChange={(e) => setVolume(parseFloat(e.target.value))}
                />
            </div>

        </div>
    );
}

