import { createContext, useContext } from "react";
import { useEffect, useState, useRef } from "react";
import { API_URL, DOMAIN } from "../env";

const SongsContext = createContext({})

export const SongsProvider = ({ children }) => {

    const [audioElement, setAudioElement] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(false);
    const [currentTime, setCurrentTime] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const audioContextRef = useRef(null);
    const [isShuffleMode, setIsShuffleMode] = useState(false);
    const [playedTracks, setPlayedTracks] = useState([]);

    const [tracks, setTracks] = useState([
        {
            id: 1,
            name: 'Pika',
            src: '/assets/mp3/klamydia-pilke_silmäkulmassa_kissvk.mp3',
            imgPreview: '/assets/images/pic.jpg',
            authorUrl: '/pika',
            authorName: 'Pika',
            authorId: 1,
            duration: 104,
        },
        {
            id: 2,
            name: 'Андеграунд',
            src: '/assets/mp3/METAN-Vector-underground.mp3',
            imgPreview: '/assets/images/pic.jpg',
            authorUrl: '/metan',
            authorName: 'METAN',
            authorId: 2,
            duration: 156, // 156
        }, {
            id: 3,
            name: 'В париж домой',
            src: '/assets/mp3/kish_paris_home.mp3',
            imgPreview: '/assets/images/pic.jpg',
            authorUrl: '/kish',
            authorName: 'КИШ',
            authorId: 3,
            duration: 295,
        }
    ]);

    const [currentTrack, setCurrentTrack] = useState(tracks[0]);
    const [currentTrackId, setCurrentTrackId] = useState(tracks[0]?.id || null)
    const currentTrackForId = tracks.find(track => track.id === currentTrackId)


    const useSongById = (id) => {
        useEffect(() => {
            if (!loading && tracks.length > 0) {
                tracks.filter(track => Number(track.id) === Number(id))
            }
        }, [tracks, loading, id])
    }

    const getSongById = (id) => {
        return tracks.find(track => {
            return track.id == id
        });
    }

    useEffect(() => {
        const fetchSongs = async () => {
            setLoading(true)
            try {
                const res = await fetch(API_URL + '/songs')
                const data = await res.json();
                setTracks(data)
                setCurrentTrack(data[0])
                setCurrentTrackId(data[0].id)
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false)
            }
        }
        fetchSongs()
    }, []);


    useEffect(() => {
        if (!audioElement) return;

        const handleEnded = () => {
            nextSound();
        };

        audioElement.addEventListener('ended', handleEnded);

        return () => {
            audioElement.removeEventListener('ended', handleEnded);
        };
    }, [audioElement, isShuffleMode, currentTrack, tracks]);

    useEffect(() => {
        if (!isPlaying || !currentTrack) return;
        if (currentTime >= currentTrack.duration) {
            nextSound();
        }
    }, [currentTime, isPlaying, currentTrack,]);

    useEffect(() => {
        const audio = audioElement;
        if (!audio) return;
        const handleTimeUpdate = () => {
            setCurrentTime(audio.currentTime);
        };
        audio.addEventListener('timeupdate', handleTimeUpdate);
        return () => {
            audio.removeEventListener('timeupdate', handleTimeUpdate);
        };
    }, [audioElement]);

    useEffect(() => {
        const audio = new Audio();
        audio.preload = "auto";

        audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)();

        setAudioElement(audio);

        return () => {
            if (audioElement) {
                audioElement.pause();
            }
            if (audioContextRef.current) {
                audioContextRef.current.close();
            }
        };
    }, []);

    const toggleShuffle = () => {
        setIsShuffleMode(prev => !prev);
        setPlayedTracks([]);
    }

    const playRandom = () => {
        if (tracks.length === 0) {
            return
        }

        const availableTracks = tracks.filter(track => !playedTracks.includes(track.id))

        if (availableTracks.length === 0) {
            setPlayedTracks([]);
            playRandom();
            return;
        }

        const randomIndex = Math.floor(Math.random() * availableTracks.length);
        const randomTrack = availableTracks[randomIndex];
        setPlayedTracks(prev => [...prev, randomTrack.id])
        setCurrentTrack(randomTrack);
        setCurrentTrackId(randomTrack.id)
        /* if (audioContextRef.current.state === 'suspended') {
               audioContextRef.current.resume();
           }
       
           audioElement.src = DOMAIN + randomTrack.src;
           audioElement.currentTime = 0;
       
           audioElement.play()
               .then(() => {
                   setIsPlaying(true);
               })
               .catch(error => {
                   console.error("Ошибка воспроизведения:", error);
               }); */
        playSound(null, randomTrack);
    }

    // Обновляем состояние
    // const playRandom = () => {
    //     if (tracks.length === 0) return;

    //     // Если все треки проиграны - сбрасываем
    //     if (playedTracks.length >= tracks.length) {
    //         setPlayedTracks([]);
    //     }

    //     // Создаем Set для быстрой проверки
    //     const playedSet = new Set(playedTracks);

    //     // Фильтруем непроигранные треки
    //     const availableTracks = tracks.filter(track => !playedSet.has(track.id));

    //     // Выбираем случайный трек
    //     const randomIndex = Math.floor(Math.random() * availableTracks.length);
    //     const randomTrack = availableTracks[randomIndex];

    //     // Обновляем состояние
    //     setPlayedTracks(prev => [...prev, randomTrack.id]);
    //     setCurrentTrack(randomTrack);
    //     playSound(null, randomTrack);
    // };

    const playFirstSound = (event, track) => {
        if (!audioElement) return;

        if (isPlaying) {
            audioElement.pause();
            setIsPlaying(false);
        } else {
            if (audioContextRef.current.state === 'suspended') {
                audioContextRef.current.resume();
            }

            audioElement.src = DOMAIN + tracks[0].src;

            if (!currentTrack) {
                setCurrentTrack(track);
                setCurrentTrackId(track.id)
            }


            audioElement.play()
                .then(() => {
                    setIsPlaying(true);
                })
                .catch(error => {
                    console.error("Ошибка воспроизведения:", error);
                });
        }
    };

    const playSound = (event, track) => {
        if (!audioElement) return;

        if (currentTrack?.id === track.id && isPlaying) {
            audioElement.pause();
            setIsPlaying(false);
            return;
        }

        if (currentTrack?.id === track.id && !isPlaying) {
            audioElement.play();
            setIsPlaying(true);
            return;
        }

        setCurrentTrack(track);
        setCurrentTrackId(track.id)

        if (audioContextRef.current.state === 'suspended') {
            audioContextRef.current.resume();
        }

        audioElement.src = DOMAIN + track.src;
        audioElement.currentTime = 0;

        audioElement.play()
            .then(() => {
                setIsPlaying(true);
            })
            .catch(error => {
                console.error("Ошибка воспроизведения:", error);
            });
    };

    const stopSound = () => {
        if (audioElement) {
            audioElement.pause();
            audioElement.currentTime = 0;
            setIsPlaying(false);
            setCurrentTrack(null);
            setCurrentTrackId(null)
        }
    };

    const setVolume = (volume) => {
        if (audioElement) {
            audioElement.volume = volume;
        }
    };

    const nextSound = () => {
        if (isShuffleMode) {
            playRandom();
        } else if (currentTrack) {

            const currentIndex = tracks.findIndex(t => t.id === currentTrack.id);
            const nextIndex = (currentIndex + 1) % tracks.length;
            playSound(null, tracks[nextIndex]);
        }
    };

    const deleteSongById = async (id) => {

    }

    const prevSound = () => {
        if (!currentTrack) return;
        const currentIndex = tracks.findIndex(t => t.id === currentTrack.id);
        const prevIndex = (currentIndex - 1 + tracks.length) % tracks.length;
        playSound(null, tracks[prevIndex]);
    };

    const values = {
        isPlaying,
        loading,
        error,
        playFirstSound,
        stopSound,
        nextSound,
        prevSound,
        isShuffleMode,
        toggleShuffle,
        setVolume,
        audioElement,
        tracks,
        currentTrack,
        playSound,
        useSongById,
        getSongById,
        currentTrackId,
        currentTrackForId
    }

    return (
        <SongsContext.Provider value={values}>{children}</SongsContext.Provider>
    )
}

export const useMusicContext = () => useContext(SongsContext)
export const useSongsContext = () => useContext(SongsContext)
