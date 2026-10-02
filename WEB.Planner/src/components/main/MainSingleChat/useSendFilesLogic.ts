import { handleApiError } from "@/utils/apiErrorHandler";
import React, { useRef, useState, useEffect } from "react";
import { v4 as uuidv4 } from "uuid";
import toast from "react-hot-toast";

export const useSendFilesLogic = () => {
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  const [isRecording, setIsRecording] = useState<boolean>(false);
  const [recordingTime, setRecordingTime] = useState<number>(0);
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | undefined;

    if (isRecording) {
      interval = setInterval(() => {
        setRecordingTime((prev) => prev + 1);
      }, 1000);
    } else {
      setRecordingTime(0);
    }

    return () => clearInterval(interval);
  }, [isRecording]);

  const startRecording = async () => {
    try {
      streamRef.current = await navigator.mediaDevices.getUserMedia({
        audio: true,
      });

      const mediaRecorder = new MediaRecorder(streamRef.current, {
        mimeType: "audio/webm",
      });

      mediaRecorderRef.current = mediaRecorder;
      chunksRef.current = [];

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) {
          chunksRef.current.push(e.data);
        }
      };

      mediaRecorder.start(100);
      setIsRecording(true);
    } catch (err) {
      toast.error("Microphone access denied or not available.");
    }
  };

  const stopRecording = () =>
    new Promise<Blob | null>((resolve) => {
      if (!mediaRecorderRef.current) return resolve(null);

      mediaRecorderRef.current.onstop = () => {
        const blob = new Blob(chunksRef.current, {
          type: "audio/webm",
        });

        setAudioBlob(blob);
        resolve(blob);
        streamRef.current?.getTracks().forEach((t) => t.stop());
      };

      mediaRecorderRef.current.stop();
      setIsRecording(false);
    });
  const stopAndBuildVoiceMessage = async () => {
    const blob = await stopRecording();
    if (!blob) return null;

    const clientMessageId = uuidv4();
    const formData = new FormData();

    formData.append("clientMessageId", clientMessageId);
    formData.append("type", String(2));
    formData.append("content", "");
    formData.append("attachment", blob, "voiceMessage.webm");
    formData.append("attachmentDurationMs", String(recordingTime * 1000));

    return {
      clientMessageId,
      formData,
    };
  };
  const buildImageMessage = async (file: File) => {
    if (!file) return null;

    if (!["image/png", "image/jpeg"].includes(file.type)) {
      alert("Please select a PNG or JPEG image file.");
      return null;
    }

    const clientMessageId = uuidv4();
    const formData = new FormData();

    formData.append("clientMessageId", clientMessageId);
    formData.append("type", String(1));
    formData.append("content", "");
    formData.append("attachment", file, file.name);

    return {
      clientMessageId,
      formData,
    };
  };

  const handlePaste = async (
    e: React.ClipboardEvent,
    handleImageSelected: (file: File) => Promise<void>,
  ) => {
    const clipboardItems = e.clipboardData.files;

    if (!clipboardItems) {
      console.error("Clipboad file not found");
      return;
    }
    try {
      for (const item of clipboardItems) {
        if (item.type.startsWith("image/")) {
          handleImageSelected(item);
        }
      }
    } catch (err) {
      handleApiError(err)
    }
  };

  const reset = () => {
    setAudioBlob(null);
  };

  return {
    startRecording,
    stopRecording,
    isRecording,
    audioBlob,
    reset,
    recordingTime,
    stopAndBuildVoiceMessage,
    buildImageMessage,
    handlePaste,
  };
};
