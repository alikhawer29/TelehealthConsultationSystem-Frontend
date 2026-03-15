import React, { useEffect, useRef, useState } from "react";

import { Button, Spin, message, Modal, List, Badge, Card, Tag } from "antd";
import {
  VideoCameraOutlined,
  CloseOutlined,
  PhoneOutlined,
  UserOutlined,
  CheckOutlined,
  CloseCircleOutlined,
} from "@ant-design/icons";
import "./WebexMeeting.css";

const WebexMeeting = ({
  meetingId,
  newMeetingId,
  sipAddress,
  accessToken,
  isHost,
  onMeetingEnd,
  onMeetingJoined,
  callType = "video",
  patientName,
}) => {
  const webexRef = useRef(null);
  const meetingRef = useRef(null);
  const localStreamRef = useRef(null);
  const [status, setStatus] = useState("loading");
  const [errorMessage, setErrorMessage] = useState("");
  const [joined, setJoined] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(callType === "voice");
  const [confirmLeave, setConfirmLeave] = useState(false);
  const [waitingParticipants, setWaitingParticipants] = useState([]);
  const [activeParticipants, setActiveParticipants] = useState([]);
  const [showParticipantPanel, setShowParticipantPanel] = useState(false);

  // Load Webex SDK and initialize
  useEffect(() => {
    let isMounted = true;
    let webexScript = null;

    const initializeWebex = async () => {
      try {
        if (!window.Webex) {
          webexScript = document.createElement("script");
          webexScript.src = "https://unpkg.com/webex@1.161.0/umd/webex.min.js";
          webexScript.crossOrigin = "anonymous";
          webexScript.async = true;

          await new Promise((resolve, reject) => {
            webexScript.onload = resolve;
            webexScript.onerror = () =>
              reject(new Error("Failed to load Webex SDK"));
            document.body.appendChild(webexScript);
          });
        }

        await new Promise((resolve) => setTimeout(resolve, 500));

        const webex = await window.Webex.init({
          credentials: {
            access_token: accessToken,
          },
          config: {
            logger: { level: "debug" },
            meetings: {
              autoUploadLogs: false,
              reconnection: { enabled: true },
              enableWaitingRoom: true, // Ensure waiting room is enabled
              disableDuplicateParticipantCheck: false, // Ensure this is false
            },
          },
        });

        if (!isMounted) return;

        webexRef.current = webex;
        setStatus("ready");
      } catch (error) {
        if (!isMounted) return;
        setStatus("error");
        setErrorMessage(error.message || "Failed to initialize Webex");
      }
    };

    initializeWebex();

    return () => {
      isMounted = false;
      if (webexScript && document.body.contains(webexScript)) {
        document.body.removeChild(webexScript);
      }
      cleanupMedia();
    };
  }, [accessToken]);

  const cleanupMedia = () => {
    if (localStreamRef.current) {
      localStreamRef.current.getTracks().forEach((track) => track.stop());
      localStreamRef.current = null;
    }
  };

  const fetchParticipants = async () => {
    if (!meetingRef.current || !isHost || !accessToken) return;

    try {
      // Get meeting ID from the meeting reference
      const meetingNumber = newMeetingId;

      if (!meetingNumber) {
        return;
      }
      // Fetch waiting participants using Webex API
      const waitingResponse = await fetch(
        `https://webexapis.com/v1/meetingParticipants?meetingId=${meetingNumber}&state=waiting`,
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        }
      );

      if (waitingResponse.ok) {
        const waitingData = await waitingResponse.json();
        setWaitingParticipants(waitingData.items || []);
      }

      // Fetch active participants
      const activeResponse = await fetch(
        `https://webexapis.com/v1/meetingParticipants?meetingId=${meetingNumber}&state=joined`,
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        }
      );

      if (activeResponse.ok) {
        const activeData = await activeResponse.json();
        setActiveParticipants(activeData.items || []);
      }
    } catch (error) {
      message.error("Failed to load participants");
    }
  };

  const admitParticipant = async (participantId) => {
    try {
      const response = await fetch(
        `https://webexapis.com/v1/meetingParticipants/admit`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${accessToken}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            items: [
              {
                participantId: participantId,
              },
            ],
          }),
        }
      );
    } catch (error) {
      message.error(error.message);
      throw error;
    }
  };

  const rejectParticipant = async (participantId) => {
    try {
      const response = await fetch(
        `https://webexapis.com/v1/meetingParticipants/reject`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${accessToken}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            items: [
              {
                participantId: participantId,
              },
            ],
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        message.success("Participant rejected successfully");
        fetchParticipants(); // Refresh the participant list
        return data;
      } else {
        throw new Error(data.message || "Failed to reject participant");
      }
    } catch (error) {
      message.error(error.message);
      throw error;
    }
  };
  const joinMeeting = async () => {
    if (status !== "ready" || !webexRef.current) {
      setErrorMessage("Webex not ready");
      return;
    }

    try {
      setStatus("loading");
      const webex = webexRef.current;

      // webex.internal.device._config.ephemeral = true;

      if (webex && webex.internal.device && webex.internal.device.registered) {
        await webex.meetings.unregister(); // Clean up previous device registration
      }
      await webex.meetings.register(); // Register this session
      // await webex.meetings.register();

      const meeting = await webex.meetings.create(sipAddress);
      if (!meeting) throw new Error("Failed to create meeting instance");

      meetingRef.current = meeting;

      // Add participant event listeners
      meeting.on("meeting:waitingParticipantAdded", (participant) => {
        setWaitingParticipants((prev) => [
          ...prev,
          {
            id: participant.id,
            displayName: participant.displayName,
            email: participant.email,
          },
        ]);
      });

      meeting.on("meeting:participantAdmitted", (participantId) => {
        setWaitingParticipants((prev) =>
          prev.filter((p) => p.id !== participantId)
        );
        // The admitted participant will appear in the next active participants fetch
      });

      meeting.on("meeting:participantRejected", (participantId) => {
        setWaitingParticipants((prev) =>
          prev.filter((p) => p.id !== participantId)
        );
      });

      meeting.on("meeting:participantJoined", (participant) => {
        setActiveParticipants((prev) => [
          ...prev,
          {
            id: participant.id,
            displayName: participant.displayName,
            email: participant.email,
          },
        ]);
      });

      meeting.on("meeting:participantLeft", (participantId) => {
        setActiveParticipants((prev) =>
          prev.filter((p) => p.id !== participantId)
        );
      });

      // Event listeners
      meeting.on("media:ready", (media) => {
        const element = document.getElementById(
          media.type === "remoteVideo"
            ? "remoteVideo"
            : media.type === "remoteAudio"
            ? "remoteAudio"
            : null
        );
        if (element) {
          element.srcObject = media.stream;
          element.play().catch(console.warn);
        }
      });

      meeting.on("meeting:connectionStateChanged", (payload) => {
        if (payload.state === "LEFT") {
          handleMeetingEnd();
        }
      });

      meeting.on("error", (error) => {
        message.error(`Meeting error: ${error.message}`);
      });

      const media = await meeting.getMediaStreams({
        sendVideo: true,
        sendAudio: true,
        receiveVideo: true,
        receiveAudio: true,
      });
      localStreamRef.current = media[0];
      //document.getElementById("localVideo").srcObject = media[0];

      await meeting.join();

      meeting.on("meeting:joined", () => {
        if (meeting.isHost()) {
          // Start polling for participants
          fetchParticipants();
          const interval = setInterval(fetchParticipants, 10000);
          return () => clearInterval(interval);
        }
      });

      setJoined(true);
      if (onMeetingJoined) onMeetingJoined();
      setStatus("ready");

      await meeting.addMedia({
        localStream: media[0],
        mediaSettings: {
          sendAudio: true,
          sendVideo: true,
          receiveAudio: true,
          receiveVideo: true,
        },
      });
      // Only show local video if it's a video call
      if (callType === "video") {
        const localVideo = document.getElementById("localVideo");
        if (localVideo) {
          localVideo.srcObject = media[0];
          localVideo.play().catch(console.warn);
        }
      }

      // await meeting.addMedia({
      //   localStream: stream,
      //   mediaSettings: {
      //     // receiveVideo: callType === 'video',
      //     receiveVideo: true,
      //     receiveAudio: true,
      //     sendVideo: true,
      //     //  sendVideo: callType === 'video' && !isVideoOff,
      //     sendAudio: true,
      //     bandwidth: {
      //       video: 4000, // Increased bandwidth for better quality
      //     },
      //   },
      // });
    } catch (error) {
      setStatus("error");
      setErrorMessage(error.message || "Failed to join meeting");
      cleanupMedia();
    }
  };

  const handleMeetingEnd = () => {
    cleanupMedia();
    setJoined(false);
    if (onMeetingEnd) onMeetingEnd();
  };

  const leaveMeeting = async () => {
    try {
      if (meetingRef.current) {
        await meetingRef.current.leave();
        message.success("Meeting ended successfully");
      }
      handleMeetingEnd();
    } catch (error) {
      message.error(`Error leaving meeting: ${error.message}`);
    } finally {
      setConfirmLeave(false);
    }
  };

  const toggleMute = async () => {
    if (!meetingRef.current || !localStreamRef.current) return;

    try {
      const audioTrack = localStreamRef.current.getAudioTracks()[0];

      if (!audioTrack) {
        message.error("No audio track available.");
        return;
      }

      audioTrack.enabled = isMuted; // if muted, enable (unmute); if not, disable (mute)
      setIsMuted(!isMuted);
      message.info(`Audio ${isMuted ? "unmuted" : "muted"}`);
    } catch (error) {
      message.error(`Failed to toggle audio: ${error.message}`);
    }
  };

  const toggleVideo = async () => {
    if (!localStreamRef.current) return;

    try {
      const videoTrack = localStreamRef.current.getVideoTracks()[0];

      if (!videoTrack) {
        message.error("No video track available.");
        return;
      }

      videoTrack.enabled = isVideoOff; // if video is off, enable; if on, disable
      setIsVideoOff(!isVideoOff);
      message.info(`Video ${isVideoOff ? "enabled" : "disabled"}`);
    } catch (error) {
      message.error(`Failed to toggle video: ${error.message}`);
    }
  };

  useEffect(() => {
    if (status === "ready" && !joined) {
      joinMeeting();
    }
  }, [status, joined]);

  if (status === "error") {
    return (
      <div className="error-container">
        <h3>Error</h3>
        <p>{errorMessage}</p>
        <Button
          type="primary"
          icon={<PhoneOutlined />}
          onClick={() => window.location.reload()}
        >
          Retry
        </Button>
      </div>
    );
  }

  if (status === "loading") {
    return (
      <div className="loading-container">
        <Spin size="large" tip="Initializing Webex meeting..." />
      </div>
    );
  }

  return (
    <div className="meeting-container">
      <div className="video-grid">
        {/* Only show local video panel for video calls */}
        {callType === "video" && (
          <div className="video-panel local-video">
            <h4>Your Video</h4>
            <video
              id="localVideo"
              autoPlay
              muted
              playsInline
              className={
                isVideoOff ? "video-element video-off" : "video-element"
              }
            />
            {isVideoOff && <div className="video-off-overlay">Camera Off</div>}
          </div>
        )}

        {/* Show remote video only for video calls */}
        {callType === "video" ? (
          <div className="video-panel remote-video">
            <h4>
              {patientName?.first_name} {patientName?.last_name}
            </h4>
            <video
              id="remoteVideo"
              autoPlay
              playsInline
              className="video-element"
            />
          </div>
        ) : (
          <div className="audio-only-panel">
            <h4>Voice Call in Progress</h4>
            <div className="audio-indicator">
              <PhoneOutlined style={{ fontSize: "48px" }} />
            </div>
          </div>
        )}

        <audio id="remoteAudio" autoPlay />
      </div>

      <div className="meeting-controls">
        {/* Only show video toggle for video calls */}
        {callType === "video" && (
          <Button
            type={isVideoOff ? "default" : "primary"}
            icon={<VideoCameraOutlined />}
            onClick={toggleVideo}
            disabled={!joined}
          >
            {isVideoOff ? "Turn On Video" : "Turn Off Video"}
          </Button>
        )}

        <Button
          type={isMuted ? "default" : "primary"}
          icon={<PhoneOutlined />}
          onClick={toggleMute}
          disabled={!joined}
        >
          {isMuted ? "Unmute" : "Mute"}
        </Button>

        {isHost && (
          <>
            <Button
              type="primary"
              icon={<UserOutlined />}
              onClick={() => {
                setShowParticipantPanel(!showParticipantPanel),
                  fetchParticipants();
              }}
              disabled={!joined}
            >
              Participants
              {waitingParticipants.length > 0 && (
                <Badge count={waitingParticipants.length} offset={[10, -5]} />
              )}
            </Button>

            <Button
              type="danger"
              icon={<CloseOutlined />}
              onClick={() => setConfirmLeave(true)}
              disabled={!joined}
            >
              End Meeting
            </Button>
          </>
        )}
      </div>

      {/* Participant Management Panel */}
      {isHost && showParticipantPanel && (
        <Card
          className="participant-panel"
          title="Participant Management"
          extra={
            <Button size="small" onClick={() => setShowParticipantPanel(false)}>
              Close
            </Button>
          }
        >
          <div className="participant-lists">
            {waitingParticipants.length > 0 && (
              <div className="waiting-room">
                <h4>Waiting Room ({waitingParticipants.length})</h4>
                <List
                  dataSource={waitingParticipants}
                  renderItem={(participant) => (
                    <List.Item
                      actions={[
                        <Button
                          type="text"
                          icon={<CheckOutlined />}
                          onClick={() => admitParticipant(participant.id)}
                          disabled={participant.state !== "lobby"} // Disable if not waiting
                        />,
                        <Button
                          type="text"
                          danger
                          icon={<CloseCircleOutlined />}
                          onClick={() => rejectParticipant(participant.id)}
                          disabled={participant.state !== "lobby"}
                        />,
                      ]}
                    >
                      <List.Item.Meta
                        title={
                          <>
                            {participant.displayName || participant.email}
                            <Tag
                              color={
                                participant.state === "lobby"
                                  ? "orange"
                                  : "green"
                              }
                              style={{ marginLeft: 8 }}
                            >
                              {participant.state}
                            </Tag>
                          </>
                        }
                      />
                    </List.Item>
                  )}
                />
              </div>
            )}

            <div className="active-participants">
              <h4>Active Participants ({activeParticipants.length})</h4>
              <List
                dataSource={activeParticipants}
                renderItem={(participant) => (
                  <List.Item>
                    <List.Item.Meta
                      title={participant.displayName || participant.email}
                      description={participant.isHost ? "Host" : "Participant"}
                    />
                  </List.Item>
                )}
              />
            </div>
          </div>
        </Card>
      )}

      <Modal
        title="Confirm End Meeting"
        visible={confirmLeave}
        onOk={leaveMeeting}
        onCancel={() => setConfirmLeave(false)}
        okText="End Meeting"
        cancelText="Cancel"
        okButtonProps={{ danger: true }}
      >
        <p>
          Are you sure you want to end the{" "}
          {callType === "video" ? "video" : "voice"} call?
        </p>
      </Modal>
    </div>
  );
};

export default WebexMeeting;
