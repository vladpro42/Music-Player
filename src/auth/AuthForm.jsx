import Input from "../ui/Input";
import {Link} from "react-router";

export default function AuthForm({isLogin}) {
    return <form method={'POST'} className={`flex flex-col items-center gap-2 w-full`}>
        <label className={`w-full`}>
            <span className={``}>Email</span>
            <Input name={`email`} placeholder={`example@gmail.com`} className={`w-full mt-2`}/>
        </label>

        <label className={`w-full mt-4`}>
            <span className={``}>Password</span>
            <Input name={`password`} placeholder={`password`} className={`w-full mt-2`}/>
        </label>

        <button
            className={` mt-4 bg-green-400 px-4 py-2 text-black rounded font-medium hover:bg-green-500`}>
            {isLogin ? 'Войти' : 'Зарегистрироваться'}
        </button>


    </form>
}