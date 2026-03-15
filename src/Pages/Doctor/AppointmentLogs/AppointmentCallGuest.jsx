import React, { useEffect, useRef, useState } from "react";
import { Button, Input, message, Spin } from "antd";
import {
    AudioOutlined,
    AudioMutedOutlined,
    VideoCameraOutlined,
    PhoneOutlined,
    UserOutlined,
    KeyOutlined,
    LockOutlined,
} from "@ant-design/icons";

const AppointmentCallGuest = () => {
    const webexRef = useRef(null);
    const meetingRef = useRef(null);
    const localVideoRef = useRef(null);
    const remoteVideoRef = useRef(null);
    const localStreamRef = useRef(null);

    const [status, setStatus] = useState("ready");
    const [errorMessage, setErrorMessage] = useState("");
    const [guestName, setGuestName] = useState("");
    const [accessTokenInput, setAccessTokenInput] = useState("");
    const [meetingIdInput, setMeetingIdInput] = useState("");
    const [meetingPasswordInput, setMeetingPasswordInput] = useState("");
    const [isMuted, setIsMuted] = useState(false);
    const [isVideoOff, setIsVideoOff] = useState(false);
    const [inWaitingRoom, setInWaitingRoom] = useState(false);
    const [waitingMessage, setWaitingMessage] = useState("Waiting for host to admit you...");

    // Initialize Webex
    const initializeWebex = async () => {
        if (!accessTokenInput) {
            setErrorMessage("Access Token is required!");
            return;
        }

        try {
            const webex = window.Webex.init({
                credentials: { access_token: accessTokenInput },
                config: {
                    logger: { level: "debug" },
                    meetings: {
                        autoUploadLogs: false,
                        reconnection: { enabled: true },
                        enableWaitingRoom: true,
                        allowMediaInLobby: true,
                    },
                },
            });

            webexRef.current = webex;
            setStatus("ready");
            console.log("✅ Webex initialized");

            return webex;
        } catch (error) {
            console.error("❌ Webex initialization failed:", error);
            setErrorMessage(error.message || "Webex init failed");
            setStatus("error");
        }
    };

    useEffect(() => {
        let isMounted = true;
        const initialize = async () => {
            if (accessTokenInput) {
                await initializeWebex();
            }
        };

        initialize();

        return () => {
            isMounted = false;
        };
    }, [accessTokenInput]);

    // Initialize the devices (camera and microphone)
    const initializeDevice = async () => {
        try {
            const cameraStream = await webexRef.current.meetings.mediaHelpers.createCameraStream();
            const microphoneStream = await webexRef.current.meetings.mediaHelpers.createMicrophoneStream();

            const localStream = new MediaStream([
                ...cameraStream.outputStream.getVideoTracks(),
                ...microphoneStream.outputStream.getAudioTracks(),
            ]);
            localStreamRef.current = localStream;

            // Ensure local video plays correctly
            if (localVideoRef.current) {
                localVideoRef.current.srcObject = localStream;
                localVideoRef.current.onloadedmetadata = () => {
                    localVideoRef.current.play().catch((err) => {
                        console.error("Local video play error", err);
                    });
                };
            }

            return localStream;
        } catch (error) {
            setErrorMessage("Failed to initialize devices");
            setStatus("error");
        }
    };

    // Join the Webex meeting
    const joinMeeting = async () => {
        if (!guestName.trim()) {
            message.error("Please enter your name");
            return;
        }
        if (!accessTokenInput.trim()) {
            message.error("Please enter access token");
            return;
        }
        if (!meetingIdInput.trim()) {
            message.error("Please enter meeting ID");
            return;
        }
        if (!meetingPasswordInput.trim()) {
            message.error("Please enter meeting password");
            return;
        }

        try {
            setStatus("loading");

            const webex = await initializeWebex();
            if (!webex) return;

            const localStream = await initializeDevice();
            if (!localStream) return;

            setStatus("joining");

            await webex.meetings.register();

            const meeting = await webex.meetings.create(meetingIdInput);
            meetingRef.current = meeting;
            setupListeners(meeting);

            await meeting.verifyPassword(meetingPasswordInput);

            await meeting.join({
                joinDirectly: true,
                password: meetingPasswordInput,
                displayName: guestName,
                meetingId: meetingIdInput,
                email: "guest@example.com",
            });

            await meeting.addMedia({
                localStream,
                localShare: null,
                mediaSettings: {
                    sendVideo: true,
                    sendAudio: true,
                    receiveVideo: true,
                    receiveAudio: true,
                    receiveShare: false,
                },
            });

            setInWaitingRoom(false);
            setStatus("joined");
        } catch (error) {
            setErrorMessage(error.message || "Error joining meeting");
            setStatus("error");
        }
    };

    // Set up event listeners for meeting
    const setupListeners = (meeting) => {
        meeting.on("meeting:lobbyWaiting", (lobby) => {
            setInWaitingRoom(true);
            setStatus("waiting");
            setWaitingMessage("Waiting for host to admit you...");
        });

        meeting.on("meeting:lobbyUserAdmitted", () => {
            setInWaitingRoom(false);
            setStatus("joined");
            message.success("Admitted to meeting");
        });

        meeting.on("meeting:lobbyUserRejected", () => {
            message.error("Host rejected your request to join");
            cleanup();
        });

        meeting.on("media:ready", (media) => {
            if (media.type === "remoteVideo" && remoteVideoRef.current) {
                remoteVideoRef.current.srcObject = media.stream;
                remoteVideoRef.current.onloadedmetadata = () => {
                    remoteVideoRef.current.play().catch(console.warn);
                };
            }
        });

        meeting.on("media:stopped", (media) => {
            if (media.type === "remoteVideo" && remoteVideoRef.current) {
                remoteVideoRef.current.srcObject = null;
            }
        });

        meeting.on("meeting:connectionStateChanged", (state) => {
            if (state === "LEFT") {
                cleanup();
            }
        });

        meeting.on("error", (err) => {
            handleMeetingError(err);
        });
    };

    // Handle errors during the meeting
    const handleMeetingError = (error) => {
        setStatus("error");

        if (error.message.includes("Meeting has already Ended")) {
            setErrorMessage("Meeting has ended. Please check with the host.");
        } else if (error.message.includes("not Active")) {
            setErrorMessage("Meeting is not active yet.");
        } else if (error.name === "PasswordError") {
            setErrorMessage("Incorrect meeting password. Please verify.");
        } else if (error.message.includes("lobby")) {
            setErrorMessage("You're in the waiting room. Waiting for host...");
        } else if (error.message.includes("hostKey")) {
            setErrorMessage("Meeting requires host approval. Waiting in lobby...");
            setStatus("waiting");
        } else {
            setErrorMessage(error.message || "Failed to join meeting");
        }
    };

    // Cleanup after the meeting
    const cleanup = async () => {
        if (meetingRef.current) {
            try {
                await meetingRef.current.leave();
            } catch (error) {
                console.warn("Leave error:", error);
            }
            meetingRef.current = null;
        }

        if (localStreamRef.current) {
            localStreamRef.current.getTracks().forEach((track) => track.stop());
            localStreamRef.current = null;
        }

        if (localVideoRef.current) localVideoRef.current.srcObject = null;
        if (remoteVideoRef.current) remoteVideoRef.current.srcObject = null;

        setStatus("ready");
        setIsMuted(false);
        setIsVideoOff(false);
        setInWaitingRoom(false);
    };

    // Toggle mute
    const toggleMute = () => {
        const meeting = meetingRef.current;
        if (!meeting) return;

        if (isMuted) {
            meeting.unmuteAudio();
            setIsMuted(false);
        } else {
            meeting.muteAudio();
            setIsMuted(true);
        }
    };

    // Toggle video
    const toggleVideo = async () => {
        if (!localStreamRef.current) return;

        try {
            const videoTrack = localStreamRef.current.getVideoTracks()[0];

            if (!videoTrack) {
                message.error("No video track available.");
                return;
            }

            videoTrack.enabled = !isVideoOff; // Toggle video
            setIsVideoOff(!isVideoOff); // Update state
            message.info(`Video ${isVideoOff ? "enabled" : "disabled"}`);
        } catch (error) {
            message.error(`Failed to toggle video: ${error.message}`);
        }
    };

    // Leave the meeting
    const leaveMeeting = () => {
        cleanup();
    };

    if (status === "loading")
        return (
            <div style={{ textAlign: "center", padding: 40 }}>
                <Spin size="large" />
                <p>Loading Webex SDK...</p>
            </div>
        );

    if (status === "error") {
        return (
            <div style={{ textAlign: "center", padding: 20 }}>
                <p style={{ color: "red", marginBottom: 20 }}>Error: {errorMessage}</p>
                <Button
                    type="primary"
                    onClick={() => {
                        setStatus("ready");
                        setErrorMessage("");
                    }}
                >
                    Try Again
                </Button>
            </div>
        );
    }

    return (
        <div style={{ padding: 20, maxWidth: 600, margin: "0 auto" }}>
            {status === "ready" && (
                <div style={{ background: "#f8f8f8", padding: 30, borderRadius: 8 }}>
                    <h2 style={{ textAlign: "center" }}>Join Appointment Call</h2>

                    <div style={{ margin: "15px 0" }}>
                        <Input
                            placeholder="Access Token"
                            value={accessTokenInput}
                            onChange={(e) => setAccessTokenInput(e.target.value)}
                            size="large"
                            prefix={<KeyOutlined />}
                        />
                    </div>

                    <div style={{ margin: "15px 0" }}>
                        <Input
                            placeholder="Meeting ID"
                            value={meetingIdInput}
                            onChange={(e) => setMeetingIdInput(e.target.value)}
                            size="large"
                            prefix={<UserOutlined />}
                        />
                    </div>

                    <div style={{ margin: "15px 0" }}>
                        <Input.Password
                            placeholder="Meeting Password"
                            value={meetingPasswordInput}
                            onChange={(e) => setMeetingPasswordInput(e.target.value)}
                            size="large"
                            prefix={<LockOutlined />}
                        />
                    </div>

                    <div style={{ margin: "15px 0 20px" }}>
                        <Input
                            placeholder="Your Name"
                            value={guestName}
                            onChange={(e) => setGuestName(e.target.value)}
                            size="large"
                            prefix={<UserOutlined />}
                        />
                    </div>

                    <Button
                        type="primary"
                        onClick={joinMeeting}
                        size="large"
                        block
                    >
                        Join Meeting
                    </Button>
                </div>
            )}

            {(status === "loading" || status === "joining" || status === "waiting") && (
                <div style={{ textAlign: "center", padding: 40 }}>
                    <Spin size="large" />
                    <p style={{ marginTop: 20, fontSize: 16 }}>
                        {status === "loading"
                            ? "Initializing Webex SDK..."
                            : status === "joining"
                                ? "Connecting to meeting..."
                                : waitingMessage}
                    </p>
                    <video
                        ref={localVideoRef}
                        muted
                        autoPlay
                        playsInline
                        width={240}
                        height={180}
                        style={{
                            borderRadius: 8,
                            marginTop: 20,
                            border: "1px solid #ddd",
                            transform: "scaleX(-1)",
                        }}
                    />
                    <div style={{ marginTop: 30 }}>
                        <Button type="default" onClick={cleanup}>
                            Cancel
                        </Button>
                    </div>
                </div>
            )}

            {status === "error" && (
                <div style={{ textAlign: "center", padding: 20 }}>
                    <p style={{ color: "red", marginBottom: 20 }}>Error: {errorMessage}</p>
                    <Button
                        type="primary"
                        onClick={() => {
                            setStatus("ready");
                            setErrorMessage("");
                        }}
                    >
                        Try Again
                    </Button>
                </div>
            )}

            {status === "joined" && (
                <div>
                    <div
                        style={{
                            display: "flex",
                            justifyContent: "center",
                            gap: 20,
                            flexWrap: "wrap",
                        }}
                    >
                        <div style={{ position: "relative" }}>
                            <video
                                ref={localVideoRef}
                                muted
                                autoPlay
                                playsInline
                                width={240}
                                height={180}
                                style={{
                                    borderRadius: 8,
                                    border: "1px solid #ddd",
                                    transform: "scaleX(-1)",
                                }}
                            />
                            <div
                                style={{
                                    position: "absolute",
                                    bottom: 8,
                                    left: 8,
                                    background: "rgba(0,0,0,0.5)",
                                    color: "white",
                                    padding: "2px 8px",
                                    borderRadius: 4,
                                }}
                            >
                                {guestName || "You"}
                            </div>
                        </div>

                        <div style={{ position: "relative" }}>
                            <video
                                ref={remoteVideoRef}
                                autoPlay
                                playsInline
                                width={320}
                                height={240}
                                style={{
                                    borderRadius: 8,
                                    border: "1px solid #ddd",
                                }}
                            />
                            <div
                                style={{
                                    position: "absolute",
                                    bottom: 8,
                                    left: 8,
                                    background: "rgba(0,0,0,0.5)",
                                    color: "white",
                                    padding: "2px 8px",
                                    borderRadius: 4,
                                }}
                            >
                                Host
                            </div>
                        </div>
                    </div>

                    <div
                        style={{
                            display: "flex",
                            justifyContent: "center",
                            marginTop: 30,
                            gap: 16,
                        }}
                    >
                        <Button
                            shape="circle"
                            size="large"
                            icon={isMuted ? <AudioMutedOutlined /> : <AudioOutlined />}
                            onClick={toggleMute}
                            type={isMuted ? "primary" : "default"}
                            danger={isMuted}
                            style={{ width: 50, height: 50 }}
                        />
                        <Button
                            shape="circle"
                            size="large"
                            icon={<VideoCameraOutlined />}
                            onClick={toggleVideo}
                            type={isVideoOff ? "primary" : "default"}
                            danger={isVideoOff}
                            style={{ width: 50, height: 50 }}
                        />
                        <Button
                            shape="circle"
                            size="large"
                            icon={<PhoneOutlined />}
                            danger
                            onClick={leaveMeeting}
                            style={{ width: 50, height: 50 }}
                        />
                    </div>
                </div>
            )}
        </div>
    );
};

export default AppointmentCallGuest;
