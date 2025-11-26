import {API_URL, AUTHORS_PREFIX} from "../env";
import {useEffect, useMemo, useState} from "react";

export const useAuthors = () => {
    const [authors, setAuthors] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    useEffect(() => {
        setLoading(true)
        fetch(`${API_URL}/${AUTHORS_PREFIX}/`)
            .then(res => res.json())
            .then(authors => setAuthors(authors))
            .catch(err => setError(err.message))
            .finally(() => setLoading(false))
    }, []);

    return {authors, loading, error}
}

export const useAuthorsOptions = () => {

    const { authors, loading, error} = useAuthors();

    const authorsSelect = useMemo(() =>
            authors.map(author => ({value: author.id, label: author.name})),
        [authors]
    );

    return {
         authors: authorsSelect, loading, error
    }
}