import {ALBUMS_PREFIX, API_URL} from "../env";
import {useEffect, useState} from "react";
import {useMemo} from "react";

export const useAlbums = () => {
    const [albums, setAlbums] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        setLoading(true);
        fetch(`${API_URL}/${ALBUMS_PREFIX}/`)
            .then(res => res.json())
            .then(albums => setAlbums(albums))
            .catch(err => setError(err.message))
            .finally(() => setLoading(false));
    }, []);

    return {albums, loading, error};
};

export const useAlbumsOptions = () => {
    const {albums, loading, error} = useAlbums();

    const albumsOptions = useMemo(() =>
            albums.map(album => ({value: album.id, label: album.name})),
        [albums]
    );

    return {albums: albumsOptions, loading, error};
};