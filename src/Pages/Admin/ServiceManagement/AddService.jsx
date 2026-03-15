import { faPlus, faTrash } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useMutation } from "@tanstack/react-query";
import { Form, Formik } from "formik";
import { Form as BootstrapForm } from "react-bootstrap";
import { useNavigate, useSearchParams } from "react-router-dom";
import BackButton from "../../../Components/BackButton";
import CustomButton from "../../../Components/CustomButton";
import FormikField from "../../../Components/FormikField";
import ImageUpload from "../../../Components/ImageUpload";
import { Select } from "../../../Components/Select";
import {
  ivpDripsServiceValidationSchema,
  labServiceValidationSchema,
  nursingCareServiceValidationSchema,
  serviceValidationSchema,
} from "../../../Config/Validations";
import withModal from "../../../HOC/withModal";
import { addService } from "../../../Services/Admin/Service";

const AddService = ({ showModal }) => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const type = searchParams.get("type");
  const fromTab =
    type === "home"
      ? "homecare"
      : type === "lab"
      ? "lab"
      : type === "iv_drip"
      ? "iv_drip"
      : type === "nursing_care"
      ? "nursing_care"
      : "";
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
    const transformedSlots = {};

    if (type === "home" || (type === "nursing_care" && values.slots)) {
      const filteredSlots = Object.entries(values.slots)
        .filter(([_, slotData]) => slotData.status)
        .reduce((acc, [day, slotData]) => {
          acc[`slots[${day}][status]`] = 1;
          slotData.times.forEach((time, index) => {
            acc[`slots[${day}][times][${index}][start_time]`] = time.start_time;
            acc[`slots[${day}][times][${index}][end_time]`] = time.end_time;
          });
          return acc;
        }, {});
      Object.assign(transformedSlots, filteredSlots);
    }

    const transformArrayToIndexedObject = (array, fieldName) => {
      return array.reduce((acc, item, index) => {
        acc[`${fieldName}[${index}]`] = item;
        return acc;
      }, {});
    };

    const typeDataMap = {
      home: {
        about: values.about,
        who_should_consider_this_service:
          values.who_should_consider_this_service,
        ...transformArrayToIndexedObject(
          Array.isArray(values.what_to_expect_during_the_sessions)
            ? values.what_to_expect_during_the_sessions
            : [values.what_to_expect_during_the_sessions],
          "what_to_expect_during_the_sessions"
        ),
        ...transformArrayToIndexedObject(
          Array.isArray(values.preparations_and_precautions)
            ? values.preparations_and_precautions
            : [values.preparations_and_precautions],
          "preparations_and_precautions"
        ),
        ...transformArrayToIndexedObject(
          Array.isArray(values.conditions_to_treat)
            ? values.conditions_to_treat
            : [values.conditions_to_treat],
          "conditions_to_treat"
        ),
      },
      iv_drip: {
        general_information: values.general_information,
        preparations: values.preparations,
        administration_time: values.administration_time,
        ...transformArrayToIndexedObject(
          Array.isArray(values.ingredients)
            ? values.ingredients
            : [values.ingredients],
          "ingredients"
        ),
        ...transformArrayToIndexedObject(
          Array.isArray(values.restriction)
            ? values.restriction
            : [values.restriction],
          "restriction"
        ),
      },
      lab: {
        about: values.about,
        parameters_included: values.parameters_included,
        precautions: values.precautions,
        fasting_requirments: values.fasting_requirments,
        turnaround_time: values.turnaround_time,
        when_to_get_tested: values.when_to_get_tested,
      },
      nursing_care: {
        about: values.about,
        ...transformArrayToIndexedObject(
          Array.isArray(values.what_to_expect_during_the_sessions)
            ? values.what_to_expect_during_the_sessions
            : [values.what_to_expect_during_the_sessions],
          "what_to_expect_during_the_sessions"
        ),
        who_should_consider_this_service:
          values.who_should_consider_this_service,
        ...transformArrayToIndexedObject(
          Array.isArray(values.conditions_to_treat)
            ? values.conditions_to_treat
            : [values.conditions_to_treat],
          "conditions_to_treat"
        ),
        ...transformArrayToIndexedObject(
          Array.isArray(values.preparations_and_precautions)
            ? values.preparations_and_precautions
            : [values.preparations_and_precautions],
          "preparations_and_precautions"
        ),
      },
    };

    const finalData = {
      name: values.name,
      price: Number(values.price),
      status: Number(values.status),
      file: values.image,
      icon: values.icon,
      type: type === "home" ? "homecare" : type,
      ...(type === "home" || type === "nursing_care" ? transformedSlots : {}),
      ...(typeDataMap[type] || {}),
    };
    mutation.mutate(finalData);
  };

  const mutation = useMutation({
    mutationFn: (data) => addService(data),
    onSuccess: (response) => {
      showModal(
        "Service Added Successfully",
        null,
        true,
        "/admin/service-management",
        { activeTab: fromTab }
      );
    },
    onError: (error) => {
      // Handle error
      showModal("Error adding service", error.message, false);
    },
  });

  return (
    <div className="dashCard mb-4">
      <h2 className="mainTitle text-uppercase">
        <BackButton
          onClick={() =>
            navigate("/admin/service-management", {
              state: { activeTab: fromTab },
            })
          }
        />
        Add{" "}
        {type === "home"
          ? "Service"
          : type === "lab"
          ? "Lab Test"
          : type === "nursing_care"
          ? "Service"
          : type === "iv_drip"
          ? "Service"
          : ""}
      </h2>
      <div className="statsCard mt-4">
        <Formik
          initialValues={{
            name: "",
            price: "",
            status: 1, // Use number instead of string
            image: null,
            icon: null,
            ...(type === "home" && {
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
              about: "",
              what_to_expect_during_the_sessions: [""],
              preparations_and_precautions: [""],
              who_should_consider_this_service: "",
              conditions_to_treat: [""],
            }),
            ...(type === "lab" && {
              about: "",
              parameters_included: "",
              precautions: "",
              fasting_requirments: "",
              turnaround_time: "",
              when_to_get_tested: "",
            }),
            ...(type === "nursing_care" && {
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
              about: "",
              what_to_expect_during_the_sessions: [""],
              conditions_to_treat: [""],
              who_should_consider_this_service: "",
              preparations_and_precautions: [""],
            }),
            ...(type === "iv_drip" && {
              general_information: "",
              ingredients: [""],
              preparations: "",
              administration_time: "",
              restriction: [""],
            }),
          }}
          onSubmit={create}
          validationSchema={
            type === "home"
              ? serviceValidationSchema
              : type === "lab"
              ? labServiceValidationSchema
              : type === "iv_drip"
              ? ivpDripsServiceValidationSchema
              : type === "nursing_care"
              ? nursingCareServiceValidationSchema
              : null // or a default schema if needed
          }
        >
          {({ values, setFieldValue, handleChange, touched, errors }) => (
            <Form>
              <div className="details-wrapper">
                <div className="row">
                  <div className="col-12">
                    <FormikField
                      name="name"
                      label="Service Name*"
                      labelClass="mainLabel"
                      placeholder="Enter Service name"
                      className="mainInput"
                    />
                  </div>

                  {type === "home" && (
                    <>
                      <div className="col-12 mt-3">
                        <FormikField
                          name="about"
                          label="About Service*"
                          labelClass="mainLabel"
                          placeholder="Write about"
                          className="mainInput"
                          as="textarea"
                          rows={4}
                        />
                      </div>

                      <div className="col-12 mt-3">
                        <label className="mainLabel">
                          Conditions to treat*
                        </label>
                        {values.conditions_to_treat.map((condition, index) => (
                          <div
                            key={index}
                            className="d-flex align-items-center gap-2"
                          >
                            <FormikField
                              name={`conditions_to_treat.${index}`}
                              placeholder="Enter condition"
                              className="mainInput"
                            />
                            {values.conditions_to_treat.length > 1 && (
                              <button
                                type="button"
                                className="btn btn-danger"
                                onClick={() => {
                                  const newConditions = [
                                    ...values.conditions_to_treat,
                                  ];
                                  newConditions.splice(index, 1);
                                  setFieldValue(
                                    "conditions_to_treat",
                                    newConditions
                                  );
                                }}
                              >
                                <FontAwesomeIcon icon={faTrash} />
                              </button>
                            )}
                          </div>
                        ))}
                        <button
                          type="button"
                          className="transparent-btn primaryColor"
                          onClick={() => {
                            setFieldValue("conditions_to_treat", [
                              ...values.conditions_to_treat,
                              "",
                            ]);
                          }}
                        >
                          <FontAwesomeIcon icon={faPlus} /> Add Condition
                        </button>
                      </div>

                      <div className="col-12 mt-3">
                        <label className="mainLabel">
                          What to expect during the sessions*
                        </label>
                        {values.what_to_expect_during_the_sessions.map(
                          (expectation, index) => (
                            <div
                              key={index}
                              className="d-flex align-items-center gap-2"
                            >
                              <FormikField
                                name={`what_to_expect_during_the_sessions.${index}`}
                                placeholder="Enter expectation"
                                className="mainInput"
                              />
                              {values.what_to_expect_during_the_sessions
                                .length > 1 && (
                                <button
                                  type="button"
                                  className="btn btn-danger"
                                  onClick={() => {
                                    const newExpectations = [
                                      ...values.what_to_expect_during_the_sessions,
                                    ];
                                    newExpectations.splice(index, 1);
                                    setFieldValue(
                                      "what_to_expect_during_the_sessions",
                                      newExpectations
                                    );
                                  }}
                                >
                                  <FontAwesomeIcon icon={faTrash} />
                                </button>
                              )}
                            </div>
                          )
                        )}
                        <button
                          type="button"
                          className="transparent-btn primaryColor"
                          onClick={() => {
                            setFieldValue(
                              "what_to_expect_during_the_sessions",
                              [...values.what_to_expect_during_the_sessions, ""]
                            );
                          }}
                        >
                          <FontAwesomeIcon icon={faPlus} /> Add Expectation
                        </button>
                      </div>

                      <div className="col-12 mt-3">
                        <label className="mainLabel">
                          Preparations and precautions*
                        </label>
                        {values.preparations_and_precautions.map(
                          (preparation, index) => (
                            <div
                              key={index}
                              className="d-flex align-items-center gap-2"
                            >
                              <FormikField
                                name={`preparations_and_precautions.${index}`}
                                placeholder="Enter preparation/precaution"
                                className="mainInput"
                              />
                              {values.preparations_and_precautions.length >
                                1 && (
                                <button
                                  type="button"
                                  className="btn btn-danger"
                                  onClick={() => {
                                    const newPreparations = [
                                      ...values.preparations_and_precautions,
                                    ];
                                    newPreparations.splice(index, 1);
                                    setFieldValue(
                                      "preparations_and_precautions",
                                      newPreparations
                                    );
                                  }}
                                >
                                  <FontAwesomeIcon icon={faTrash} />
                                </button>
                              )}
                            </div>
                          )
                        )}
                        <button
                          type="button"
                          className="transparent-btn primaryColor"
                          onClick={() => {
                            setFieldValue("preparations_and_precautions", [
                              ...values.preparations_and_precautions,
                              "",
                            ]);
                          }}
                        >
                          <FontAwesomeIcon icon={faPlus} /> Add
                          Preparation/Precaution
                        </button>
                      </div>

                      <div className="col-12 mt-3">
                        <FormikField
                          name="who_should_consider_this_service"
                          label="Who should consider this service*"
                          labelClass="mainLabel"
                          placeholder="List should consider this service"
                          className="mainInput"
                          as="textarea"
                          rows={4}
                        />
                      </div>
                    </>
                  )}

                  {type === "iv_drip" && (
                    <>
                      <div className="col-12 mt-3">
                        <FormikField
                          name="general_information"
                          label="General information*"
                          labelClass="mainLabel"
                          placeholder="Write general information"
                          className="mainInput"
                          as="textarea"
                          rows={4}
                        />
                      </div>

                      <div className="col-12 mt-3">
                        <label className="mainLabel">Ingredients*</label>
                        {values.ingredients.map((ingredient, index) => (
                          <div
                            key={index}
                            className="d-flex align-items-center gap-2"
                          >
                            <FormikField
                              name={`ingredients.${index}`}
                              placeholder="Enter ingredient"
                              className="mainInput"
                            />
                            {values.ingredients.length > 1 && (
                              <button
                                type="button"
                                className="btn btn-danger"
                                onClick={() => {
                                  const newIngredients = [
                                    ...values.ingredients,
                                  ];
                                  newIngredients.splice(index, 1);
                                  setFieldValue("ingredients", newIngredients);
                                }}
                              >
                                <FontAwesomeIcon icon={faTrash} />
                              </button>
                            )}
                          </div>
                        ))}
                        <button
                          type="button"
                          className="transparent-btn primaryColor"
                          onClick={() => {
                            setFieldValue("ingredients", [
                              ...values.ingredients,
                              "",
                            ]);
                          }}
                        >
                          <FontAwesomeIcon icon={faPlus} /> Add Ingredient
                        </button>
                      </div>

                      <div className="col-12 mt-3">
                        <FormikField
                          name="preparations"
                          label="Preparations*"
                          labelClass="mainLabel"
                          placeholder="List preparations"
                          className="mainInput"
                          as="textarea"
                          rows={4}
                        />
                      </div>

                      <div className="col-12 mt-3">
                        <FormikField
                          name="administration_time"
                          label="Administration time*"
                          labelClass="mainLabel"
                          placeholder="List administration time"
                          className="mainInput"
                          as="textarea"
                          rows={4}
                        />
                      </div>

                      <div className="col-12 mt-3">
                        <label className="mainLabel">Restrictions*</label>
                        {values.restriction.map((restriction, index) => (
                          <div
                            key={index}
                            className="d-flex align-items-center gap-2"
                          >
                            <FormikField
                              name={`restriction.${index}`}
                              placeholder="Enter restriction"
                              className="mainInput"
                            />
                            {values.restriction.length > 1 && (
                              <button
                                type="button"
                                className="btn btn-danger"
                                onClick={() => {
                                  const newRestrictions = [
                                    ...values.restriction,
                                  ];
                                  newRestrictions.splice(index, 1);
                                  setFieldValue("restriction", newRestrictions);
                                }}
                              >
                                <FontAwesomeIcon icon={faTrash} />
                              </button>
                            )}
                          </div>
                        ))}
                        <button
                          type="button"
                          className="transparent-btn primaryColor"
                          onClick={() => {
                            setFieldValue("restriction", [
                              ...values.restriction,
                              "",
                            ]);
                          }}
                        >
                          <FontAwesomeIcon icon={faPlus} /> Add Restriction
                        </button>
                      </div>
                    </>
                  )}

                  {type === "nursing_care" && (
                    <>
                      <div className="col-12 mt-3">
                        <FormikField
                          name="about"
                          label="About*"
                          labelClass="mainLabel"
                          placeholder="Write About"
                          className="mainInput"
                          as="textarea"
                          rows={4}
                        />
                      </div>

                      <div className="col-12 mt-3">
                        <label className="mainLabel">
                          Conditions to treat*
                        </label>
                        {values.conditions_to_treat.map((condition, index) => (
                          <div
                            key={index}
                            className="d-flex align-items-center gap-2"
                          >
                            <FormikField
                              name={`conditions_to_treat.${index}`}
                              placeholder="Enter condition"
                              className="mainInput"
                            />
                            {values.conditions_to_treat.length > 1 && (
                              <button
                                type="button"
                                className="btn btn-danger"
                                onClick={() => {
                                  const newConditions = [
                                    ...values.conditions_to_treat,
                                  ];
                                  newConditions.splice(index, 1);
                                  setFieldValue(
                                    "conditions_to_treat",
                                    newConditions
                                  );
                                }}
                              >
                                <FontAwesomeIcon icon={faTrash} />
                              </button>
                            )}
                          </div>
                        ))}
                        <button
                          type="button"
                          className="transparent-btn primaryColor"
                          onClick={() => {
                            setFieldValue("conditions_to_treat", [
                              ...values.conditions_to_treat,
                              "",
                            ]);
                          }}
                        >
                          <FontAwesomeIcon icon={faPlus} /> Add Condition
                        </button>
                      </div>

                      <div className="col-12 mt-3">
                        <label className="mainLabel">
                          What to expect during the sessions*
                        </label>
                        {values?.what_to_expect_during_the_sessions?.map(
                          (expectation, index) => (
                            <div
                              key={index}
                              className="d-flex align-items-center gap-2"
                            >
                              <FormikField
                                name={`what_to_expect_during_the_sessions.${index}`}
                                placeholder="Enter expectation"
                                className="mainInput"
                              />
                              {values.what_to_expect_during_the_sessions
                                .length > 1 && (
                                <button
                                  type="button"
                                  className="btn btn-danger"
                                  onClick={() => {
                                    const newExpectations = [
                                      ...values.what_to_expect_during_the_sessions,
                                    ];
                                    newExpectations.splice(index, 1);
                                    setFieldValue(
                                      "what_to_expect_during_the_sessions",
                                      newExpectations
                                    );
                                  }}
                                >
                                  <FontAwesomeIcon icon={faTrash} />
                                </button>
                              )}
                            </div>
                          )
                        )}
                        <button
                          type="button"
                          className="transparent-btn primaryColor"
                          onClick={() => {
                            setFieldValue(
                              "what_to_expect_during_the_sessions",
                              [...values.what_to_expect_during_the_sessions, ""]
                            );
                          }}
                        >
                          <FontAwesomeIcon icon={faPlus} /> Add Expectation
                        </button>
                      </div>

                      <div className="col-12 mt-3">
                        <label className="mainLabel">
                          Preparations and precautions*
                        </label>
                        {values.preparations_and_precautions.map(
                          (preparation, index) => (
                            <div
                              key={index}
                              className="d-flex align-items-center gap-2"
                            >
                              <FormikField
                                name={`preparations_and_precautions.${index}`}
                                placeholder="Enter preparation/precaution"
                                className="mainInput"
                              />
                              {values.preparations_and_precautions.length >
                                1 && (
                                <button
                                  type="button"
                                  className="btn btn-danger"
                                  onClick={() => {
                                    const newPreparations = [
                                      ...values.preparations_and_precautions,
                                    ];
                                    newPreparations.splice(index, 1);
                                    setFieldValue(
                                      "preparations_and_precautions",
                                      newPreparations
                                    );
                                  }}
                                >
                                  <FontAwesomeIcon icon={faTrash} />
                                </button>
                              )}
                            </div>
                          )
                        )}
                        <button
                          type="button"
                          className="transparent-btn primaryColor"
                          onClick={() => {
                            setFieldValue("preparations_and_precautions", [
                              ...values.preparations_and_precautions,
                              "",
                            ]);
                          }}
                        >
                          <FontAwesomeIcon icon={faPlus} /> Add
                          Preparation/Precaution
                        </button>
                      </div>

                      <div className="col-12 mt-3">
                        <FormikField
                          name="who_should_consider_this_service"
                          label="Who should consider this service*"
                          labelClass="mainLabel"
                          placeholder="List should consider this service"
                          className="mainInput"
                          as="textarea"
                          rows={4}
                        />
                      </div>
                    </>
                  )}

                  {type === "lab" && (
                    <>
                      <div className="col-12 mt-3">
                        <FormikField
                          name="about"
                          label="Service Details*"
                          labelClass="mainLabel"
                          placeholder="Write Service Details"
                          className="mainInput"
                          as="textarea"
                          rows={4}
                        />
                      </div>
                      <div className="col-12 mt-3">
                        <FormikField
                          name="parameters_included"
                          label="Parameters included*"
                          labelClass="mainLabel"
                          placeholder="List Parameters included"
                          className="mainInput"
                          as="textarea"
                          rows={4}
                        />
                      </div>
                      <div className="col-12 mt-3">
                        <FormikField
                          name="precautions"
                          label="Precautions*"
                          labelClass="mainLabel"
                          placeholder="List Precautions"
                          className="mainInput"
                          as="textarea"
                          rows={4}
                        />
                      </div>
                      <div className="col-12 mt-3">
                        <FormikField
                          name="fasting_requirments"
                          label="Fasting requirments*"
                          labelClass="mainLabel"
                          placeholder="List Fasting requirments"
                          className="mainInput"
                          as="textarea"
                          rows={4}
                        />
                      </div>
                      <div className="col-12 mt-3">
                        <FormikField
                          name="turnaround_time"
                          label="Turnaround time*"
                          labelClass="mainLabel"
                          placeholder="List Turnaround time"
                          className="mainInput"
                          as="textarea"
                          rows={4}
                        />
                      </div>
                      <div className="col-12 mt-3">
                        <FormikField
                          name="when_to_get_tested"
                          label="When to get tested*"
                          labelClass="mainLabel"
                          placeholder="List When to get tested"
                          className="mainInput"
                          as="textarea"
                          rows={4}
                        />
                      </div>
                    </>
                  )}

                  <div className="col-12 mt-3">
                    <FormikField
                      name="price"
                      label="Price*"
                      labelClass="mainLabel"
                      placeholder="Enter Price"
                      className="mainInput"
                      type="number"
                    />
                  </div>

                  <div className="col-12 mt-3">
                    <Select
                      label="Status*"
                      labelclass="mainLabel"
                      className="mainInput"
                      name="status"
                      value={values.status}
                      onChange={(e) =>
                        handleChange({
                          target: { name: "status", value: e },
                        })
                      }
                      children={[
                        { value: 1, text: "Active" },
                        { value: 0, text: "Inactive" },
                      ]}
                    />

                    {errors.status && touched.status ? (
                      <div className="errorText red-text">{errors.status}</div>
                    ) : null}
                  </div>

                  <div className="col-12 mt-4">
                    <ImageUpload
                      name="image"
                      customLabel="Upload Cover Image"
                      labelClass="mainLabel"
                      placeholder="Upload Cover Image"
                      className="mainInput"
                      setFieldValue={setFieldValue}
                      error={errors.image}
                    />
                  </div>

                  <div className="col-12 mt-4">
                    <ImageUpload
                      name="icon"
                      customLabel="Upload Icon"
                      labelClass="mainLabel"
                      placeholder="Upload Icon"
                      className="mainInput"
                      setFieldValue={setFieldValue}
                      error={errors.icon}
                    />
                  </div>

                  {(type === "home" || type === "nursing_care") && (
                    <div className="col-12 mt-4">
                      <h3 className="mainTitle">Add Slot*</h3>
                      {errors.slots && typeof errors.slots === "string" && (
                        <div className="errorText red-text">{errors.slots}</div>
                      )}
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
                          {values.slots[day]?.status && (
                            <div className="mt-2">
                              {values.slots[day]?.times?.map((_, index) => (
                                <div
                                  key={index}
                                  className="d-flex justify-content-between align-items-center mt-2 gap-3 flex-wrap flex-md-nowrap"
                                >
                                  <div className="d-flex gap-3 align-items-center flex-grow-1 flex-wrap flex-md-nowrap">
                                    <div className="flex-grow-1">
                                      <input
                                        type="time"
                                        className="form-control"
                                        style={{
                                          flex: "1",
                                          minWidth: "140px",
                                        }}
                                        value={
                                          values.slots[day]?.times?.[index]
                                            ?.start_time || ""
                                        }
                                        onChange={(e) =>
                                          setFieldValue(
                                            `slots.${day}.times.${index}.start_time`,
                                            e.target.value
                                          )
                                        }
                                      />
                                      {errors.slots?.[day]?.times?.[index]
                                        ?.start_time &&
                                        touched.slots?.[day]?.times?.[index]
                                          ?.start_time && (
                                          <div className="errorText red-text mt-1">
                                            {
                                              errors.slots[day].times[index]
                                                .start_time
                                            }
                                          </div>
                                        )}
                                    </div>

                                    <div className="flex-grow-1">
                                      <input
                                        type="time"
                                        className="form-control"
                                        style={{
                                          flex: "1",
                                          minWidth: "140px",
                                        }}
                                        value={
                                          values.slots[day]?.times?.[index]
                                            ?.end_time || ""
                                        }
                                        onChange={(e) =>
                                          setFieldValue(
                                            `slots.${day}.times.${index}.end_time`,
                                            e.target.value
                                          )
                                        }
                                      />
                                      {errors.slots?.[day]?.times?.[index]
                                        ?.end_time &&
                                        touched.slots?.[day]?.times?.[index]
                                          ?.end_time && (
                                          <div className="errorText red-text mt-1">
                                            {
                                              errors.slots[day].times[index]
                                                .end_time
                                            }
                                          </div>
                                        )}
                                    </div>
                                  </div>

                                  {/* Button wrapper to keep spacing consistent */}
                                  <div
                                    className="d-flex flex-shrink-0 gap-2"
                                    style={{ width: "90px" }}
                                  >
                                    {index > 0 ? (
                                      <button
                                        type="button"
                                        className="remove-btn btn btn-danger"
                                        onClick={() => {
                                          const newTimes = values.slots[
                                            day
                                          ]?.times?.filter(
                                            (_, i) => i !== index
                                          );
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

                                    {index ===
                                    values.slots[day]?.times?.length - 1 ? (
                                      <button
                                        type="button"
                                        className="add-btn btn btn-dark"
                                        onClick={() => {
                                          setFieldValue(`slots.${day}.times`, [
                                            ...(values.slots[day]?.times || []),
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
                    </div>
                  )}

                  <div className="col-12 mt-4">
                    <CustomButton
                      variant="btnBlueBG"
                      className="px-5"
                      text="Add"
                      type="submit"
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

export default withModal(AddService);
