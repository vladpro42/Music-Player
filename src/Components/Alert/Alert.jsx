
export function Alert({message, className, ...props}) {
    return <div className={`px-4 py-4 my-2 mx-2 rounded bg-red-300 border border-red-400 ${className}`}>
        {/*<h1>Ошибка</h1>*/}
        <p>{message}</p>
    </div>
}