import {useEffect, useState, createContext, useContext, useMemo, useCallback} from "react";
import {API_URL} from "../env";

export const UsersContext = createContext({
    users: [],
    loading: '',
    error: null,
    getAuthorById: () => {
    }
});

export default function UsersProvider({children}) {
    const [state, setState] = useState({
        users: [],
        loading: 'default',
        error: null,
    });
    useEffect(() => {
        setState({...state, loading: 'loading'});
        const fetchAuthors = async () => {
            try {
                const res = await fetch(`${API_URL}/users`, );
                if (!res.ok) throw new Error('Ошибка загрузки');
                const users = await res.json();
                setState({users: users, loading: 'done', error: null});
            } catch (error) {
                setState({users: [], loading: 'done', error: error.message});
            }
        }
        fetchAuthors();
    }, []);

    const getOptions = state.users.map(user => ({value: user.id, label: user.name}))

     /* const deleteAuthorById = async (id) => {
        try {
            const res = await fetch(`${API_URL}/authors/${id}`, {method: 'DELETE'});
            if (!res.ok) throw new Error('Ошибка отправки запроса');
            const json = await res.json();
            setState({authors: [...state.authors.filter( author => author.id !== parseInt(json.id))], loading: false, error: null});
        } catch (error) {
            console.log(error)
            setState({authors: [...state.authors], loading: false, error: error.message});
        }
    } */



    const contextValue = {
        users: state.users,
        loading: state.loading,
        error: state.error,
        options: getOptions
        // getAuthorById,
        // updateAuthor,
        // createAuthor,
        // deleteAuthorById
    }

    return (
        <UsersContext.Provider value={contextValue}>
            {children}
        </UsersContext.Provider>
    );
}

export const useUsersContext = () => useContext(UsersContext);
/*
export function useUserById(id) {
    const [state, setState] = useState({user: null, loading: true, error: null});
    useEffect(() => {
        const fetchAuthor = async () => {
            try {
                const res = await fetch(`${API_URL}/authors/${id}`, {});
                if (!res.ok) throw new Error('Ошибка загрузки');
                const json = await res.json();
                setState({author: json, loading: false, error: null});
            } catch (error) {
                setState({author: {}, loading: false, error: error.message});
            }
        }
        fetchAuthor();
    }, []);
    return {author: state.author, loading: state.loading, error: state.error};
} */