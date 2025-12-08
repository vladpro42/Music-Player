import { NEXT_TRACK, PLAY_PAUSE, PLAY_TRACK, PREV_TRACK, SET_TRACKS, SET_VOLUME, TOGGLE_PLAY } from "./songsConstants"



export const initialState = {
    tracks: [{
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
    }],
    isLoading: false,
    error: false,
    volume: 1,
    currentTime: 0,
    isPlaying: false,
    isShuffleMode: false,
    playedTrackIds: [],
    currentTrackId: 1,
    isRepeat: false,
    playlist: []
}





export const songsReducer = (state, action) => {
    switch (action.type) {
        case SET_TRACKS:
            return {
                ...state,
                tracks: action.payload,
                currentTrackId: action.payload[0].id
            }
        case PLAY_TRACK:
            return {
                ...state,
                currentTrackId: action.payload.id,
                isPlaying: true,
                currentTime: 0,
            }
        case PLAY_PAUSE:
            return {
                ...state,
                isPlaying: !state.isPlaying,
                currentTime: 0,
            }

        case NEXT_TRACK: {
            if (!state.currentTrackId) return { ...state }

            const currentIndex = state.playlist.indexOf(state.currentTrackId)
            let nextIndex = currentIndex + 1;

            if (nextIndex > state.playlist.length) {
                if (state.isRepeat) {
                    nextIndex = 0;
                } else {
                    return { ...state, isPlaying: false }
                }
            }
            return {
                ...state, currentTrackId: state.playlist[nextIndex],
                currentTime: 0,
            }


        }

        case PREV_TRACK: {
            if (!state.currentTrackId) return { ...state }
            const currentIndex = state.playlist.indexOf(state.currentTrackId);
            let prevIndex = currentIndex - 1;
            if (prevIndex < 0) {
                prevIndex = state.playlist.length - 1;
            }
            return {
                ...state,
                currentTrackId: state.playlist[prevIndex],
                currentTime: 0
            };

        }

        case SET_VOLUME: {
            return {
                ...state,
            };

        }

        case TOGGLE_PLAY:
            return { ...state, isPlaying: !state.isPlaying };


        default:
            return { ...state }
    }
}
