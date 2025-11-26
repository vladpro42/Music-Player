// authorFormConfig.js
import {API_URL} from "../../env";

export const authorFormConfig = {
    title: "Создание автора",
    endpoint: `${API_URL}/authors`,
    fields: [
        {
            type: 'text',
            name: 'name',
            label: 'Имя автора',
            placeholder: 'Введите имя автора',
            required: true
        },
        {
            type: 'text',
            name: 'url',
            label: 'URL',
            placeholder: 'Введите URL',
            required: true
        },
        {
            type: 'number',
            name: 'userId',
            label: 'ID пользователя',
            placeholder: 'Введите ID пользователя',
            required: true
        },
        {
            type: 'file',
            name: 'image',
            label: 'Изображение',
            accept: 'image/*',
            required: false
        }
    ]
};