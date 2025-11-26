import Nav from "../Nav/Nav";

export default function Header({className}) {
    return <header className={`${className}`}>
        <div className="container">
            <div className="header__inner flex justify-center items-center">
                <Nav />
            </div>
        </div>
    </header>
}