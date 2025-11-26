import Input from "../ui/Input";
import {Link} from "react-router";
import AuthForm from "./AuthForm";



export default function Register() {
    return <div className="">
        <div className={`max-w-xl flex items-center justify-center flex-col mx-auto`}>
            <h2 className={`text-center font-medium text-xl`}>Регистрация</h2>

            <AuthForm />
            <div className={`flex mt-4 gap-4 items-center`}>
                <Link className={`hover:border-black border-b `} to="../login">Уже есть аккаунт?</Link>
                <Link className={`bg-primary px-4 py-2 text-black rounded font-medium hover:bg-amber-400`}
                    to={`../login`}>Войти</Link>
            </div>
        </div>

    </div>
}
