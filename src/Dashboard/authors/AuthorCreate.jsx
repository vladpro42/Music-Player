import Input from "../../ui/Input";
import Image from "../../Components/Image";
import {useImagePreview} from "../../hooks/useImagePreview";
import {API_URL, AUTHORS_PREFIX} from "../../env";

export default function AuthorCreate() {
    const { previewUrl, handleFileSelect,selectedFile, clearPreview, hasImage } = useImagePreview();

    const handleSubmit = async event => {
        event.preventDefault();
        // setIsLoading(true);

        const fd = new FormData();
        const form = event.target;

        if (selectedFile) {
            fd.append("image", selectedFile);
        }

        fd.append("name", form.elements.name.value);
        fd.append("url", form.elements.url.value);

        try {
            const res = await fetch(API_URL + `/${AUTHORS_PREFIX}`, {
                method: "POST",
                body: fd
            });

            const data = await res.json();
            console.log(data);

            if (res.ok) {
                form.reset();
                clearPreview();
            } else {
                console.error('Ошибка сервера:', data);
            }

        } catch (error) {
            console.error('Ошибка при отправке:', error);
        } finally {
            // setIsLoading(false);
        }
    }

    return (
        <div className="flex items-center justify-center mt-[100px]">
            <form
                onSubmit={handleSubmit}
                className="flex flex-col gap-4 w-1/4"
                encType="multipart/form-data"
            >
                <label>
                    <b>
                        Название
                    </b>
                    <Input placeholder={`Название автора`} name={`name`} defaultValue={``}/>
                </label>
                <label>
                    <b>
                        url
                    </b>
                    <Input placeholder={`url`} name={`url`} defaultValue={``}/>
                </label>
                <label>
                    <b>
                        Фото автора
                    </b>
                    <input onChange={handleFileSelect} name={`image`} type="file" accept={`image/*`}/>
                </label>
                {previewUrl && (
                    <Image
                        alt="Preview"
                        src={previewUrl}
                        fallbackSrc="/logo192.png"
                        // style={{ maxWidth: '300px', maxHeight: '300px' }}
                    />
                )}



                <button
                    type="submit"
                    disabled={false}
                    className="border rounded-sm py-2 px-8 hover:bg-slate-400 disabled:bg-gray-300"
                >
                    {false ? 'Отправка...' : 'Добавить трек'}
                </button>

                {/* false && (
                    <div className={`p-2 rounded ${
                        message.includes('Ошибка') ?
                            'bg-red-100 text-red-800' :
                            'bg-green-100 text-green-800'
                    }`}>
                        {message}
                    </div>
                )*/ }
            </form>
        </div>
    )
}

