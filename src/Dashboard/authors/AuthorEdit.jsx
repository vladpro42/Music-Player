import {useAuthorById, useAuthorsContext} from "../../contexts/authorContext";
import {Link, useParams} from "react-router";
import {Alert} from "../../Components/Alert/Alert";
import Select from "react-select"
import Image from "../../Components/Image";
import {DOMAIN} from "../../env";
import {useUsersContext} from "../../contexts/usersContext";
import {useEffect, useState} from "react";
import Input from "../../ui/Input";
import {useInput} from "../../hooks/useInput";
import Spinner from "../../ui/Spinner";


export default function AuthorEdit() {

    const {id} = useParams()
    const {updateAuthorById, error, loading: isLoading} = useAuthorsContext();
    const {options} = useUsersContext();
    const {author, loading, error: err, setState: setAuthorState} = useAuthorById(id)
    const [formData, setFormData] = useState({name: '', url: '', userId: null})
    const [imageFile, setImageFile] = useState(null);



    useEffect(() => {
        if (author) {
            setFormData(prev => ({
                ...prev,
                name: author.name || '',
                url: author.url || '',
                userId: author.userId || null
            }));
        }
    }, [author]);

    const handleInputChange = e => {
        const {name: nameField, value} = e.target;
        console.log(value)
        setFormData(prev => ({
            ...prev, [nameField]: value
        }))
    }


    const handleSelectChange = (selected) => {
        setFormData(prev => ({
            ...prev, 'userId': selected.value
        }))
    }
    const handleSubmit = async (e) => {
        e.preventDefault();

        const submitData = new FormData();
        submitData.append('name', formData.name);
        submitData.append('url', formData.url);
        submitData.append('userId', formData.userId);

        if (imageFile) {
            submitData.append('image', imageFile);
        }

        try {
            setAuthorState(prev => ({...prev, loading: true, error: null}));

            const updatedAuthor = await updateAuthorById(id, submitData);

            setAuthorState(prev => ({
                ...prev,
                author: updatedAuthor,
                loading: false,
                error: null
            }));
        } catch (error) {
            setAuthorState(prev => ({
                ...prev,
                error: error.message,
                loading: false
            }));
            console.error('Ошибка обновления:', error);
        }
    };

    const handleImageChange = e => {
        setImageFile(e.target.files[0]);
    }


    if (loading) {
        return <div className="flex items-center justify-center mt-[100px]"><Spinner/></div>;
    }

    if (err) {
        return <Alert message={err.message || "Ошибка загрузки автора"}/>;
    }

    return (
        <>
            {error && <Alert message={error}/>}
            <div className="flex items-center justify-center mt-[100px]">
                <form
                    onSubmit={handleSubmit}
                    className="flex flex-col gap-4 w-1/4"
                    encType="multipart/form-data"
                >
                    <Input
                        value={formData.name}
                        onChange={e => handleInputChange(e)}
                        name="name"
                        placeholder="author name"
                    />
                    <Input
                        value={formData.url}
                        onChange={handleInputChange}
                        name="url"
                        placeholder="url"
                    />

                    <Select
                        className="outline-transparent hover:outline-primary outline-offset-2"
                        defaultValue={options.find(option => option.value === author?.userId)}
                        name="userId"
                        onChange={handleSelectChange }
                        options={options}
                    />

                    <input
                        type="file"
                        name="image"
                        onChange={handleImageChange}
                        accept="image/*"
                    />

                    <Image
                        // width={200}
                        // height={64}
                        alt={author?.name}
                        src={DOMAIN + '/' +  author.image}
                        fallbackSrc="/logo192.png"
                    />

                    <div className="flex gap-2 items-center">
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="border rounded-sm py-2 px-8 bg-primary font-medium hover:bg-white disabled:opacity-50"
                        >
                            {isLoading ? 'Сохранение...' : 'Сохранить'}
                        </button>
                        <Link
                            className="py-2 px-8 font-medium border border-solid border-transparent hover:border-primary"
                            to=".."
                        >
                            Назад
                        </Link>
                    </div>
                </form>
            </div>
        </>
    )
}

