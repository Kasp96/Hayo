import { Dispatch, SetStateAction } from "react";
import styles from "./ChatFooterAction.module.css";
import { VoiceAndImageMessage } from "@/types";
import { v4 as uuidv4 } from "uuid";
import SEND_IMG from "@/assets/send-icon.svg";
import MICROPHONE_IMG from "@/assets/microphone-icon.svg";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStop } from "@fortawesome/free-solid-svg-icons";
import { formatTime } from "@/utils/formatTime";

interface Props {
  stopAndBuildVoiceMessage: () => Promise<VoiceAndImageMessage | null>;
  sendConversationMessages: (
    conversationId: string,
    clientMessageId: string,
    content: string | FormData,
  ) => Promise<void>;
  conversationId: string;
  inputValue: string;
  setInputValue: Dispatch<SetStateAction<string>>;
  resetTextareaHeight: () => void;
  isRecording: boolean;
  recordingTime: number;
  startRecording: () => Promise<void>;
}

export const ChatFooterAction = ({
  stopAndBuildVoiceMessage,
  sendConversationMessages,
  conversationId,
  inputValue,
  setInputValue,
  resetTextareaHeight,
  isRecording,
  recordingTime,
  startRecording,
}: Props) => {
  const handleStopAndSend = async () => {
    const result = await stopAndBuildVoiceMessage();
    if (!result) return;

    await sendConversationMessages(
      conversationId,
      result.clientMessageId,
      result.formData,
    );
  };

  return (
    <>
      {inputValue ? (
        <img
          onClick={() => {
            const clientMessageId = uuidv4();
            sendConversationMessages(
              conversationId,
              clientMessageId,
              inputValue,
            );
            setInputValue("");
            resetTextareaHeight();
          }}
          className={styles.sendMsg}
          src={SEND_IMG}
          alt="Send"
        />
      ) : isRecording ? (
        <div className={styles.recordAudioBox}>
          <span className={styles.recordingTime}>
            {formatTime(recordingTime)}
          </span>

          <button
            type="button"
            className={styles.stopRecording}
            onClick={handleStopAndSend}
          >
            <FontAwesomeIcon icon={faStop} />
          </button>
        </div>
      ) : (
        <img
          onClick={startRecording}
          className={styles.recordAudio}
          src={MICROPHONE_IMG}
          alt="Record"
        />
      )}
    </>
  );
};
