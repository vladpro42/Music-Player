import './css/App.css';
import { Outlet } from "react-router";
import Header from "./Components/Header/Header";
import MusicPlayer from "./Components/MusicPlayer/MusicPlayer";
import MusicList from "./Components/MusicList/MusicList";
import { SongsProvider } from "./contexts/SongContext";
import { SideBar } from "./Components/SideBar";



function App() {
    return (
        <SongsProvider>
            <div className="music bg-gray-50 min-h-screen">
                <Header className={`bg-blue-500 text-white p-4`} />


                <Outlet />
            </div>
        </SongsProvider>
    );
}

export default App;
