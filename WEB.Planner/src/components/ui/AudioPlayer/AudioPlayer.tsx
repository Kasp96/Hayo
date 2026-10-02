import { Items } from "@/types";
import styles from "./AudioPlayer.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlay, faStop } from "@fortawesome/free-solid-svg-icons";
import { useAudioPlayerLogic } from "./useAudioPlayerLogic";
import { formatTime } from "@/utils/formatTime";
import { convertHttpsToHttp } from "@/utils/convertHttpsToHttp";

interface Props {
  msg: Items;
  isActive: boolean;
  onPlay: () => void;
  onStop: () => void;
}

export const AudioPlayer = ({ msg, isActive, onPlay, onStop }: Props) => {
  const src = convertHttpsToHttp(msg.attachment?.preSignedUrl);
  const {
    audioRef,
    isPlaying,
    currentTime,
    duration,
    togglePlay,
    barsToRender,
  } = useAudioPlayerLogic(src, isActive);

  const audioDuration = msg.attachment?.durationMs
    ? Math.floor(msg.attachment.durationMs / 1000)
    : 0;
  const displayedTime = isPlaying ? Math.floor(currentTime) : audioDuration;

  return (
    <div className={styles.audioMessage}>
      <button
        className={styles.playBtn}
        onClick={() => {
          if (isPlaying) {
            onStop();
            togglePlay();
          } else {
            onPlay();
            togglePlay();
          }
        }}
      >
        <FontAwesomeIcon icon={isPlaying ? faStop : faPlay} />
      </button>

      <div className={styles.waveform}>
        {barsToRender.map((h, i) => {
          const effectiveDuration =
            Number.isFinite(duration) && duration > 0
              ? duration
              : audioDuration || 1;

          const played =
            isPlaying &&
            (i / barsToRender.length) * effectiveDuration < currentTime;

          return (
            <div
              key={i}
              className={`${styles.bar} ${played ? styles.played : ""}`}
              style={{ height: `${h}%` }}
            />
          );
        })}
      </div>

      <span className={styles.time}>{formatTime(displayedTime)}</span>

      <audio ref={audioRef} src={src} preload="metadata" />
    </div>
  );
};
