import { Outlet } from 'react-router';

export default function AuthLayout() {
    return <div className="auth-layout">
        <header>
            <h1>Аутентификация</h1>
        </header>
        <main>
            <Outlet />
        </main>
        <footer>
            <p>© 2024 My App</p>
        </footer>
    </div>
}