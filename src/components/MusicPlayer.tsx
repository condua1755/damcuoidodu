import {
  forwardRef,
  useCallback,
  useImperativeHandle,
  useRef,
  useState,
} from "react";
import { motion } from "motion/react";
import { Disc3, Music, Pause } from "lucide-react";

export interface MusicPlayerHandle {
  play: () => void;
  stop: () => void;
}

interface MusicPlayerProps {
  visible?: boolean;
}

export const MusicPlayer = forwardRef<MusicPlayerHandle, MusicPlayerProps>(
  function MusicPlayer({ visible = true }, ref) {
    const audioRef = useRef<HTMLAudioElement>(null);
    const [playing, setPlaying] = useState(false);

    // Phát nhạc
    const playMusic = useCallback(async () => {
      const audio = audioRef.current;
      if (!audio) return;

      try {
        await audio.play();
      } catch (error) {
        console.error("Không thể phát nhạc nền:", error);
        setPlaying(false);
      }
    }, []);

    // Dừng nhạc và đưa về đầu bài
    const stopMusic = useCallback(() => {
      const audio = audioRef.current;
      if (!audio) return;

      audio.pause();
      audio.currentTime = 0;
      setPlaying(false);
    }, []);

    // Cho phép App điều khiển MusicPlayer qua ref
    useImperativeHandle(
      ref,
      () => ({
        play: () => {
          void playMusic();
        },
        stop: stopMusic,
      }),
      [playMusic, stopMusic],
    );

    // Nút bật/tắt nhạc
    const togglePlay = () => {
      const audio = audioRef.current;
      if (!audio) return;

      if (audio.paused) {
        void playMusic();
      } else {
        audio.pause();
      }
    };

    return (
      <>
        {/* MP3 Background */}
        <audio
          ref={audioRef}
          src="/src/assets/music/wedding-song.mp3"
          loop
          preload="auto"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onError={() => {
            console.error("Không tìm thấy file MP3.");
            setPlaying(false);
          }}
        />

        {/* Floating Music Button */}
        {visible && (
          <motion.button
            type="button"
            onClick={togglePlay}
            aria-label={
              playing ? "Tạm dừng nhạc nền đám cưới" : "Phát nhạc nền đám cưới"
            }
            aria-pressed={playing}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.95 }}
            className="
            fixed bottom-5 left-5 z-30
            inline-flex h-11 cursor-pointer
            items-center gap-2.5 rounded-full
            border border-[#DFC59B]/75
            bg-[#2A221B]/90 px-4
            text-xs font-medium text-[#FAF7F2]
            shadow-lg backdrop-blur-md
            transition-colors hover:bg-[#3A2E25]
            focus-visible:outline-2
            focus-visible:outline-offset-2
            focus-visible:outline-[#DFC59B]
          "
          >
            {playing ? (
              <>
                <Disc3
                  className="h-4 w-4 animate-spin text-[#DFC59B]"
                  style={{ animationDuration: "4s" }}
                />
                <span className="hidden sm:inline">Đang phát nhạc</span>
                <Pause className="h-3.5 w-3.5 text-[#DFC59B]" />
              </>
            ) : (
              <>
                <Music className="h-4 w-4 text-[#DFC59B]" />
                <span className="hidden sm:inline">Nhạc nền</span>
              </>
            )}
          </motion.button>
        )}
      </>
    );
  },
);
