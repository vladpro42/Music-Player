import {useEffect, useState, createContext, useContext, useMemo, useCallback} from "react";
import {API_URL} from "../env";

export const AuthorsContext = createContext({
    authors: [],
    loading: true,
    error: null,
    getAuthorById: () => {
    }
});

export default function AuthorProvider({children}) {
    const [state, setState] = useState({
        authors: [],
        loading: true,
        error: null,
    });

    const getAuthorById = (id) => state.authors.find(a => a.id === parseInt(id));

    const updateAuthorById = async (id, updatedData) => {
        try {
            const res = await fetch(`${API_URL}/authors/${id}`, {
                method: 'PUT',
                body: updatedData
            });

            if (!res.ok) throw new Error('Ошибка обновления');

            const updatedAuthor = await res.json();

            setState(prev => ({
                ...prev,
                authors: prev.authors.map(author =>
                    author.id === parseInt(id) ? updatedAuthor : author
                )
            }));

            return updatedAuthor;
        } catch (err) {
            setState(prev => ({
                ...prev,
                error: err.message
            }));
        }
    };

    const createAuthor = async (authorData) => {
    };

    const deleteAuthorById = async (id) => {
        try {
            const res = await fetch(`${API_URL}/authors/${id}`, {method: 'DELETE'});
            if (!res.ok) throw new Error('Ошибка отправки запроса');
            const json = await res.json();
            setState({
                authors: [...state.authors.filter(author => author.id !== parseInt(json.id))],
                loading: false,
                error: null
            });
        } catch (error) {
            console.log(error)
            setState({authors: [...state.authors], loading: false, error: error.message});
        }
    }

    useEffect(() => {
        const fetchAuthors = async () => {
            try {
                const res = await fetch(`${API_URL}/authors`, {});
                if (!res.ok) throw new Error('Ошибка загрузки');
                const json = await res.json();
                setState({authors: json, loading: false, error: null});
            } catch (error) {
                setState({authors: [], loading: false, error: error.message});
            }
        }
        fetchAuthors();
    }, []);

    const contextValue = {
        authors: state.authors,
        loading: state.loading,
        error: state.error,
        getAuthorById,
        updateAuthorById,
        createAuthor,
        deleteAuthorById
    }

    return (
        <AuthorsContext.Provider value={contextValue}>
            {children}
        </AuthorsContext.Provider>
    );
}

export const useAuthorsContext = () => useContext(AuthorsContext);

export function useAuthorById(id) {
    const [state, setState] = useState({author: null, loading: true, error: null});

    useEffect(() => {
        const fetchAuthor = async () => {
            try {
                setState(prev => ({...prev, loading: true, error: null}));

                const res = await fetch(`${API_URL}/authors/${id}`);
                if (!res.ok) throw new Error(`Ошибка загрузки: ${res.status} ${res.statusText}`);

                const json = await res.json();
                setState({author: json, loading: false, error: null});

            } catch (error) {
                setState({author: null, loading: false, error: error.message});
            }
        }

        if (id) {
            fetchAuthor();
        } else {
            setState({author: null, loading: false, error: 'ID не указан'});
        }
    }, [id]);

    return {
        author: state.author,
        loading: state.loading,
        error: state.error,
        setState
    };
}