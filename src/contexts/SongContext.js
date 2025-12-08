import { createContext, useCallback, useContext, useReducer } from "react";
import { useEffect, useState, useRef } from "react";
import { API_URL, DOMAIN } from "../env";
import { initialState as songsInitialState, songsReducer } from "./SongsReducer";
import { PLAY_TRACK, RESET_PLAYED_TRACKS, SET_CURRENT_TIME, TOGGLE_PLAY } from "./songsConstants";
import { type } from "@testing-library/user-event/dist/type";
import { useEffectEvent } from "react";

const SongsContext = createContext({})

export const SongsProvider = ({ children }) => {

    const [state, dispatch] = useReducer(songsReducer, songsInitialState)
    const { tracks, isLoading, error, currentTime, isPlaying, isShuffleMode, currentTrackId, playedTrackIds, volume } = state
    const audioElementRef = useRef(null);
    const audioContextRef = useRef(null);

    const currentTrack = tracks.find(track => track.id === currentTrackId) || null

    useEffect(() => {
        const audio = new Audio();
        audio.preload = "auto";
        audio.volume = volume
        audioElementRef.current = audio
        try {
            audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)();
        } catch (error) {
            console.warn("Web Audio API не поддерживается:", error);
        }

        return () => {
            if (audioElementRef.current) {
                audioElementRef.current.pause();
                audioElementRef.current = null;
            }
            if (audioContextRef.current) {
                audioContextRef.current.close();
            }
        };
    }, []);

    useEffect(() => {
        console.log(currentTrackId)
        const audio = audioElementRef.current
        if (!audio || !currentTrackId) return;
        console.log(audio)

        if (isPlaying) {
            const playPromise = audio.play();
            if (playPromise !== undefined) {
                playPromise.catch(error => {
                    console.error(console.error("Ошибка воспроизведения:", error))
                    dispatch({ type: TOGGLE_PLAY });
                })
            }
        } else {
            audio.pause();
        }
    }, [isPlaying, currentTrackId])

    useEffect(() => {
        const audio = audioElementRef.current
        if (!audio || !currentTrackId) return;
        // const currentTrack = tracks.find(track => track.id === currentTrackId)
        if (audio.src !== DOMAIN + currentTrack.src) {
            audio.src = DOMAIN + currentTrack.src
            audio.currentTime = 0;
            if (isPlaying) {
                audio.play().catch(console.error)
            }
        }
    }, [currentTrackId])

    const handleEnded = useCallback(() => {
        nextSound()
    }, [isShuffleMode, tracks, currentTrackId, playedTrackIds])

    useEffect(() => {
        const audio = audioElementRef.current
        if (!audio) return;

        const handleTimeUpdate = () => {
            dispatch({ type: SET_CURRENT_TIME, payload: audio.currentTime })
        }

        audio.addEventListener('timeupdate', handleTimeUpdate)
        audio.addEventListener('ended', handleEnded)

        return () => {
            audio.removeEventListener('timeupdate', handleTimeUpdate);
            audio.removeEventListener('ended', handleEnded);
        }

    }, [handleEnded])


    useEffect(() => {
        if (!isPlaying || !currentTrackId) return;
        // const currentTrack = tracks.find(track => track.id === currentTrackId)
        if (currentTime >= currentTrack.duration) {
            nextSound()
        }
    }, [currentTime, isPlaying, currentTrackId])

    const getRandomTrack = useCallback(() => {
        if (tracks.length === 0) return null;

        let availableTracks = tracks;
        if (playedTrackIds.length >= tracks.length) {
            dispatch({ type: RESET_PLAYED_TRACKS });
        } else if (playedTrackIds.length > 0) {
            availableTracks = tracks.filter(track => !playedTrackIds.includes(track.id));
        }

        const randomIndex = Math.floor(Math.random() * availableTracks.length);
        return availableTracks[randomIndex];
    }, [tracks, playedTrackIds]);

    const getNextTrack = useCallback(() => {
        if (!currentTrackId || tracks.length === 0) {
            return null;
        }

        const currentIndex = tracks.findIndex(t => t.id === currentTrackId)
        const nextIndex = (currentIndex + 1) % tracks.length
        return tracks[nextIndex]
    }, [currentTrackId, tracks])

    const getPrevTrack = useCallback(() => {
        if (!currentTrackId || tracks.length === 0) return null;

        const currentIndex = tracks.findIndex(t => t.id === currentTrackId);
        const prevIndex = (currentIndex - 1 + tracks.length) % tracks.length;
        return tracks[prevIndex];
    }, [currentTrackId, tracks]);


    const nextSound = () => { }
    const playFirstSound = () => { }
    const stopSound = () => { }
    const prevSound = () => { }
    const toggleShuffle = () => { }
    const setVolume = () => { }
    const playSound = useCallback((track) => {
        console.log(track)
        if (!track) {
            return;
        }

        const audio = audioElementRef.current

        if (!audio) return

        if (currentTrackId === track.id) {
            dispatch({ type: TOGGLE_PLAY })
            return;
        }

        if (audioContextRef.current && audioContextRef.current.state === 'suspended') {
            audioContextRef.current.resume()
        }

        dispatch({ type: PLAY_TRACK, payload: { id: track.id } })
    }, [currentTrackId])

    const togglePlay = useCallback(() => {
        dispatch({ type: TOGGLE_PLAY });
    }, []);




    const values = {
        isPlaying,
        isLoading,
        error,
        playFirstSound,
        stopSound,
        nextSound,
        prevSound,
        isShuffleMode,
        toggleShuffle,
        setVolume,
        tracks,
        currentTrack,
        playSound,
        currentTrackId,
        togglePlay,
    }

    return (
        <SongsContext.Provider value={values}>{children}</SongsContext.Provider>
    )
}

export const useMusicContext = () => useContext(SongsContext)
export const useSongsContext = () => useContext(SongsContext)
