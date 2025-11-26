import {Link, Outlet} from "react-router";

export default function Dashboard() {
    return <div>
        <div className={``}>
            <nav>
                <ul className={`flex flex-col gap-3`}>
                    <li>
                        <Link className={`px-8 py-2 text-blue-400 `} to={`/dashboard`}>Главная</Link>
                    </li>
                    <li>
                        <Link className={`px-8 py-2 text-blue-400 `} to={`/dashboard/authors`}>authors</Link>
                    </li>
                    <li>
                        <Link className={`px-8 py-2 text-blue-400 `} to={`/dashboard/albums`}>albums</Link>
                    </li>
                    <li>
                        <Link className={`px-8 py-2 text-blue-400 `} to={`/dashboard/songs`}>songs</Link>
                    </li>
                    <li>
                        <Link className={`px-8 py-2 text-blue-400 `} to={`/dashboard/users`}>users</Link>
                    </li>
                </ul>
            </nav>
        </div>
        <Outlet />
    </div>
}