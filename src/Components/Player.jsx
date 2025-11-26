import MusicList from "./MusicList/MusicList";
import MusicPlayer from "./MusicPlayer/MusicPlayer";
import {SideBar} from "./SideBar";

export function Player() {
    return <main className={`music-app flex mt-8 mx-4 h-screen gap-8`}>
        <SideBar className={`flex w-1/5`} />
        <div className={`w-full flex flex-col`}>
            <MusicList/>
            <MusicPlayer />
        </div>
    </main>
}