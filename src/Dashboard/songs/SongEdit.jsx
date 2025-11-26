import {Link, useParams} from "react-router";
import {Alert} from "../../Components/Alert/Alert";
import {API_URL, DOMAIN, FALLBACK_IMAGE} from "../../env";
import {useEffect, useState} from "react";
import Input from "../../ui/Input";
import {useInput} from "../../hooks/useInput";
import Spinner from "../../ui/Spinner";
import Select from "react-select";
import {useAuthors, useAuthorsOptions} from "../../hooks/useAuthors";
import {useAlbumsOptions} from "../../hooks/useAlbums";
import Image from "../../Components/Image";


export default function SongEdit() {

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const [formData, setFormData] = useState({
        name: '',
        duration: 0,
        authorId: 0,
        albumId: 0,
        listenedQuantity: 0,
        imagePreview: '',
    })
    const [song, setSong] = useState({
        name: '',
        duration: 0,
        authorId: 0,
        albumId: 0,
        listenedQuantity: 0,
        imagePreview: '',
    })
    const {id} = useParams()

    useEffect(() => {
        setLoading(true)
        fetch(`${API_URL}/songs/${id}`)
            .then(res => res.json())
            .then(song => setSong(song))
            .catch(err => setError(err.message))
            .finally(() => setLoading(false))
    }, [id]);

    const {authors} = useAuthorsOptions()
    const {albums} = useAlbumsOptions()

    if (loading) {
        return <div className="flex items-center justify-center mt-[100px]"><Spinner/></div>;
    }

    if (error) {
        return <Alert message={error.message || "Ошибка загрузки"}/>;
    }

    return (
        <div className="flex items-center justify-center w-full mt-[100px]">
            {error && <Alert message={error.message || "Ошибка загрузки"}/>}
            <form
                onSubmit={() => {
                }}
                className="flex flex-col gap-4 "
                encType="multipart/form-data"
            >
                <Input
                    // value={song.name}
                    // onChange={() => {
                    // }}
                    defaultValue={song.name}
                    name="name"
                    placeholder="Название трека"
                />
                <Input
                    // value={song.duration}
                    defaultValue={song.duration}
                    // onChange={() => {
                    // }}
                    name="duration"
                    placeholder="Длительность"
                />

                <Select
                    className="outline-transparent hover:outline-primary outline-offset-2"
                    // defaultValue={options.find(option => option.value === song?.userId)}
                    name="authorId"
                    placeholder={`Авторы`}
                    onChange={() => {
                    }}
                    options={authors}
                />
                <Select
                    className="outline-transparent hover:outline-primary outline-offset-2"
                    // defaultValue={options.find(option => option.value === song?.userId)}
                    name="albumId"
                    placeholder={`Альбомы`}
                    onChange={() => {
                    }}
                    options={albums}
                />

                <label>
                    <span>Кол-во прослушивания</span>
                    <Input
                        width={200}
                        placeholder={`Кол-во`}
                        height={64}
                        defaultValue={song?.listenedQuantity}
                        alt={song?.listenedQuantity}
                        src={DOMAIN + '/' +  song?.imagePreview}
                        fallbackSrc={FALLBACK_IMAGE}
                    />
                </label>

                <input
                    type="file"
                    name="imagePreview"
                    onChange={() => {
                    }}
                    accept="image/*"
                />

                <Image
                    width={200}
                    height={64}
                    alt={song?.name}
                    src={DOMAIN + '/' +  song?.imagePreview}
                    fallbackSrc={FALLBACK_IMAGE}
                />

                <label>
                    <span>mp3</span>
                    <input
                        type="file"
                        name="imagePreview"
                        onChange={() => {
                        }}
                        accept="mp3/*"
                    />
                </label>

                <div className="flex gap-2 items-center">
                    <button
                        type="submit"
                        disabled={loading}
                        className="border rounded-sm py-2 px-8 bg-primary font-medium hover:bg-white disabled:opacity-50"
                    >
                        {loading ? 'Сохранение...' : 'Сохранить'}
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
    )
}

