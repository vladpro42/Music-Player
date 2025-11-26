import {Link} from "react-router";
import AuthForm from "./AuthForm";
import Input from "../ui/Input";

export default function ForgotPassword() {
    return <div className="">
        <div className={`max-w-xl flex items-center justify-center flex-col mx-auto`}>
            <h2 className={`text-center font-medium text-xl`}>Забыли пароль ?</h2>
            <label className={`w-full mt-4`}>
                <span className={``}>Password</span>
                <Input name={`password`} placeholder={`password`} className={`w-full mt-2`}/>
            </label>

            <label className={`w-full mt-4`}>
                <span className={``}>Повторите пароль</span>
                <Input name={`repeat_password`} placeholder={`Повторите пароль`} className={`w-full mt-2`}/>
            </label>
             <div className={`flex mt-4  items-center justify-center`}>
                <button
                    className={` bg-green-400 px-4 py-2 text-black rounded font-medium hover:bg-green-500`}>
                    Восстановить пароль
                </button>
                <Link className={`ml-2 px-4 py-2 text-black rounded font-medium hover:bg-gray-100`}
                    to={`../login`}>Войти</Link>
            </div>
        </div>
    </div>
}