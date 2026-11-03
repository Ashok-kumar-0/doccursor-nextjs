"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Swal from "sweetalert2";
import {
  completeConsultation,
  getConsultationStatus,
  markConsultationConnected,
  markConsultationDisconnected,
  requestConsultationJoin,
  type ConsultationStatus,
} from "@/services/consultation";
import PrescriptionDraftPanel from "@/components/consultation/PrescriptionDraftPanel";

type Props = {
  appointmentId: string;
};

type DeviceState = {
  camera: boolean;
  microphone: boolean;
};

type ConnectionState =
  | "idle"
  | "connecting"
  | "connected"
  | "reconnecting"
  | "disconnected";

function readableDate(value?: string) {
  if (!value) return "";

  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

function apiErrorMessage(error: any, fallback: string) {
  return error?.response?.data?.message || error?.message || fallback;
}

function formatDuration(totalSeconds: number) {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  if (hours > 0) {
    return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(
      2,
      "0",
    )}:${String(seconds).padStart(2, "0")}`;
  }

  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(
    2,
    "0",
  )}`;
}

function MicIcon({ off = false }: { off?: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3Z"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M5 11v1a7 7 0 0 0 14 0v-1M12 19v3M8 22h8"
      />
      {off ? (
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 3l18 18" />
      ) : null}
    </svg>
  );
}

function CameraIcon({ off = false }: { off?: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
    >
      <rect x="3" y="6" width="13" height="12" rx="3" />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="m16 10 5-3v10l-5-3"
      />
      {off ? (
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 3l18 18" />
      ) : null}
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5 rotate-[135deg]"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M7 4h3l2 5-2 2c1.2 2.5 2.9 4.2 5.5 5.5l2-2 5 2v3c0 1.1-.9 2-2 2C11.4 21.5 2.5 12.6 2.5 3.5c0-1.1.9-2 2-2H7V4Z"
      />
    </svg>
  );
}

function FullscreenIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M8 3H3v5M16 3h5v5M8 21H3v-5M16 21h5v-5"
      />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 3 5 6v5c0 4.8 2.8 8 7 10 4.2-2 7-5.2 7-10V6l-7-3Z"
      />
      <path strokeLinecap="round" strokeLinejoin="round" d="m9 12 2 2 4-4" />
    </svg>
  );
}

export default function SecureConsultationRoom({ appointmentId }: Props) {
  const [status, setStatus] = useState<ConsultationStatus | null>(null);
  const [loading, setLoading] = useState(true);
  const [joining, setJoining] = useState(false);
  const [connected, setConnected] = useState(false);
  const [connectionState, setConnectionState] =
    useState<ConnectionState>("idle");
  const [error, setError] = useState("");
  const [devices, setDevices] = useState<DeviceState>({
    camera: true,
    microphone: true,
  });
  const [remoteParticipantPresent, setRemoteParticipantPresent] =
    useState(false);
  const [callSeconds, setCallSeconds] = useState(0);
  const [showPatientView, setShowPatientView] = useState(true);

  const previewRef = useRef<HTMLVideoElement | null>(null);
  const previewStreamRef = useRef<MediaStream | null>(null);

  const localMediaRef = useRef<HTMLDivElement | null>(null);
  const remoteMediaRef = useRef<HTMLDivElement | null>(null);
  const remoteAudioRef = useRef<HTMLDivElement | null>(null);
  const meetingShellRef = useRef<HTMLDivElement | null>(null);

  const roomRef = useRef<any>(null);
  const livekitRef = useRef<any>(null);
  const connectedRecordedRef = useRef(false);
  const intentionalDisconnectRef = useRef(false);
  const connectedAtRef = useRef<number | null>(null);

  const localRoleLabel = status?.role === "doctor" ? "Doctor" : "Patient";
  const remoteRoleLabel = status?.role === "doctor" ? "Patient" : "Doctor";

  const refreshStatus = useCallback(async () => {
    try {
      const next = await getConsultationStatus(appointmentId);
      setStatus(next);
    } catch (err: any) {
      setError(apiErrorMessage(err, "Unable to load consultation status."));
    } finally {
      setLoading(false);
    }
  }, [appointmentId]);

  const detachElements = useCallback((container: HTMLDivElement | null) => {
    if (!container) return;

    container
      .querySelectorAll("[data-livekit-media='true']")
      .forEach((element) => element.remove());
  }, []);

  const attachVideoTrack = useCallback(
    (
      track: any,
      container: HTMLDivElement | null,
      options: { muted?: boolean; local?: boolean } = {},
    ) => {
      if (!track || !container) return;

      detachElements(container);

      const element = track.attach() as HTMLVideoElement;
      element.setAttribute("data-livekit-media", "true");
      element.setAttribute("playsinline", "true");
      element.autoplay = true;
      element.playsInline = true;
      element.muted = Boolean(options.muted);
      element.className =
        "absolute inset-0 h-full w-full bg-slate-950 object-cover";

      container.appendChild(element);

      const playPromise = element.play?.();
      if (playPromise?.catch) {
        playPromise.catch(() => {
          // Browser may defer playback until a user gesture. LiveKit will retry
          // after the user interacts with the room controls.
        });
      }
    },
    [detachElements],
  );

  const attachAudioTrack = useCallback((track: any) => {
    if (!track || !remoteAudioRef.current) return;

    track.detach().forEach((element: HTMLElement) => element.remove());

    const element = track.attach() as HTMLAudioElement;
    element.setAttribute("data-livekit-media", "true");
    element.autoplay = true;
    element.className = "hidden";
    remoteAudioRef.current.appendChild(element);

    const playPromise = element.play?.();
    if (playPromise?.catch) {
      playPromise.catch(() => {
        // room.startAudio() is also called after connect.
      });
    }
  }, []);

  /**
   * Important:
   * TrackSubscribed / LocalTrackPublished can fire before React has rendered
   * the connected video containers. This method is deliberately re-run after
   * render so existing LiveKit publications are never lost because a ref was
   * temporarily null.
   */
  const syncRoomMedia = useCallback(() => {
    const room = roomRef.current;
    const livekit = livekitRef.current;

    if (!room || !livekit) return;

    const localVideoPublication = Array.from(
      room.localParticipant.videoTrackPublications.values(),
    ).find(
      (publication: any) =>
        publication?.track &&
        publication.track.kind === livekit.Track.Kind.Video,
    ) as any;

    if (localVideoPublication?.track && localMediaRef.current) {
      attachVideoTrack(localVideoPublication.track, localMediaRef.current, {
        muted: true,
        local: true,
      });
    }

    let hasRemoteParticipant = false;
    let remoteVideoAttached = false;

    room.remoteParticipants.forEach((participant: any) => {
      hasRemoteParticipant = true;

      participant.trackPublications.forEach((publication: any) => {
        const track = publication.track;
        if (!track) return;

        if (
          track.kind === livekit.Track.Kind.Video &&
          !remoteVideoAttached &&
          remoteMediaRef.current
        ) {
          attachVideoTrack(track, remoteMediaRef.current, { muted: false });
          remoteVideoAttached = true;
        }

        if (track.kind === livekit.Track.Kind.Audio) {
          attachAudioTrack(track);
        }
      });
    });

    setRemoteParticipantPresent(hasRemoteParticipant);
  }, [attachAudioTrack, attachVideoTrack]);

  const stopPreview = useCallback(() => {
    previewStreamRef.current?.getTracks().forEach((track) => track.stop());
    previewStreamRef.current = null;

    if (previewRef.current) {
      previewRef.current.srcObject = null;
    }
  }, []);

  useEffect(() => {
    refreshStatus();
    const timer = window.setInterval(refreshStatus, 30_000);

    return () => window.clearInterval(timer);
  }, [refreshStatus]);

  useEffect(() => {
    if (connected || !status?.can_join) return;

    let cancelled = false;

    async function startPreview() {
      stopPreview();

      if (!navigator.mediaDevices?.getUserMedia) {
        setError(
          "Camera and microphone access requires a secure HTTPS connection and a supported browser.",
        );
        return;
      }

      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: devices.camera
            ? {
                width: { ideal: 1280 },
                height: { ideal: 720 },
                facingMode: "user",
              }
            : false,
          audio: devices.microphone
            ? {
                echoCancellation: true,
                noiseSuppression: true,
                autoGainControl: true,
              }
            : false,
        });

        if (cancelled) {
          stream.getTracks().forEach((track) => track.stop());
          return;
        }

        previewStreamRef.current = stream;

        if (previewRef.current) {
          previewRef.current.srcObject = stream;
          previewRef.current.muted = true;
          previewRef.current.play().catch(() => {
            // The visible Join button provides the required user gesture.
          });
        }

        setError("");
      } catch (err: any) {
        const name = err?.name;

        if (name === "NotAllowedError") {
          setError(
            "Camera or microphone permission is blocked. Allow both permissions in your browser settings and reload this page.",
          );
        } else if (name === "NotFoundError") {
          setError(
            "No camera or microphone was detected on this device. Connect a device and try again.",
          );
        } else {
          setError(
            "Unable to start the camera or microphone preview. Check device permissions and try again.",
          );
        }
      }
    }

    startPreview();

    return () => {
      cancelled = true;
      stopPreview();
    };
  }, [
    connected,
    devices.camera,
    devices.microphone,
    status?.can_join,
    stopPreview,
  ]);

  useEffect(() => {
    if (!connected) return;

    // Wait until React has committed the connected meeting layout.
    const frame = window.requestAnimationFrame(() => {
      syncRoomMedia();
    });

    const timer = window.setTimeout(syncRoomMedia, 250);

    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(timer);
    };
  }, [connected, syncRoomMedia]);

  useEffect(() => {
    if (!connected) {
      connectedAtRef.current = null;
      setCallSeconds(0);
      return;
    }

    if (!connectedAtRef.current) {
      connectedAtRef.current = Date.now();
    }

    const timer = window.setInterval(() => {
      if (!connectedAtRef.current) return;

      setCallSeconds(
        Math.max(0, Math.floor((Date.now() - connectedAtRef.current) / 1000)),
      );
    }, 1000);

    return () => window.clearInterval(timer);
  }, [connected]);

  useEffect(() => {
    return () => {
      stopPreview();

      const room = roomRef.current;
      if (room) {
        intentionalDisconnectRef.current = true;
        room.disconnect();
      }

      detachElements(localMediaRef.current);
      detachElements(remoteMediaRef.current);
      detachElements(remoteAudioRef.current);
    };
  }, [detachElements, stopPreview]);

  const joinRoom = async () => {
    if (!status?.can_join || joining) return;

    setJoining(true);
    setConnectionState("connecting");
    setError("");

    try {
      stopPreview();

      const credentials = await requestConsultationJoin(appointmentId);
      const livekit = await import("livekit-client");
      livekitRef.current = livekit;

      const room = new livekit.Room({
        adaptiveStream: true,
        dynacast: true,
        videoCaptureDefaults: {
          resolution: livekit.VideoPresets.h720.resolution,
        },
        audioCaptureDefaults: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
        },
      });

      roomRef.current = room;
      intentionalDisconnectRef.current = false;

      room.on(
        livekit.RoomEvent.TrackSubscribed,
        (track: any, _publication: any, _participant: any) => {
          if (track.kind === livekit.Track.Kind.Video) {
            attachVideoTrack(track, remoteMediaRef.current, { muted: false });
          } else if (track.kind === livekit.Track.Kind.Audio) {
            attachAudioTrack(track);
          }

          setRemoteParticipantPresent(true);

          // Re-sync on the next frame as a guard against React ref timing.
          window.requestAnimationFrame(syncRoomMedia);
        },
      );

      room.on(livekit.RoomEvent.TrackUnsubscribed, (track: any) => {
        track.detach().forEach((element: HTMLElement) => element.remove());
        window.requestAnimationFrame(syncRoomMedia);
      });

      room.on(livekit.RoomEvent.LocalTrackPublished, (publication: any) => {
        if (
          publication.track?.kind === livekit.Track.Kind.Video &&
          localMediaRef.current
        ) {
          attachVideoTrack(publication.track, localMediaRef.current, {
            muted: true,
            local: true,
          });
        }

        window.requestAnimationFrame(syncRoomMedia);
      });

      room.on(livekit.RoomEvent.LocalTrackUnpublished, (publication: any) => {
        publication.track
          ?.detach()
          ?.forEach((element: HTMLElement) => element.remove());
        window.requestAnimationFrame(syncRoomMedia);
      });

      room.on(livekit.RoomEvent.ParticipantConnected, () => {
        setRemoteParticipantPresent(true);
        window.requestAnimationFrame(syncRoomMedia);
      });

      room.on(livekit.RoomEvent.ParticipantDisconnected, () => {
        const hasRemoteParticipants = room.remoteParticipants.size > 0;
        setRemoteParticipantPresent(hasRemoteParticipants);

        if (!hasRemoteParticipants) {
          detachElements(remoteMediaRef.current);
        }

        window.requestAnimationFrame(syncRoomMedia);
      });

      room.on(livekit.RoomEvent.Reconnecting, () => {
        setConnectionState("reconnecting");
      });

      room.on(livekit.RoomEvent.Reconnected, () => {
        setConnectionState("connected");
        window.setTimeout(syncRoomMedia, 100);
      });

      room.on(livekit.RoomEvent.MediaDevicesError, (mediaError: any) => {
        setError(
          mediaError?.message ||
            "A camera or microphone error occurred. Check browser permissions and device availability.",
        );
      });

      room.on(livekit.RoomEvent.ConnectionQualityChanged, () => {
        // Reserved for future per-participant network quality UI.
      });

      room.on(livekit.RoomEvent.Disconnected, async () => {
        setConnected(false);
        setConnectionState("disconnected");
        setRemoteParticipantPresent(false);

        detachElements(localMediaRef.current);
        detachElements(remoteMediaRef.current);
        detachElements(remoteAudioRef.current);

        if (connectedRecordedRef.current) {
          connectedRecordedRef.current = false;

          try {
            await markConsultationDisconnected(appointmentId);
          } catch {
            // Reporting must never prevent UI recovery.
          }
        }

        if (!intentionalDisconnectRef.current) {
          setError(
            "The video connection ended unexpectedly. Check your internet connection and use Rejoin while the consultation window is still open.",
          );
        }

        await refreshStatus();
      });

      await room.connect(
        credentials.server_url,
        credentials.participant_token,
        {
          autoSubscribe: true,
        },
      );

      await room.localParticipant.setCameraEnabled(devices.camera);
      await room.localParticipant.setMicrophoneEnabled(devices.microphone);

      // Mobile Safari/Chrome may require audio playback to be resumed after
      // the user clicks Join.
      try {
        await room.startAudio();
      } catch {
        // The participant can still use the call; another interaction can
        // resume audio if the browser requires it.
      }

      setConnected(true);
      setConnectionState("connected");
      connectedRecordedRef.current = true;
      intentionalDisconnectRef.current = false;
      connectedAtRef.current = Date.now();

      // React must first render the video containers. The effect above and
      // these delayed syncs make the attachment deterministic.
      window.requestAnimationFrame(syncRoomMedia);
      window.setTimeout(syncRoomMedia, 200);
      window.setTimeout(syncRoomMedia, 700);

      await markConsultationConnected(appointmentId);
      await refreshStatus();
    } catch (err: any) {
      const message = apiErrorMessage(
        err,
        "Unable to join the secure consultation.",
      );

      setError(message);
      setConnected(false);
      setConnectionState("disconnected");

      const room = roomRef.current;
      roomRef.current = null;

      try {
        room?.disconnect();
      } catch {
        // Ignore cleanup failure.
      }

      await refreshStatus();
    } finally {
      setJoining(false);
    }
  };

  const toggleCamera = async () => {
    const room = roomRef.current;
    const next = !devices.camera;

    setDevices((current) => ({ ...current, camera: next }));

    if (!room) return;

    try {
      await room.localParticipant.setCameraEnabled(next);
      window.setTimeout(syncRoomMedia, 100);
    } catch (err: any) {
      setDevices((current) => ({ ...current, camera: !next }));
      setError(apiErrorMessage(err, "Unable to change camera state."));
    }
  };

  const toggleMicrophone = async () => {
    const room = roomRef.current;
    const next = !devices.microphone;

    setDevices((current) => ({ ...current, microphone: next }));

    if (!room) return;

    try {
      await room.localParticipant.setMicrophoneEnabled(next);

      if (next) {
        try {
          await room.startAudio();
        } catch {
          // Browser may still require another interaction.
        }
      }
    } catch (err: any) {
      setDevices((current) => ({ ...current, microphone: !next }));
      setError(apiErrorMessage(err, "Unable to change microphone state."));
    }
  };

  const disconnectLocalRoom = async () => {
    const room = roomRef.current;

    intentionalDisconnectRef.current = true;
    roomRef.current = null;

    try {
      room?.disconnect();
    } finally {
      detachElements(localMediaRef.current);
      detachElements(remoteMediaRef.current);
      detachElements(remoteAudioRef.current);

      setConnected(false);
      setConnectionState("disconnected");
      setRemoteParticipantPresent(false);
      await refreshStatus();
    }
  };

  const leaveCall = async () => {
    const result = await Swal.fire({
      title: "Leave consultation?",
      text: "You can rejoin while the consultation window remains open.",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Leave call",
      cancelButtonText: "Stay",
      reverseButtons: true,
      focusCancel: true,
      customClass: {
        popup: "rounded-3xl",
        confirmButton:
          "rounded-xl bg-red-600 px-5 py-2.5 font-semibold text-white",
        cancelButton:
          "rounded-xl bg-slate-100 px-5 py-2.5 font-semibold text-slate-700",
      },
      buttonsStyling: false,
    });

    if (!result.isConfirmed) return;

    await disconnectLocalRoom();
  };

  const endConsultation = async () => {
    const result = await Swal.fire({
      title: "End consultation for everyone?",
      html: `
        <div style="text-align:left;line-height:1.6;color:#475569">
          This will end the secure room for both participants and mark
          appointment <strong>#${appointmentId}</strong> as completed.
          <br/><br/>
          Only end the consultation after the clinical discussion is finished.
        </div>
      `,
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "End consultation",
      cancelButtonText: "Continue meeting",
      reverseButtons: true,
      focusCancel: true,
      customClass: {
        popup: "rounded-3xl",
        confirmButton:
          "rounded-xl bg-red-600 px-5 py-2.5 font-semibold text-white",
        cancelButton:
          "rounded-xl bg-slate-100 px-5 py-2.5 font-semibold text-slate-700",
      },
      buttonsStyling: false,
    });

    if (!result.isConfirmed) return;

    setJoining(true);

    try {
      await completeConsultation(appointmentId);

      intentionalDisconnectRef.current = true;

      try {
        roomRef.current?.disconnect();
      } catch {
        // Continue with local cleanup.
      }

      roomRef.current = null;
      detachElements(localMediaRef.current);
      detachElements(remoteMediaRef.current);
      detachElements(remoteAudioRef.current);

      setConnected(false);
      setConnectionState("disconnected");
      setRemoteParticipantPresent(false);

      await refreshStatus();

      await Swal.fire({
        title: "Consultation completed",
        text: "The secure video consultation has been ended successfully.",
        icon: "success",
        confirmButtonText: "Done",
        customClass: {
          popup: "rounded-3xl",
          confirmButton:
            "rounded-xl bg-blue-600 px-6 py-2.5 font-semibold text-white",
        },
        buttonsStyling: false,
      });
    } catch (err: any) {
      const message = apiErrorMessage(
        err,
        "Unable to complete the consultation.",
      );

      setError(message);

      await Swal.fire({
        title: "Unable to end consultation",
        text: message,
        icon: "error",
        confirmButtonText: "OK",
        customClass: {
          popup: "rounded-3xl",
          confirmButton:
            "rounded-xl bg-slate-900 px-6 py-2.5 font-semibold text-white",
        },
        buttonsStyling: false,
      });
    } finally {
      setJoining(false);
    }
  };

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await meetingShellRef.current?.requestFullscreen?.();
      } else {
        await document.exitFullscreen?.();
      }
    } catch {
      // Fullscreen is optional and not supported equally on every mobile browser.
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-slate-950 px-4 text-white">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-white/15 border-t-blue-500" />
          <p className="mt-4 text-sm font-medium text-slate-300">
            Checking secure consultation access…
          </p>
        </div>
      </div>
    );
  }

  if (!status) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-slate-50 px-4">
        <div className="w-full max-w-lg rounded-3xl border border-red-200 bg-white p-6 shadow-xl shadow-slate-200/60">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-red-50 text-red-600">
            !
          </div>
          <h1 className="mt-4 text-center text-xl font-bold text-slate-900">
            Consultation unavailable
          </h1>
          <p className="mt-2 text-center text-sm leading-6 text-slate-600">
            {error || "This secure consultation cannot be opened right now."}
          </p>
        </div>
      </div>
    );
  }

  if (connected) {
    return (
      <div
        ref={meetingShellRef}
        className="min-h-screen bg-[#0b0d10] text-white"
      >
        <div ref={remoteAudioRef} className="hidden" />

        <div className="mx-auto flex min-h-screen max-w-[1800px] flex-col">
          <header className="flex min-h-16 flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#0b0d10]/95 px-4 py-3 backdrop-blur-xl sm:px-6">
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-10 w-10 flex-none items-center justify-center rounded-xl bg-blue-600 shadow-lg shadow-blue-600/20">
                <ShieldIcon />
              </div>

              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="truncate text-sm font-semibold sm:text-base">
                    Secure Consultation
                  </h1>

                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2 py-1 text-[10px] font-semibold text-emerald-300 sm:text-xs">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    {connectionState === "reconnecting"
                      ? "Reconnecting"
                      : "Live"}
                  </span>
                </div>

                <p className="mt-0.5 truncate text-xs text-slate-400">
                  Appointment #{appointmentId} · {formatDuration(callSeconds)}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div className="hidden items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-300 sm:flex">
                <ShieldIcon />
                Private encrypted session
              </div>

              <button
                type="button"
                onClick={toggleFullscreen}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-200 transition hover:bg-white/10"
                aria-label="Toggle fullscreen"
              >
                <FullscreenIcon />
              </button>

              {status.role === "doctor" && (
                <button
                  type="button"
                  onClick={() => setShowPatientView((current) => !current)}
                  className="inline-flex h-10 items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 text-xs font-semibold text-slate-200 transition hover:bg-white/10"
                >
                  <span>
                    {showPatientView ? "Hide patient" : "Show patient"}
                  </span>
                </button>
              )}
            </div>
          </header>

          {error ? (
            <div className="mx-3 mt-3 rounded-2xl border border-amber-400/25 bg-amber-400/10 px-4 py-3 text-sm text-amber-100 sm:mx-6">
              {error}
            </div>
          ) : null}

          <main className="flex min-h-0 flex-1 overflow-hidden px-3 py-3 lg:px-5 lg:py-4">
            <div
              className={`grid min-h-0 w-full flex-1 gap-3 ${
                status.role === "doctor"
                  ? "grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(390px,460px)]"
                  : "grid-cols-1"
              }`}
            >
              {/* VIDEO WORKSPACE */}
              <section className="relative min-h-[45vh] min-w-0 overflow-hidden rounded-2xl border border-white/10 bg-[#15181d] lg:min-h-0">
                {/* Patient video remains mounted even when hidden */}
                <div
                  className={`absolute inset-0 ${
                    showPatientView ? "block" : "hidden"
                  }`}
                >
                  <div
                    ref={remoteMediaRef}
                    className="absolute inset-0 overflow-hidden bg-[#15181d]"
                  />

                  {!remoteParticipantPresent && (
                    <div className="absolute inset-0 z-10 flex items-center justify-center bg-[#15181d] p-6 text-center">
                      <div>
                        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-blue-500/30 to-cyan-400/10 ring-1 ring-white/10">
                          <span className="text-2xl font-bold text-blue-100">
                            {remoteRoleLabel.charAt(0)}
                          </span>
                        </div>

                        <p className="mt-4 font-semibold text-white">
                          Waiting for {remoteRoleLabel.toLowerCase()}
                        </p>

                        <p className="mt-1 text-sm text-slate-400">
                          Their video will appear automatically when they join.
                        </p>
                      </div>
                    </div>
                  )}

                  <div className="absolute bottom-3 left-3 z-20 rounded-lg bg-black/55 px-3 py-2 text-xs font-semibold text-white backdrop-blur-md">
                    {remoteRoleLabel}
                    {remoteParticipantPresent && (
                      <span className="ml-2 inline-block h-2 w-2 rounded-full bg-emerald-400" />
                    )}
                  </div>
                </div>

                {/* Hidden patient view placeholder */}
                {!showPatientView && (
                  <div className="absolute inset-0 flex items-center justify-center bg-[#15181d]">
                    <div className="text-center">
                      <ShieldIcon />
                      <p className="mt-3 text-sm font-medium text-slate-300">
                        Patient video hidden
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        The consultation is still connected.
                      </p>
                    </div>
                  </div>
                )}

                {/* Doctor's floating self-view */}
                <div className="absolute bottom-4 right-4 z-30 w-36 overflow-hidden rounded-xl border border-white/20 bg-[#25282d] shadow-2xl sm:w-48 lg:w-44 xl:w-52">
                  <div className="relative aspect-video">
                    <div
                      ref={localMediaRef}
                      className="absolute inset-0 overflow-hidden bg-[#25282d]"
                    />

                    {!devices.camera && (
                      <div className="absolute inset-0 flex items-center justify-center bg-[#25282d]">
                        <span className="text-xl font-bold text-white">
                          {localRoleLabel.charAt(0)}
                        </span>
                      </div>
                    )}

                    <div className="absolute bottom-0 left-0 right-0 bg-black/50 px-2 py-1 text-[10px] font-semibold text-white">
                      You · {localRoleLabel}
                      {!devices.microphone && (
                        <span className="ml-1 text-red-300">Muted</span>
                      )}
                    </div>
                  </div>
                </div>
              </section>

              {/* PRESCRIPTION WORKSPACE */}
              {status.role === "doctor" && (
                <aside className="flex min-h-[500px] min-w-0 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white text-slate-900 shadow-2xl shadow-black/20 lg:min-h-0">
                  <PrescriptionDraftPanel appointmentId={appointmentId} />
                </aside>
              )}
            </div>
          </main>

          <footer className="sticky bottom-0 z-40 border-t border-white/10 bg-[#0b0d10]/95 px-3 py-3 backdrop-blur-xl sm:px-6 sm:py-4">
            <div className="mx-auto flex max-w-5xl items-center justify-center gap-2 sm:gap-3">
              <button
                type="button"
                onClick={toggleMicrophone}
                className={`inline-flex h-12 min-w-12 items-center justify-center gap-2 rounded-full px-3 text-sm font-semibold transition sm:h-13 sm:px-5 ${
                  devices.microphone
                    ? "bg-[#25282d] text-white hover:bg-[#30343a]"
                    : "bg-red-600 text-white hover:bg-red-500"
                }`}
                aria-label={
                  devices.microphone ? "Mute microphone" : "Unmute microphone"
                }
              >
                <MicIcon off={!devices.microphone} />
                <span className="hidden sm:inline">
                  {devices.microphone ? "Mute" : "Unmute"}
                </span>
              </button>

              <button
                type="button"
                onClick={toggleCamera}
                className={`inline-flex h-12 min-w-12 items-center justify-center gap-2 rounded-full px-3 text-sm font-semibold transition sm:h-13 sm:px-5 ${
                  devices.camera
                    ? "bg-[#25282d] text-white hover:bg-[#30343a]"
                    : "bg-red-600 text-white hover:bg-red-500"
                }`}
                aria-label={
                  devices.camera ? "Turn camera off" : "Turn camera on"
                }
              >
                <CameraIcon off={!devices.camera} />
                <span className="hidden sm:inline">
                  {devices.camera ? "Camera" : "Camera off"}
                </span>
              </button>

              {status.role === "doctor" ? (
                <button
                  type="button"
                  disabled={joining}
                  onClick={endConsultation}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-red-600 px-4 text-sm font-semibold text-white transition hover:bg-red-500 disabled:cursor-not-allowed disabled:opacity-50 sm:h-13 sm:px-6"
                >
                  <PhoneIcon />
                  <span className="hidden xs:inline sm:inline">
                    End consultation
                  </span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={leaveCall}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-red-600 px-4 text-sm font-semibold text-white transition hover:bg-red-500 sm:h-13 sm:px-6"
                >
                  <PhoneIcon />
                  <span className="hidden xs:inline sm:inline">Leave call</span>
                </button>
              )}
            </div>

            <p className="mt-2 text-center text-[10px] text-slate-500 sm:text-xs">
              Keep this tab open during the consultation. Camera and microphone
              access are used only for this secure session.
            </p>
          </footer>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f5f7fb] px-3 py-5 sm:px-6 sm:py-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
              <ShieldIcon />
              Private teleconsultation
            </div>

            <h1 className="mt-3 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
              Ready to join?
            </h1>

            <p className="mt-1 max-w-2xl text-sm leading-6 text-slate-600">
              Check your camera and microphone before entering the consultation.
              Your personal phone number and email are not shared.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">
              Appointment
            </p>
            <p className="mt-1 text-sm font-bold text-slate-900">
              #{appointmentId}
            </p>
          </div>
        </div>

        {error ? (
          <div className="mb-4 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-6 text-amber-900 shadow-sm">
            {error}
          </div>
        ) : null}

        <div className="grid gap-5 lg:grid-cols-[minmax(0,1.45fr)_minmax(320px,0.55fr)]">
          <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-200/40">
            <div className="relative aspect-video overflow-hidden bg-slate-950">
              {status.can_join ? (
                <>
                  <video
                    ref={previewRef}
                    autoPlay
                    playsInline
                    muted
                    className="h-full w-full object-cover"
                  />

                  {!devices.camera ? (
                    <div className="absolute inset-0 flex items-center justify-center bg-slate-900 p-6 text-center">
                      <div>
                        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-slate-800 text-2xl font-bold text-slate-200">
                          {localRoleLabel.charAt(0)}
                        </div>
                        <p className="mt-4 font-semibold text-white">
                          Camera is off
                        </p>
                      </div>
                    </div>
                  ) : null}

                  <div className="absolute bottom-3 left-3 rounded-lg bg-black/55 px-2.5 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
                    You · {localRoleLabel}
                  </div>
                </>
              ) : (
                <div className="flex h-full items-center justify-center p-8 text-center text-slate-300">
                  <div>
                    <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-white/10">
                      <ShieldIcon />
                    </div>
                    <p className="mt-4 font-semibold">
                      Camera preview becomes available when the room opens.
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 border-t border-slate-100 p-4">
              <button
                type="button"
                onClick={() =>
                  setDevices((current) => ({
                    ...current,
                    microphone: !current.microphone,
                  }))
                }
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-semibold transition ${
                  devices.microphone
                    ? "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                    : "border-red-200 bg-red-50 text-red-700"
                }`}
              >
                <MicIcon off={!devices.microphone} />
                {devices.microphone ? "Microphone on" : "Microphone off"}
              </button>

              <button
                type="button"
                onClick={() =>
                  setDevices((current) => ({
                    ...current,
                    camera: !current.camera,
                  }))
                }
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-semibold transition ${
                  devices.camera
                    ? "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                    : "border-red-200 bg-red-50 text-red-700"
                }`}
              >
                <CameraIcon off={!devices.camera} />
                {devices.camera ? "Camera on" : "Camera off"}
              </button>
            </div>
          </section>

          <aside className="flex flex-col rounded-3xl border border-slate-200 bg-white p-5 shadow-xl shadow-slate-200/40 sm:p-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-600">
                Secure online consultation
              </p>

              <h2 className="mt-2 text-xl font-bold text-slate-950">
                {status.role === "doctor"
                  ? "Start patient consultation"
                  : "Join your doctor"}
              </h2>

              <p className="mt-2 text-sm leading-6 text-slate-600">
                {status.join_message}
              </p>
            </div>

            <div className="mt-6 space-y-4 rounded-2xl bg-slate-50 p-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  Scheduled
                </p>
                <p className="mt-1 text-sm font-semibold text-slate-900">
                  {readableDate(status.scheduled_start)}
                </p>
              </div>

              <div className="h-px bg-slate-200" />

              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  Secure access window
                </p>
                <p className="mt-1 text-xs leading-5 text-slate-600">
                  Opens {readableDate(status.join_available_at)}
                  <br />
                  Closes {readableDate(status.join_closes_at)}
                </p>
              </div>
            </div>

            <div className="mt-5 rounded-2xl border border-emerald-100 bg-emerald-50 p-4">
              <div className="flex gap-3">
                <div className="mt-0.5 flex h-8 w-8 flex-none items-center justify-center rounded-lg bg-emerald-100 text-emerald-700">
                  <ShieldIcon />
                </div>
                <div>
                  <p className="text-sm font-semibold text-emerald-950">
                    Secure session
                  </p>
                  <p className="mt-1 text-xs leading-5 text-emerald-800">
                    Access is validated using your logged-in account,
                    appointment ownership, payment status, and scheduled time.
                  </p>
                </div>
              </div>
            </div>

            <button
              type="button"
              disabled={!status.can_join || joining}
              onClick={joinRoom}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-blue-600 px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:shadow-none"
            >
              <CameraIcon />
              {joining
                ? "Connecting securely…"
                : status.role === "doctor"
                  ? "Start consultation"
                  : "Join consultation"}
            </button>

            {status.session?.status === "completed" ? (
              <p className="mt-3 rounded-xl bg-emerald-50 px-3 py-2 text-center text-xs font-semibold text-emerald-700">
                This consultation has been completed.
              </p>
            ) : null}
          </aside>
        </div>
      </div>
    </div>
  );
}
