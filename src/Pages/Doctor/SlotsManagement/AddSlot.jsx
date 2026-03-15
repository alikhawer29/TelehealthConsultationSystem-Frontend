import { faPlus, faTrash } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useMutation } from "@tanstack/react-query";
import { Form, Formik } from "formik";
import { Form as BootstrapForm } from "react-bootstrap";
import BackButton from "../../../Components/BackButton";
import CustomButton from "../../../Components/CustomButton";
import { slotValidationSchema } from "../../../Config/Validations";
import withModal from "../../../HOC/withModal";
import { addSlot } from "../../../Services/User/Doctor/Slot";

const DoctorAddSlot = ({ showModal }) => {
  const initialSlot = { start_time: "", end_time: "" };
  const daysOfWeek = [
    "monday",
    "tuesday",
    "wednesday",
    "thursday",
    "friday",
    "saturday",
    "sunday",
  ];

  const create = async (values, { resetForm }) => {
    let transformedSlots = {}; // Initialize

    if (values.slots) {
      // Filter slots where status is true
      const filteredSlots = Object.fromEntries(
        Object.entries(values.slots).filter(
          ([_, slotData]) => slotData.status === true
        )
      );

      // Flatten slots structure
      Object.entries(filteredSlots).forEach(([day, slotData]) => {
        transformedSlots[`slots[${day}][status]`] = slotData.status ? 1 : 0;
        slotData.times.forEach((time, index) => {
          transformedSlots[`slots[${day}][times][${index}][start_time]`] =
            time.start_time;
          transformedSlots[`slots[${day}][times][${index}][end_time]`] =
            time.end_time;
        });
      });
    }
    // Now log finalData after it is assigned
    mutation.mutate(transformedSlots);
  };

  const mutation = useMutation({
    mutationFn: (data) => addSlot(data),
    onSuccess: (response) => {
      showModal(
        "Slots has been saved Successfully",
        null,
        true,
        "/slots-management"
      );
    },
    onError: (error) => {
      // Handle error
      showModal("Error adding slots", error.message, false);
    },
  });

  return (
    <div className="dashCard mb-4">
      <h2 className="mainTitle text-uppercase">
        <BackButton />
        Add Slot
      </h2>
      <div className="statsCard mt-4">
        <Formik
          initialValues={{
            slots: daysOfWeek.reduce(
              (acc, day) => ({
                ...acc,
                [day]: {
                  status: false,
                  times: [initialSlot],
                },
              }),
              {}
            ),
          }}
          onSubmit={create}
          validationSchema={slotValidationSchema}
        >
          {({ values, setFieldValue, handleChange, errors, touched }) => (
            <Form>
              <div className="details-wrapper">
                <div className="row">
                  <div className="col-12 mt-4">
                    <h3 className="mainTitle">Add Slot*</h3>
                    {daysOfWeek.map((day) => (
                      <div key={day} className="mt-3">
                        <div className="d-flex align-items-center justify-content-between gap-3">
                          <h4 className="mainLabel mb-0">{day}</h4>
                          <BootstrapForm.Check
                            type="switch"
                            checked={values.slots[day].status}
                            onChange={(e) => {
                              setFieldValue(
                                `slots.${day}.status`,
                                e.target.checked
                              );
                            }}
                          />
                        </div>

                        {values.slots[day].status && (
                          <div className="mt-2">
                            {values.slots[day].times.map((_, index) => (
                              <div
                                key={index}
                                className="d-flex justify-content-between align-items-center mt-2 gap-3 flex-wrap flex-md-nowrap"
                              >
                                <div className="d-flex gap-3 align-items-center flex-grow-1 flex-wrap flex-md-nowrap">
                                  <input
                                    type="time"
                                    className="form-control"
                                    style={{ flex: '1', minWidth: '140px' }}
                                    value={
                                      values.slots[day].times[index].start_time
                                    }
                                    onChange={(e) =>
                                      setFieldValue(
                                        `slots.${day}.times.${index}.start_time`,
                                        e.target.value
                                      )
                                    }
                                  />
                                  <input
                                    type="time"
                                    className="form-control"
                                    style={{ flex: '1', minWidth: '140px' }}
                                    value={
                                      values.slots[day].times[index].end_time
                                    }
                                    onChange={(e) =>
                                      setFieldValue(
                                        `slots.${day}.times.${index}.end_time`,
                                        e.target.value
                                      )
                                    }
                                  />
                                </div>

                                {/* Button wrapper to keep spacing consistent */}
                                <div className="d-flex flex-shrink-0 gap-2" style={{ width: "90px" }}>
                                  {index > 0 ? (
                                    <button
                                      type="button"
                                      className="remove-btn btn btn-danger"
                                      onClick={() => {
                                        const newTimes = values.slots[
                                          day
                                        ].times.filter((_, i) => i !== index);
                                        setFieldValue(
                                          `slots.${day}.times`,
                                          newTimes
                                        );
                                      }}
                                    >
                                      <FontAwesomeIcon icon={faTrash} />
                                    </button>
                                  ) : (
                                    <div style={{ width: "40px" }}></div> // keeps space
                                  )}

                                  {index === values.slots[day].times.length - 1 ? (
                                    <button
                                      type="button"
                                      className="add-btn btn btn-dark"
                                      onClick={() => {
                                        setFieldValue(`slots.${day}.times`, [
                                          ...values.slots[day].times,
                                          initialSlot,
                                        ]);
                                      }}
                                    >
                                      <FontAwesomeIcon icon={faPlus} />
                                    </button>
                                  ) : (
                                    <div style={{ width: "40px" }}></div> // keeps space
                                  )}
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                    {errors.slots ? (
                      <div className="errorText red-text mt-3">
                        {errors.slots}
                      </div>
                    ) : null}
                  </div>

                  <div className="col-12 mt-4">
                    <CustomButton
                      variant="btnBlueBG"
                      className="px-5"
                      text="Add"
                      type="submit"
                      isPending={mutation.isPending}
                    />
                  </div>
                </div>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default withModal(DoctorAddSlot);
