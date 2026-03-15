import { useMutation, useQuery } from "@tanstack/react-query";
import { FieldArray, Form, Formik } from "formik";
import PhoneInput, { parsePhoneNumber } from "react-phone-number-input";
import "react-phone-number-input/style.css";
import BackButton from "../../../Components/BackButton";
import CustomButton from "../../../Components/CustomButton";
import FormikField from "../../../Components/FormikField";
import { professionalSchema } from "../../../Config/Validations";
import withModal from "../../../HOC/withModal";
import {
  addHealthCare,
  getLanguages,
  getSpeciality,
} from "../../../Services/Admin/Healthcare";
import { showErrorToast, validateImage } from "../../../Utils/helper";

import { Select as CustomSelect } from "../../../Components/Select";
import Select from "react-select";
import CustomInput from "../../../Components/CustomInput";
import ImageUpload from "../../../Components/ImageUpload";
import "./style.css";
import { useState } from "react";
import { images } from "../../../Assets";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCamera } from "@fortawesome/free-solid-svg-icons";

const AddNewProfessional = ({ showModal }) => {
  const create = async (values, { resetForm }) => {
    let phoneData = {};
    if (values.phone?.length > 3) {
      try {
        const parsedMobileNumber = parsePhoneNumber(values.phone, "US");
        if (parsedMobileNumber) {
          phoneData = {
            country_code: `+${parsedMobileNumber.countryCallingCode}`,
            phone: parsedMobileNumber.nationalNumber,
          };
        }
      } catch (error) {
        console.error("Phone parsing error:", error);
      }
    }

    // Create FormData for file upload
    const formData = new FormData();

    // Basic fields
    formData.append("first_name", values.first_name);
    formData.append("last_name", values.last_name);
    formData.append("password", values.password);
    formData.append("password_confirmation", values.password_confirmation);
    formData.append("email", values.email);
    formData.append("about", values.about);
    formData.append("experience", values.experience);
    formData.append("professional", values.professional);

    // Phone data
    if (phoneData.country_code) {
      formData.append("country_code", phoneData.country_code);
    }
    if (phoneData.phone) {
      formData.append("phone", phoneData.phone);
    }

    // Session types as array - only for Consultant
    if (values.professional === "Consultant") {
      const sessionTypes = values.session_type
        .filter((s) => s.checked)
        .map((s) => ({
          type: s.session_type,
          price: s.price,
        }));

      sessionTypes.forEach((session, index) => {
        formData.append(`session_type[${index}][type]`, session.type);
        formData.append(`session_type[${index}][price]`, session.price);
      });
    }

    // Education as array
    values.education.forEach((edu, index) => {
      formData.append(
        `education[${index}][institution_name]`,
        edu.institution_name
      );
      formData.append(`education[${index}][degree_title]`, edu.degree_title);
    });

    // Languages as array
    values.languages.forEach((lang, index) => {
      formData.append(`languages[${index}]`, lang.value);
    });

    // License fields with proper nesting
    formData.append("license[authroity]", values.authroity);
    formData.append("license[number]", values.number);
    formData.append("license[expiry]", values.expiry);
    formData.append("license[specialty]", values.specialty);
    formData.append("file", imageObject);

    // Append file if exists
    if (values.license_file) {
      formData.append("license_file", values.license_file);
    }

    mutation.mutate(formData);
  };

  const mutation = useMutation({
    mutationFn: addHealthCare,
    onSuccess: () => {
      showModal(
        "Professional Added Successfully",
        null,
        true,
        "/admin/healthcare-professional-management"
      );
    },
    onError: showErrorToast,
  });

  const { data: languages } = useQuery({
    queryKey: ["languages"],
    queryFn: getLanguages,
    refetchOnWindowFocus: false,
    retry: 1,
  });

  const sessionTypes = ["Call", "Chat", "Video Call"];

  const { data: speciality } = useQuery({
    queryKey: ["speciality"],
    queryFn: getSpeciality,
    select: (data) => [
      ...(data?.map((spc) => ({
        value: spc.title,
        text: spc.title,
      })) || []),
    ],
    refetchOnWindowFocus: false,
    retry: 1,
  });

  const [imageObject, setImageObject] = useState({});
  const [profilePic, setProfilePic] = useState(null);

  const handleImageChange = (e, setFieldError) => {
    const file = e.target.files[0];
    if (!file) return;
    const error = validateImage(file);
    if (error) {
      setFieldError("image", error);
      return;
    }
    setFieldError("image", "");
    setProfilePic(URL.createObjectURL(file));
    setImageObject(file);
  };

  return (
    <div className="dashCard mb-4">
      <h2 className="mainTitle text-uppercase">
        <BackButton />
        Add New Professional
      </h2>

      <div className="statsCard mt-4">
        <Formik
          initialValues={{
            first_name: "",
            last_name: "",
            email: "",
            professional: "",
            password: "",
            password_confirmation: "",
            phone: "",
            session_type: sessionTypes.map((type) => ({
              id: null,
              session_type: type,
              price: "",
              checked: false,
            })),
            education: [
              { institution_name: "", degree_title: "" }, // fixed array
            ],
            authroity: "", // fixed typo
            number: "",
            expiry: "",
            specialty: "",
            license_file: "",
            languages: [],
          }}
          validationSchema={professionalSchema}
          onSubmit={create}
        >
          {({
            values,
            handleChange,
            handleBlur,
            touched,
            errors,
            setFieldValue,
            setFieldTouched,
            setFieldError,
          }) => (
            <Form>
              <div className="details-wrapper">
                <div className="row">
                  <div className="row mb-3">
                    <div className="col-lg-4 mb-3">
                      <div className="profileImage">
                        <img src={profilePic ?? images.avatar} alt="User" />
                        <input
                          type="file"
                          accept="image/*"
                          className="d-none"
                          id="profileImage"
                          onChange={(event) =>
                            handleImageChange(event, setFieldError)
                          }
                        />
                        <label
                          htmlFor="profileImage"
                          className="imageUploadButton"
                        >
                          <FontAwesomeIcon icon={faCamera} />
                        </label>
                      </div>
                      {errors.image && (
                        <div className="errorText red-text">{errors.image}</div>
                      )}
                    </div>
                  </div>
                  {/* ✅ First & Last Name */}
                  <div className="col-6">
                    <FormikField
                      name="first_name"
                      label="First Name*"
                      labelClass="mainLabel"
                      placeholder="Enter First Name"
                      className="mainInput"
                    />
                  </div>

                  <div className="col-6">
                    <FormikField
                      name="last_name"
                      label="Last Name*"
                      labelClass="mainLabel"
                      placeholder="Enter Last Name"
                      className="mainInput"
                    />
                  </div>

                  {/* ✅ Phone */}
                  <div className="col-6 mt-3">
                    <label className="mainLabel">
                      Phone number <span className="text-danger">*</span>
                    </label>
                    <PhoneInput
                      defaultCountry="AE"
                      placeholder="Enter phone number"
                      value={values.phone}
                      onChange={(phone) => setFieldValue("phone", phone)}
                      onBlur={() => setFieldTouched("phone", true)}
                      className="mainInput"
                    />
                    {touched.phone && errors.phone && (
                      <div className="text-danger">{errors.phone}</div>
                    )}
                  </div>

                  {/* ✅ Email */}
                  <div className="col-6 mt-3">
                    <FormikField
                      name="email"
                      label="Email address*"
                      labelClass="mainLabel"
                      placeholder="Enter Email Address"
                      className="mainInput"
                      type="email"
                    />
                  </div>

                  {/* ✅ Professional Type */}
                  <div className="col-6 mt-3">
                    <CustomSelect
                      label="Professional*"
                      labelclass="mainLabel"
                      className="mainInput"
                      required
                      name="professional"
                      value={values.professional}
                      onChange={(e) =>
                        handleChange({
                          target: { name: "professional", value: e },
                        })
                      }
                      onBlur={handleBlur}
                    >
                      {[
                        {
                          value: "",
                          text: "Select Type",
                        },
                        {
                          value: "Consultant",
                          text: "Consultant",
                        },
                        {
                          value: "Nurse",
                          text: "Nurse",
                        },
                        {
                          value: "Physician",
                          text: "Physician",
                        },
                      ]}
                    </CustomSelect>
                    {touched.professional && errors.professional && (
                      <div className="text-danger">{errors.professional}</div>
                    )}
                  </div>

                  {/* ✅ Experience */}
                  <div className="col-6 mt-3">
                    <FormikField
                      name="experience"
                      label="Experience*"
                      labelClass="mainLabel"
                      placeholder="Enter Experience"
                      className="mainInput"
                    />
                  </div>

                  {/* ✅ About */}
                  <div className="col-6 mt-3">
                    <FormikField
                      name="about"
                      label="About*"
                      as="textarea"
                      rows="5"
                      labelClass="mainLabel"
                      placeholder="Enter About"
                      className="mainInput"
                    />
                  </div>

                  {/* ✅ Languages */}
                  <div className="col-md-6  mt-3">
                    <label className="mainLabel">Languages you speak*</label>
                    <Select
                      isMulti
                      name="languages"
                      options={languages}
                      className="mainInput"
                      value={values.languages}
                      onChange={(selected) =>
                        setFieldValue("languages", selected)
                      }
                      placeholder="Select languages"
                    />
                    {errors.languages && touched.languages && (
                      <div className="errorText red-text">
                        {errors.languages}
                      </div>
                    )}
                  </div>

                  {/* ✅ Session Types - Only show for Consultant */}
                  {values.professional === "Consultant" && (
                    <div className="row mb-3">
                      <div className="col-md-6 mb-3">
                        <h4>Select Session type</h4>
                      </div>
                      {values.session_type.map((session, index) => (
                        <div
                          key={index}
                          className="d-flex align-items-center gap-3 mb-3"
                        >
                          <label className="d-flex gap-3 w-25">
                            <input
                              type="checkbox"
                              checked={session.checked}
                              onChange={() =>
                                setFieldValue(
                                  `session_type[${index}].checked`,
                                  !session.checked
                                )
                              }
                            />
                            {session.session_type}
                          </label>
                          <div className="session-price w-75 col-md-6">
                            <CustomInput
                              type="number"
                              placeholder="Enter Price"
                              className="mainInput"
                              value={session.price}
                              onChange={(e) =>
                                setFieldValue(
                                  `session_type[${index}].price`,
                                  e.target.value
                                )
                              }
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* ✅ Education */}
                  <FieldArray name="education">
                    {({ push, remove }) => (
                      <>
                        <h4>Education Details</h4>
                        {values.education.map((edu, index) => (
                          <div className="row mb-3" key={index}>
                            <div className="col-md-5">
                              <CustomInput
                                label="Institute Name"
                                labelclass="mainLabel"
                                type="text"
                                placeholder="Enter Institute Name"
                                className="mainInput"
                                id={`education.${index}.institution_name`}
                                value={edu.institution_name}
                                onChange={handleChange}
                              />
                            </div>
                            <div className="col-md-5">
                              <CustomInput
                                label="Degree Title"
                                labelclass="mainLabel"
                                type="text"
                                placeholder="Enter Degree Title"
                                className="mainInput"
                                id={`education.${index}.degree_title`}
                                value={edu.degree_title}
                                onChange={handleChange}
                              />
                            </div>
                            <div className="col-md-2 d-flex align-items-end mb-3">
                              {values.education.length > 1 && (
                                <button
                                  type="button"
                                  className="btn btn-danger"
                                  onClick={() => remove(index)}
                                >
                                  Delete
                                </button>
                              )}
                            </div>
                          </div>
                        ))}
                        <div className="row mb-4">
                          <div className="col-10">
                            <div>
                              <button
                                type="button"
                                className="btn btn-secondary"
                                onClick={() =>
                                  push({
                                    institution_name: "",
                                    degree_title: "",
                                  })
                                }
                              >
                                + Add Education
                              </button>
                            </div>
                          </div>
                        </div>
                      </>
                    )}
                  </FieldArray>

                  {/* ✅ License */}
                  <div className="row mt-3">
                    <h4>License Details</h4>
                    <div className="col-md-6">
                      <CustomInput
                        name="authroity"
                        label="License authority name"
                        type="text"
                        placeholder="Enter License authority name"
                        className="mainInput"
                        value={values.authroity}
                        onChange={handleChange}
                      />
                    </div>
                    <div className="col-md-6">
                      <CustomInput
                        name="number"
                        label="License number"
                        type="text"
                        placeholder="Enter License number"
                        className="mainInput"
                        value={values.number}
                        onChange={handleChange}
                      />
                    </div>
                    <div className="col-md-6">
                      <CustomInput
                        name="expiry"
                        label="License Expiry"
                        type="date"
                        className="mainInput"
                        value={values.expiry}
                        onChange={handleChange}
                        min={new Date().toISOString().split("T")[0]}
                      />
                    </div>
                    <div className="col-md-6">
                      <CustomSelect
                        label="Select Speciality*"
                        className="mainInput"
                        name="specialty"
                        value={values.specialty}
                        onChange={(e) =>
                          handleChange({
                            target: { name: "specialty", value: e },
                          })
                        }
                      >
                        {speciality}
                      </CustomSelect>
                    </div>
                  </div>

                  <div className="col-md-12">
                    <ImageUpload
                      name="license_file"
                      customLabel="Upload License"
                      className="mainInput"
                      setFieldValue={setFieldValue}
                      initialImage={values.license_file}
                      error={errors.license_file}
                      accept="application/pdf" // ✅ only PDF allowed
                    />
                  </div>

                  {/* ✅ Password */}
                  <div className="col-6 mt-3">
                    <FormikField
                      name="password"
                      label="Password*"
                      className="mainInput"
                      type="password"
                    />
                  </div>
                  <div className="col-6 mt-3">
                    <FormikField
                      name="password_confirmation"
                      label="Confirm Password*"
                      className="mainInput"
                      type="password"
                    />
                  </div>

                  <div className="col-12 mt-4">
                    <CustomButton
                      variant="btnBlueBG"
                      className="px-5"
                      text="Add"
                      pendingText="Submitting..."
                      isPending={mutation.isPending}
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

export default withModal(AddNewProfessional);
