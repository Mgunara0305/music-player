import { createContext, useContext, useEffect, useState } from "react";

export const MusicContext = createContext();

const songs = [
    {
        id: 1,
        title: "Changes",
        artist: "Vuyelwa",
        url: "/songs/01 Vuyelwa Mguni - Changes ( feat Wesley).mp3",
        duration: "3:55"
    },

    {
        id: 2,
        title: "Umona",
        artist: "Vuyelwa",
        url: "/songs/02 Vuyelwa Mguni - Umona (feat 808 Kings, Citizen Gangster, Efen, Lovest, ).mp3",
        duration: "3:07",
    },

    {
        id: 3,
        title: "RIP",
        artist: "Vuyelwa",
        url: "/songs/03 Vuyelwa Mguni - RIP.mp3",
        duration: "2:12",
    },

    {
        id: 4,
        title: "Impiko",
        artist: "Vuyelwa",
        url: "/songs/04 Vuyelwa Mguni - Impiko (feat Citizen Gangster).mp3",
        duration: "3:52",
    },

    {
        id: 5,
        title: "State Of Mind",
        artist: "Vuyelwa",
        url: "/songs/05 Vuyelwa Mguni - State Of Mind.mp3",
        duration: "3:55",
    },

    {
        id: 6,
        title: "The 1 I Truly Had",
        artist: "Vuyelwa",
        url: "/songs/06 Vuyelwa Mguni - The 1 I Truly Had.mp3",
        duration: "3:55",
    },

    {
        id: 7,
        title: "How It Is",
        artist: "Vuyelwa",
        url: "/songs/07 Vuyelwa Mguni X Keezy Guts - How It Is.mp3",
        duration: "3:55",
    },

    {
        id: 8,
        title: "Trenches",
        artist: "Vuyelwa",
        url: "/songs/08 Vuyelwa Mguni X Keezy Guts - Trenches.mp3",
        duration: "3:25",
    },
];

export const MusicProvider = ({children}) => {
    const [allSongs, setAllSongs] = useState(songs);
        const [currentTrack, setCurrentTrack] = useState(songs[0]);
        const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
        const [currentTime, setCurrentTime] = useState(0);
        const [duration, setDuration] = useState(0);
        const [isPlaying, setIsPlaying] = useState(false);
        const [volume, setVolume] = useState(1);
        const [playlists, setPlaylists] = useState([]);


        useEffect(() => {
            const savedPlaylists = localStorage.getItem("musicPlayerPlaylists");
            if (savedPlaylists) {
                const playlists = JSON.parse(savedPlaylists);
                setPlaylists(playlists);
            }
        }, []);

        useEffect(() => {
            if (playlists.length > 0) {
                localStorage.setItem("musicPlayerPlaylists", JSON.stringify(playlists));
            } else {
                localStorage.removeItem("musicPlayerPlaylists");
            }
        }, [playlists]);

        const handlePlaySong = (song, index) => {
            setCurrentTrack(song);
            setCurrentTrackIndex(index); 
            setIsPlaying(false);                                         
        };
    
        const nextTrack = () => {
            setCurrentTrackIndex((prev) => {
                const nextIndex = (prev + 1) % allSongs.length;
                setCurrentTrack(allSongs[nextIndex]);
                return nextIndex;            
            });
            setIsPlaying(false);
        };
    
        const prevTrack = () => {
            setCurrentTrackIndex((prev) => {
                const nextIndex = prev === 0? allSongs.at.length - 1 : prev - 1;
                setCurrentTrack(allSongs[nextIndex]);
                return nextIndex;            
            });
            setIsPlaying(false);
        };
    
        const formatTime = (time) => {
            if (isNaN(time) || time === undefined) return "0:00";
    
            const minutes = Math.floor(time/60);
            const seconds = Math.floor(time%60);  
            
            return `${minutes}:${seconds.toString().padStart(2, "0")}`;
        };

        const createPlaylist = (name) => {
            const newPlaylist = {
                id: Date.now(),
                name, 
                songs: [],
            };
            setPlaylists((prev) => [...prev, newPlaylist]);
        };

        const deletePlaylist = (playlistId) => {
            setPlaylists((prev) => prev.filter((playlist) => playlist.id !== playlistId));
        }


        const addSongToPlaylist = (playlistId, song) => {
            setPlaylists((prev) => 
                prev.map((playlist) => {
                    if (playlist.id === playlistId) {
                        return {
                            ...playlist,
                            songs: [...playlist.songs, song],
                        };
                    }
                    return playlist;
                })
            );
        }
    
        const play = () => setIsPlaying(true);
        const pause = () => setIsPlaying(false);

    return <MusicContext.Provider 
              value={{
                allSongs, 
                handlePlaySong, 
                currentTrackIndex, 
                currentTrack, 
                setCurrentTime, 
                currentTime,
                formatTime,
                duration,
                setDuration,
                nextTrack,
                prevTrack,
                play,
                pause,
                isPlaying,
                volume,
                setVolume,
                playlists,
                createPlaylist,
                addSongToPlaylist,
                deletePlaylist,
              }}
            >{children}
        </MusicContext.Provider>;
};

export const useMusic = () => {
  const contextValue = useContext(MusicContext);
  if (!contextValue) {
    throw new Error("useMusic must be used inside of MusicProvider");
  }

  return contextValue;
};