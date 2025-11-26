import Input from "../ui/Input";
import {Link} from "react-router";
import AuthForm from "./AuthForm";

export default function Login() {
    return <div className="">
        <div className={`max-w-xl flex items-center justify-center flex-col mx-auto`}>
            <h2 className={`text-center font-medium text-xl`}>Войти</h2>
            <AuthForm isLogin={true}/>
            <div className={`flex mt-4 gap-4 items-center`}>
                <Link className={`hover:border-black border-b `} to="../forgot">Забыли пароль?</Link>
                <Link className={`bg-primary px-4 py-2 text-black rounded font-medium hover:bg-amber-400`}
                    to={`../register`}>Зарегистрироваться</Link>
            </div>
        </div>

    </div>
}