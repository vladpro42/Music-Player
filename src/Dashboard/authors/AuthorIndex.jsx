import {useAuthorsContext} from "../../contexts/authorContext";
import Spinner from "../../ui/Spinner";
import {Alert} from "../../Components/Alert/Alert";
import {FaTrash} from "react-icons/fa";
import Image from "../../Components/Image";
import {DOMAIN} from "../../env";
import {Link} from "react-router";

export default function AuthorIndex() {
    const {authors, error, loading, deleteAuthorById} = useAuthorsContext();
    if (loading) {
        return <Spinner/>;
    }

    const handleDelete = (id) => {
        const res = window.confirm("Are you sure you want to delete this author?");
        if (res) {
           deleteAuthorById(id)
        }
    }

    return <div>
        {error && <Alert message={error}/>}
        <h1 className={`text-4xl`}>Список</h1>
        <table className={`w-full mt-4`}>
            <thead>
            <tr>
                <th>id</th>
                <th>picture</th>
                <th>name</th>
                <th>url</th>
                <th>actions</th>
            </tr>
            </thead>
            <tbody>
            {
                authors.map(author => <tr className={`text-center`} key={author.id}>
                    <td className={` p-2`}>{author.id}</td>
                    <td className={` p-2 flex items-center justify-center`}>
                        <Image width={32} height={32}
                            src={DOMAIN + author.image} alt={author.name} fallbackSrc={`/logo192.png`}/>
                    </td>
                    <td className={` p-2`}>{author.name}</td>
                    <td className={` p-2`}>{author.url}</td>
                    <td className={` p-2 flex gap-2 justify-center items-center`}>
                        <Link className={`text-sky-400 hover:underline`}
                            to={`/dashboard/authors/edit/${author.id}`}>изменить</Link>
                        <button onClick={() => handleDelete(author.id)}
                            className={`w-6 h-6 flex items-center justify-center group`}>
                            <FaTrash className={`group-hover:text-red-600`}/>

                        </button>
                    </td>
                </tr>)
            }
            </tbody>
        </table>
    </div>
}