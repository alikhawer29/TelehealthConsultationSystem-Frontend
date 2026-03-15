// import { sessionsRecordingList, viewSessionsRecording } from "../../../Config/data";

// export const getRecordingListing = async (params) => {
//   try {
//     // Simulate API latency (optional)
//     await new Promise((resolve) => setTimeout(resolve, 500));

//     // Return mock data directly
//     return sessionsRecordingList.detail;
//   } catch (error) {
//     throw { message: 'Failed to load mock data' };
//   }
// };

// export const viewRecording = async (id) => {
//   try {
//     await new Promise((resolve) => setTimeout(resolve, 500)); // Simulated delay

//     // Safety check to avoid runtime error if mock data is missing
//     if (!viewSessionsRecording?.detail) {
//       throw new Error("Recording data not available");
//     }

//     const recording = viewSessionsRecording.detail.find(
//       (e) => e.id === parseInt(id)
//     );

//     if (!recording) {
//       throw new Error("Recording not found");
//     }

//     return recording;
//   } catch (error) {
//     throw error.response?.data || { message: error.message || "Unknown error occurred" };
//   }
// };