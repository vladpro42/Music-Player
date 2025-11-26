import {Outlet} from "react-router";
import AuthorProvider from "../../contexts/authorContext";
import UsersProvider from "../../contexts/usersContext";

export default function AuthorLayout() {

    return <AuthorProvider>
        <UsersProvider>
            <Outlet/>
        </UsersProvider>
    </AuthorProvider>
}