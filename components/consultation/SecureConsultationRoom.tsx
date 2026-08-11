"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  completeConsultation,
  getConsultationStatus,
  markConsultationConnected,
  markConsultationDisconnected,
  requestConsultationJoin,
  type ConsultationStatus,
} from "@/services/consultation";

type Props = {
  appointmentId: string;
};

type DeviceState = {
  camera: boolean;
  microphone: boolean;
};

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

export default function SecureConsultationRoom({ appointmentId }: Props) {
  const [status, setStatus] = useState<ConsultationStatus | null>(null);
  const [loading, setLoading] = useState(true);
  const [joining, setJoining] = useState(false);
  const [connected, setConnected] = useState(false);
  const [error, setError] = useState("");
  const [devices, setDevices] = useState<DeviceState>({ camera: true, microphone: true });
  const [previewStream, setPreviewStream] = useState<MediaStream | null>(null);
  const [roomInstance, setRoomInstance] = useState<any>(null);

  const previewRef = useRef<HTMLVideoElement | null>(null);
  const localMediaRef = useRef<HTMLDivElement | null>(null);
  const remoteMediaRef = useRef<HTMLDivElement | null>(null);
  const connectedRecordedRef = useRef(false);
  const intentionalDisconnectRef = useRef(false);

  const refreshStatus = useCallback(async () => {
    try {
      const next = await getConsultationStatus(appointmentId);
      setStatus(next);
      setError("");
    } catch (err: any) {
      setError(apiErrorMessage(err, "Unable to load consultation status."));
    } finally {
      setLoading(false);
    }
  }, [appointmentId]);

  useEffect(() => {
    refreshStatus();
    const timer = window.setInterval(refreshStatus, 30_000);
    return () => window.clearInterval(timer);
  }, [refreshStatus]);

  useEffect(() => {
    if (connected || !status?.can_join) return;

    let active = true;
    let streamForThisEffect: MediaStream | null = null;

    navigator.mediaDevices
      ?.getUserMedia({ video: devices.camera, audio: devices.microphone })
      .then((stream) => {
        streamForThisEffect = stream;
        if (!active) {
          stream.getTracks().forEach((track) => track.stop());
          return;
        }
        setPreviewStream(stream);
        if (previewRef.current) {
          previewRef.current.srcObject = stream;
        }
      })
      .catch(() => {
        if (active) {
          setError("Camera or microphone permission is blocked. You can adjust permissions in your browser before joining.");
        }
      });

    return () => {
      active = false;
      streamForThisEffect?.getTracks().forEach((track) => track.stop());
    };
  }, [connected, status?.can_join, devices.camera, devices.microphone]);

  useEffect(() => {
    return () => {
      previewStream?.getTracks().forEach((track) => track.stop());
      if (roomInstance) {
        intentionalDisconnectRef.current = true;
        roomInstance.disconnect();
      }
    };
  }, [previewStream, roomInstance]);

  const stopPreview = () => {
    previewStream?.getTracks().forEach((track) => track.stop());
    setPreviewStream(null);
    if (previewRef.current) previewRef.current.srcObject = null;
  };

  const attachTrack = (track: any, container: HTMLDivElement | null, local = false) => {
    if (!track || !container) return;

    const element = track.attach();

    if (track.kind === "audio") {
      element.setAttribute("data-consult-audio", "true");
      element.className = "hidden";
      container.appendChild(element);
      return;
    }

    container.querySelector('[data-consult-video="true"]')?.remove();
    container.querySelector('[data-consult-placeholder="true"]')?.remove();
    element.setAttribute("data-consult-video", "true");
    element.className = "h-full w-full object-cover";
    container.appendChild(element);
  };

  const joinRoom = async () => {
    if (!status?.can_join) return;
    setJoining(true);
    setError("");

    try {
      stopPreview();
      const credentials = await requestConsultationJoin(appointmentId);
      const livekit = await import("livekit-client");
      const room = new livekit.Room({ adaptiveStream: true, dynacast: true });

      room.on(livekit.RoomEvent.TrackSubscribed, (track: any) => {
        attachTrack(track, remoteMediaRef.current, false);
      });

      room.on(livekit.RoomEvent.TrackUnsubscribed, (track: any) => {
        track.detach().forEach((element: HTMLElement) => element.remove());
      });

      room.on(livekit.RoomEvent.LocalTrackPublished, (publication: any) => {
        if (publication.track?.kind === livekit.Track.Kind.Video) {
          attachTrack(publication.track, localMediaRef.current, true);
        }
      });

      room.on(livekit.RoomEvent.Disconnected, async () => {
        setConnected(false);
        if (connectedRecordedRef.current) {
          connectedRecordedRef.current = false;
          try {
            await markConsultationDisconnected(appointmentId);
          } catch {
            // Disconnect reporting must not block the user from leaving the call.
          }
        }
        if (!intentionalDisconnectRef.current) {
          setError("The video connection ended. You can safely rejoin while the consultation window remains open.");
        }
        await refreshStatus();
      });

      await room.connect(credentials.server_url, credentials.participant_token);
      await room.localParticipant.setCameraEnabled(devices.camera);
      await room.localParticipant.setMicrophoneEnabled(devices.microphone);

      room.remoteParticipants.forEach((participant: any) => {
        participant.trackPublications.forEach((publication: any) => {
          if (publication.track) attachTrack(publication.track, remoteMediaRef.current, false);
        });
      });

      room.localParticipant.videoTrackPublications.forEach((publication: any) => {
        if (publication.track) attachTrack(publication.track, localMediaRef.current, true);
      });

      setRoomInstance(room);
      setConnected(true);
      connectedRecordedRef.current = true;
      intentionalDisconnectRef.current = false;
      await markConsultationConnected(appointmentId);
      await refreshStatus();
    } catch (err: any) {
      setError(apiErrorMessage(err, "Unable to join the secure consultation."));
      await refreshStatus();
    } finally {
      setJoining(false);
    }
  };

  const toggleCamera = async () => {
    const next = !devices.camera;
    setDevices((current) => ({ ...current, camera: next }));
    if (roomInstance) await roomInstance.localParticipant.setCameraEnabled(next);
  };

  const toggleMicrophone = async () => {
    const next = !devices.microphone;
    setDevices((current) => ({ ...current, microphone: next }));
    if (roomInstance) await roomInstance.localParticipant.setMicrophoneEnabled(next);
  };

  const leaveCall = async () => {
    intentionalDisconnectRef.current = true;
    roomInstance?.disconnect();
    setRoomInstance(null);
    setConnected(false);
    await refreshStatus();
  };

  const endConsultation = async () => {
    if (!window.confirm("End this consultation for both participants and mark the appointment completed?")) return;
    setJoining(true);
    try {
      await completeConsultation(appointmentId);
      intentionalDisconnectRef.current = true;
      roomInstance?.disconnect();
      setRoomInstance(null);
      setConnected(false);
      await refreshStatus();
    } catch (err: any) {
      setError(apiErrorMessage(err, "Unable to complete the consultation."));
    } finally {
      setJoining(false);
    }
  };

  if (loading) {
    return <div className="mx-auto max-w-5xl p-8 text-center text-slate-600">Checking secure consultation access…</div>;
  }

  if (!status) {
    return (
      <div className="mx-auto max-w-3xl p-8">
        <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-red-800">{error || "Consultation unavailable."}</div>
      </div>
    );
  }

  if (connected) {
    return (
      <div className="min-h-screen bg-slate-950 p-3 text-white sm:p-5">
        <div className="mx-auto flex max-w-7xl flex-col gap-3">
          <header className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-sky-300">Secure online consultation</p>
              <p className="mt-1 text-sm text-slate-300">Appointment #{appointmentId} · {status.role === "doctor" ? "Doctor" : "Patient"}</p>
            </div>
            <div className="rounded-full bg-emerald-400/15 px-3 py-1 text-xs font-medium text-emerald-300">Encrypted media session</div>
          </header>

          {error ? <div className="rounded-xl border border-amber-400/30 bg-amber-400/10 px-4 py-3 text-sm text-amber-100">{error}</div> : null}

          <div className="relative min-h-[62vh] overflow-hidden rounded-3xl border border-white/10 bg-slate-900 shadow-2xl">
            <div ref={remoteMediaRef} className="absolute inset-0 flex items-center justify-center bg-slate-900">
              <div data-consult-placeholder="true" className="text-center text-slate-400">
                <div className="mx-auto mb-3 h-14 w-14 animate-pulse rounded-full bg-slate-800" />
                Waiting for the other participant…
              </div>
            </div>
            <div className="absolute bottom-4 right-4 h-32 w-44 overflow-hidden rounded-2xl border border-white/20 bg-slate-800 shadow-xl sm:h-44 sm:w-60" ref={localMediaRef}>
              {!devices.camera ? <div className="flex h-full items-center justify-center text-xs text-slate-300">Camera off</div> : null}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-3">
            <button onClick={toggleMicrophone} className="rounded-xl bg-white/10 px-5 py-3 text-sm font-medium hover:bg-white/15">
              {devices.microphone ? "Mute microphone" : "Unmute microphone"}
            </button>
            <button onClick={toggleCamera} className="rounded-xl bg-white/10 px-5 py-3 text-sm font-medium hover:bg-white/15">
              {devices.camera ? "Turn camera off" : "Turn camera on"}
            </button>
            {status.role === "doctor" ? (
              <button disabled={joining} onClick={endConsultation} className="rounded-xl bg-red-600 px-5 py-3 text-sm font-semibold hover:bg-red-500 disabled:opacity-50">
                End consultation
              </button>
            ) : (
              <button onClick={leaveCall} className="rounded-xl bg-red-600 px-5 py-3 text-sm font-semibold hover:bg-red-500">
                Leave call
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6">
      <div className="mx-auto max-w-5xl">
        <div className="mb-5 rounded-3xl bg-gradient-to-r from-blue-700 to-sky-600 p-6 text-white shadow-xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-100">Private teleconsultation</p>
          <h1 className="mt-2 text-2xl font-semibold">Secure online consultation</h1>
          <p className="mt-2 text-sm text-blue-50/90">Your personal phone number and email are not shared with the other participant.</p>
        </div>

        {error ? <div className="mb-4 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">{error}</div> : null}

        <div className="grid gap-5 lg:grid-cols-[1.3fr_0.7fr]">
          <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
            <div className="aspect-video bg-slate-900">
              {status.can_join ? (
                <video ref={previewRef} autoPlay playsInline muted className="h-full w-full object-cover" />
              ) : (
                <div className="flex h-full items-center justify-center p-8 text-center text-slate-300">
                  <div>
                    <div className="mx-auto mb-4 h-16 w-16 rounded-full bg-white/10" />
                    <p className="font-medium">Camera preview becomes available when the secure room opens.</p>
                  </div>
                </div>
              )}
            </div>
            <div className="flex flex-wrap gap-3 p-4">
              <button onClick={() => setDevices((v) => ({ ...v, microphone: !v.microphone }))} className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700">
                Microphone: {devices.microphone ? "On" : "Off"}
              </button>
              <button onClick={() => setDevices((v) => ({ ...v, camera: !v.camera }))} className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700">
                Camera: {devices.camera ? "On" : "Off"}
              </button>
            </div>
          </section>

          <aside className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="space-y-4 text-sm">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Scheduled</p>
                <p className="mt-1 font-semibold text-slate-900">{readableDate(status.scheduled_start)}</p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Access</p>
                <p className="mt-1 text-slate-700">{status.join_message}</p>
              </div>
              <div className="rounded-2xl bg-slate-50 p-4 text-xs leading-5 text-slate-600">
                Room opens {readableDate(status.join_available_at)} and closes {readableDate(status.join_closes_at)}. Access is validated by your logged-in account, payment, appointment ownership, and appointment time.
              </div>
            </div>

            <button
              disabled={!status.can_join || joining}
              onClick={joinRoom}
              className="mt-5 w-full rounded-2xl bg-blue-600 px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:shadow-none"
            >
              {joining ? "Connecting securely…" : status.role === "doctor" ? "Start consultation" : "Join consultation"}
            </button>

            {status.session?.status === "completed" ? (
              <p className="mt-3 text-center text-xs font-medium text-emerald-700">This consultation has been completed.</p>
            ) : null}
          </aside>
        </div>
      </div>
    </div>
  );
}
