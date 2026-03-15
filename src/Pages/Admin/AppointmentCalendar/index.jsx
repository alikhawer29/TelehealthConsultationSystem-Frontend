import format from "date-fns/format";
import getDay from "date-fns/getDay";
import { enUS } from "date-fns/locale";
import parse from "date-fns/parse";
import startOfWeek from "date-fns/startOfWeek";
import { Calendar, dateFnsLocalizer } from "react-big-calendar";
import "react-big-calendar/lib/css/react-big-calendar.css";
import BackButton from "../../../Components/BackButton";
import "./style.css";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Field, Form, Formik } from "formik";
import { useCallback, useMemo, useState } from "react";
import * as Yup from "yup";
import CustomButton from "../../../Components/CustomButton";
import CustomInput from "../../../Components/CustomInput";
import CustomModal from "../../../Components/CustomModal";
import { getDashboardCalender } from "../../../Services/Admin/Dashboard";
import { showErrorToast } from "../../../Utils/helper";
import {
  addReminder,
  getReminderSetting,
} from "../../../Services/Admin/Reminder";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { useNavigate } from "react-router-dom";

const locales = {
  "en-US": enUS,
};

const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek,
  getDay,
  locales,
});

const reminderOptions = [
  { value: "none", label: "None" },
  { value: "at_time", label: "At time of event" },
  { value: "5_min", label: "5 mins before" },
  { value: "10_min", label: "10 mins before" },
  { value: "15_min", label: "15 mins before" },
  { value: "30_min", label: "30 mins before" },
  { value: "1_hour", label: "1 hour before" },
  { value: "1_day", label: "1 day before" },
  { value: "custom", label: "Custom" },
];

const reminderLabels = {
  none: "No reminder",
  at_time: "At the time of the appointment",
  "5_min": "5 minutes before",
  "10_min": "10 minutes before",
  "15_min": "15 minutes before",
  "30_min": "30 minutes before",
  "1_hour": "1 hour before",
  "1_day": "1 day before",
  custom: "Custom time",
};

const validationSchema = Yup.object().shape({
  reminder_time: Yup.string().required("Please select a reminder option"),
  custom_time: Yup.number().when("reminder_time", {
    is: "custom",
    then: (schema) =>
      schema
        .required("Please enter minutes")
        .min(1, "Minutes must be greater than 0")
        .max(10080, "Minutes cannot exceed 7 days (10080 minutes)"),
  }),
});

const AppointmentCalendar = () => {
  // All hooks must be called at the top level
  const navigate = useNavigate();

  const eventStyleGetter = useCallback((event) => {
    return {
      style: {
        backgroundColor: event.backgroundColor,
        borderRadius: "0px",
        opacity: 0.8,
        color: "black",
        border: "0px",
        display: "block",
      },
    };
  }, []);

  const [reminderModal, setReminderModal] = useState(false);

  let queryClient = useQueryClient();

  const {
    data: calenderData,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["calenderDetails"], // No id included
    queryFn: () => getDashboardCalender(), // Ensure this function works without id
    refetchOnWindowFocus: false,
    retry: 1,
  });

  const formatTime = (time) => {
    if (!time) return '';
    const cleanTime = time.split('.')[0]; // remove microseconds
    const date = new Date(`1970-01-01T${cleanTime}`); // no 'Z' → treat as local
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };


  // const appointmentCalendarData = useMemo(() => {
  //   return (
  //     calenderData?.flatMap((item) =>
  //       item.appointments.map((appointment) => {
  //         const startTime = appointment?.start_time;
  //         const endTime = appointment?.end_time;
  //         const fullTime = `${formatTime(startTime)} - ${formatTime(endTime)}`;
  //         const startDateTime = new Date(
  //           `${item.date}T${appointment.start_time}`
  //         );
  //         const endDateTime = new Date(`${item.date}T${appointment.end_time}`);
  //         let title = ""; // use let instead of const
  //         if (appointment.service_type === "doctor") {
  //           const sessionType = appointment?.session_type === 'video_call' ? 'Video Call' : appointment?.session_type === 'call' ? 'Call' : 'Chat';
  //           title = `Booking #${appointment.booking_id} - Dr. Consultation (${sessionType} Session) - ${fullTime}`;
  //         } else {
  //           title = `Booking ID #${appointment.booking_id} - ${appointment.service_name} - ${fullTime}`;
  //         }

  //         return {
  //           id: appointment.booking_id,
  //           type: appointment.service_type,
  //           bookingId: `#${appointment.booking_id}`,
  //           serviceName: appointment.service_name,
  //           start: startDateTime, // Combined date & start_time
  //           end: endDateTime, // Combined date & end_time
  //           title: title,
  //           backgroundColor: "#B19CD9", // Default color (can be customized)
  //         };
  //       })
  //     ) || []
  //   );
  // }, [calenderData]);

  const appointmentCalendarData = useMemo(() => {
    if (!calenderData) return [];

    return calenderData.flatMap((item) =>
      item.appointments.map((appointment) => {
        // Clean up times (remove microseconds if present)
        const cleanStart = appointment.start_time?.split('.')[0] || appointment.start_time;
        const cleanEnd = appointment.end_time?.split('.')[0] || appointment.end_time;

        // Create Date objects safely
        // 👉 Add 'Z' if backend times are UTC; remove 'Z' if they’re local
        const startDateTime = new Date(`${item.date}T${cleanStart}`);
        const endDateTime = new Date(`${item.date}T${cleanEnd}`);

        // Skip invalid or reversed dates
        if (isNaN(startDateTime) || isNaN(endDateTime) || endDateTime <= startDateTime) {
          console.warn('Skipping invalid appointment:', appointment);
          return null;
        }

        // Format full time (local readable)
        const fullTime = `${formatTime(cleanStart)} - ${formatTime(cleanEnd)}`;

        // Build title
        let title = "";
        if (appointment.service_type === "doctor") {
          const sessionType =
            appointment.session_type === "video_call"
              ? "Video Call"
              : appointment.session_type === "call"
                ? "Call"
                : "Chat";
          title = `Booking #${appointment.booking_id} - Dr. Consultation (${sessionType} Session) - ${fullTime}`;
        } else {
          title = `Booking ID #${appointment.booking_id} - ${appointment.service_name} - ${fullTime}`;
        }

        return {
          id: appointment.booking_id,
          type: appointment.service_type,
          bookingId: `#${appointment.booking_id}`,
          serviceName: appointment.service_name,
          start: startDateTime,
          end: endDateTime,
          title,
          backgroundColor: "#B19CD9",
        };
      })
    ).filter(Boolean); // remove nulls
  }, [calenderData]);

  const handleCloseReminder = useCallback(
    () => setReminderModal(false),
    [setReminderModal]
  );

  // Fetch reminder setting details
  const {
    data: reminderData,
    isLoading: isLoadingReminder,
    isError: isErrorReminder,
    error: errorReminder,
  } = useQuery({
    queryKey: ["reminderDetails"],
    queryFn: () => getReminderSetting(),
    refetchOnWindowFocus: false,
    retry: 1,
  });

  const initialValues = useMemo(
    () => ({
      reminder_time: reminderData?.reminder_time || "",
      custom_time: reminderData?.custom_time || "",
    }),
    [reminderData]
  );

  const mutation = useMutation({
    mutationFn: (data) => addReminder(data),
    onSuccess: () => {
      queryClient.invalidateQueries(["reminderDetails"]);
      handleCloseReminder();
    },
  });

  // Handle the form submission here
  const handleSubmit = useCallback(
    (values) => {
      mutation.mutate(values);
    },
    [mutation]
  );

  if (isError) showErrorToast(error);
  // Memoize static values
  const calendarStyle = useMemo(() => ({ height: 700 }), []);
  const defaultDate = useMemo(() => new Date(), []);

  if (isLoading) return "Loading...";

  if (isErrorReminder) showErrorToast(errorReminder);
  if (isLoadingReminder) return "Loading...";

  // Handle event click
  const handleSelectEvent = (event) => {
    const type = event.type;
    const id = event.id;
    if (
      type === "lab" ||
      type === "lab_bundle" ||
      type === "lab_custom" ||
      type === "iv_drip_custom" ||
      type === "iv_drip"
    ) {
      navigate(`/admin/appointment-logs/lab/${id}`);
    } else if (type === "nurse") {
      navigate(`/admin/appointment-logs/nurse/${id}`);
    } else if (type === "doctor") {
      navigate(`/admin/appointment-logs/${id}`);
    } else if (type === "nursing_care") {
      navigate(`/admin/appointment-logs/service/${id}`);
    } else if (type === "homecare") {
      navigate(`/admin/appointment-logs/service/${id}`);
    }
  };

  return (
    <>
      <div className="container-fluid">
        <div className="row mb-3">
          <div className="col-12">
            <div className="d-flex align-items-center">
              <BackButton />
              <h2 className="mainTitle mb-0">Appointment Calendar</h2>
            </div>
            <div className="mt-3">
              <p className="semi-bold mb-0">Reminder:</p>
              <div className="d-flex align-items-center gap-1 flex-wrap">
                <p className="mb-0">
                  By default, reminder will be{" "}
                  <strong>
                    {reminderData?.reminder_time === "custom"
                      ? `${reminderData?.custom_time} minutes before`
                      : reminderLabels[reminderData?.reminder_time] || "N/A"}
                  </strong>
                </p>
                <button
                  className="p-0 notButton semi-bold primaryColor"
                  onClick={() => setReminderModal(true)}
                >
                  Change
                </button>
              </div>
            </div>
            <div className="dashCard mt-3">
              {isLoading ? (
                <>
                  <Skeleton height={30} width={200} className="mb-2" />
                  <Skeleton height={25} width={300} className="mb-2" />
                  <Skeleton height={20} width={400} />
                </>
              ) : (
                <>
                  <Calendar
                    localizer={localizer}
                    events={appointmentCalendarData}
                    startAccessor="start"
                    endAccessor="end"
                    style={calendarStyle}
                    eventPropGetter={eventStyleGetter}
                    defaultDate={defaultDate}
                    onSelectEvent={handleSelectEvent} // Add this prop
                  />
                </>
              )}
            </div>
          </div>
        </div>
      </div>
      <CustomModal
        show={reminderModal}
        close={() => setReminderModal(false)}
        title="Change Reminder"
        noButton={true}
      >
        <h2 className="mainTitle">Select Reminder</h2>
        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
          enableReinitialize={true}
        >
          {({ values, errors, touched, handleChange, handleBlur }) => (
            <Form className="text-start px-4">
              <div className="row">
                <div className="col-12">
                  {reminderOptions.map((option) => (
                    <div key={option.value} className="mb-2">
                      <label className="radioLabel">
                        <Field
                          type="radio"
                          name="reminder_time"
                          value={option.value}
                          className="form-check-input"
                        />
                        <span className="ms-2">{option.label}</span>
                      </label>
                    </div>
                  ))}

                  {values.reminder_time === "custom" && (
                    <div className="mt-3">
                      <CustomInput
                        name="custom_time"
                        value={values.custom_time}
                        id="custom_time"
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={touched.custom_time && errors.custom_time}
                        type="number"
                        placeholder="Enter minutes"
                        className={`mainInput`}
                      />
                    </div>
                  )}

                  <div className="d-flex justify-content-center flex-wrap gap-2 mt-4">
                    <CustomButton
                      type="button"
                      variant="btngrayBG"
                      text="Cancel"
                      onClick={() => setReminderModal(false)}
                    />
                    <CustomButton
                      type="submit"
                      variant="btnBlueBG"
                      text="Save Changes"
                    />
                  </div>
                </div>
              </div>
            </Form>
          )}
        </Formik>
      </CustomModal>
    </>
  );
};

export default AppointmentCalendar;
