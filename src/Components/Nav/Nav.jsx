import {Link} from "react-router";

export default function Nav() {
    return <nav>
        <ul className={`flex gap-6`}>
            <li>
                <Link className={`font-medium py-2 px-4 rounded-md hover:bg-slate-500`} to="/">Главная</Link>
            </li>
            <li>
                <Link className={`font-medium py-2 px-4 rounded-md hover:bg-slate-500`} to="/auth/login">Логин</Link>
            </li>
            <li>
                <Link className={`font-medium py-2 px-4 rounded-md hover:bg-slate-500`} to="/auth/register">Регистрация</Link>
            </li>
        </ul>
    </nav>
}