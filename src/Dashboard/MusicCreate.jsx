import Select from 'react-select'
import {useState} from 'react'
import {API_URL} from "../env";

export default function MusicCreate() {
    const [isLoading, setIsLoading] = useState(false)
    const [message, setMessage] = useState('')

    const authors = [
        {value: '1', label: 'Pika'},
        {value: '2', label: 'METAN'},
        {value: '3', label: 'КИШ'}
    ]
    const albums = [
        {value: '1', label: 'name-1'},
        {value: '2', label: 'name-2'},
        {value: '3', label: 'name-3'}
    ]

    const handleSubmit = async (event) => {
        event.preventDefault()
        setIsLoading(true)
        setMessage('')

        const form = event.currentTarget
        const formData = new FormData(form)

        try {
            const response = await fetch(API_URL + '/songs', {
                method: 'POST',
                body: formData,
            })

            if (response.ok) {
                const result = await response.json()
                setMessage('Трек успешно добавлен!')
                form.reset() // Очищаем форму
            } else {
                throw new Error('Ошибка сервера: ' + response.status)
            }
        } catch (error) {
            setMessage('Ошибка: ' + error.message)
        } finally {
            setIsLoading(false)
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
                    <strong>Название</strong>
                    <input className="border p-2 w-full" type="text" name="name" required/>
                </label>

                <label>
                    <strong>Автор</strong>
                    <Select
                        placeholder="Выберите автора"
                        name="author"
                        options={authors}
                        required
                    />
                </label>

                <label>
                    <strong>Альбом</strong>
                    <Select
                        placeholder="Выберите альбом"
                        name="albums"
                        options={albums}
                        required
                    />
                </label>

                <label>
                    <strong>MP3 File</strong>
                    <input
                        type="file"
                        name="music"
                        accept="audio/mp3,audio/*"
                        required
                    />
                </label>

                <label>
                    <strong>Preview Image</strong>
                    <input
                        type="file"
                        name="image"
                        accept="image/*"
                    />
                </label>

                <button
                    type="submit"
                    disabled={isLoading}
                    className="border rounded-sm py-2 px-8 hover:bg-slate-400 disabled:bg-gray-300"
                >
                    {isLoading ? 'Отправка...' : 'Добавить трек'}
                </button>

                {message && (
                    <div
                        className={`p-2 rounded ${message.includes('Ошибка') ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'}`}>
                        {message}
                    </div>
                )}
            </form>
        </div>
    )
}