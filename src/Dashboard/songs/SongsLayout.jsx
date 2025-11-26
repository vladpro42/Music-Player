import {Outlet} from "react-router";
import  {SongsProvider} from "../../contexts/SongContext";
import UsersProvider from "../../contexts/usersContext";

export default function SongsLayout() {

    return <SongsProvider>
        <UsersProvider>
            <Outlet/>
        </UsersProvider>
    </SongsProvider>
}