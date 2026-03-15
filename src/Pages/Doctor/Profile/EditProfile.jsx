import { faCamera } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useMutation, useQuery } from "@tanstack/react-query";
import { FieldArray, Formik } from "formik";
import { useState } from "react";
import PhoneInput, { parsePhoneNumber } from "react-phone-number-input";
import "react-phone-number-input/style.css";
import { useDispatch } from "react-redux";
import Select from "react-select";
import { images } from "../../../Assets";
import BackButton from "../../../Components/BackButton";
import CustomButton from "../../../Components/CustomButton";
import CustomInput from "../../../Components/CustomInput";
import ImageUpload from "../../../Components/ImageUpload";
import { Select as CustomSelect } from "../../../Components/Select";

import { doctorProfileValidation } from "../../../Config/Validations";
import withModal from "../../../HOC/withModal";
import { useAuth } from "../../../Hooks/useAuth";
import {
  getLanguages,
  getSpeciality,
  updateProfile,
} from "../../../Services/User/Doctor/Profile";
// import { setData } from "../../../Store/actions";
import { setData } from "../../../Store/reducers/dataSlice";
import { showErrorToast, validateImage } from "../../../Utils/helper";
import "./style.css";

const EditProfile = ({ showModal }) => {
  const { user } = useAuth();
  const dispatch = useDispatch();
  const sessionTypes = ["Call", "Chat", "Video Call"];

  const [imageObject, setImageObject] = useState({});
  const [profilePic, setProfilePic] = useState(user?.file?.file_url);
  const [licenseImageObject, setLicenseImageObject] = useState({});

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

  const formatSessionTypes = (sessionTypes) => {
    if (!Array.isArray(sessionTypes)) return {};

    return sessionTypes
      .filter((session) => session.checked)
      .reduce(
        (acc, session, index) => ({
          ...acc,
          [`session_type[${index}][type]`]: session.session_type,
          [`session_type[${index}][price]`]: session.price,
        }),
        {}
      );
  };

  const formatEducation = (education) => {
    if (!Array.isArray(education)) return {};

    return education.reduce(
      (acc, edu, index) => ({
        ...acc,
        [`education[${index}][institution_name]`]: edu.institution_name,
        [`education[${index}][degree_title]`]: edu.degree_title,
      }),
      {}
    );
  };

  const formatLanguages = (languages) => {
    if (!Array.isArray(languages)) return {};

    return languages.reduce(
      (acc, lang, index) => ({
        ...acc,
        [`languages[${index}]`]: lang.value, // ✅ extract value
      }),
      {}
    );
  };

  const handleSubmit = async (values) => {
    // Format phone number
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

    // Create the final data object
    const finalData = {
      file: imageObject,
      first_name: values.first_name,
      last_name: values.last_name,
      about: values.about,
      experience: values.experience,
      "license[authroity]": values.authroity,
      "license[number]": values.number,
      "license[expiry]": values.expiry,
      "license[specialty]": values.specialty,
      ...phoneData,
      ...formatSessionTypes(values.session_type),
      ...formatEducation(values.education),
      ...formatLanguages(values.languages),
    };
    // Conditionally add license[file] only if it's a File instance
    if (values.license_file instanceof File) {
      finalData["license[license_file]"] = values.license_file;
    }

    mutation.mutate(finalData);
  };

  const mutation = useMutation({
    mutationFn: updateProfile,
    onSuccess: (response) => {
      dispatch(setData(response.detail));
      showModal(`Profile updated successfully`, null, true, "/profile");
    },
    onError: (error) => {
      showErrorToast(error?.data);
    },
  });

  const initialValues = {
    first_name: user?.first_name || "",
    last_name: user?.last_name || "",
    phone: user.phone_number || "",
    experience: user.experience || "",
    about: user.about || "",
    languages:
      user?.languages?.map((lang) => ({ label: lang, value: lang })) || [],
    session_type: sessionTypes.map((type) => {
      const matched = user?.session_type?.find((s) => s.session_type === type);
      return {
        id: matched?.id || null,
        session_type: type,
        price: matched?.price || "",
        checked: !!matched,
      };
    }),
    education: user?.education?.length
      ? user.education.map((edu) => ({
          institution_name: edu.institution_name || "",
          degree_title: edu.degree_title || "",
        }))
      : [{ institution_name: "", degree_title: "" }],
    authroity: user?.license?.authroity || user?.license?.authority || "",
    number: user?.license?.number || "",
    expiry: user?.license?.expiry || "",
    specialty: user?.license?.specialty || "",
    license_file: user?.license?.file?.file_url || "",
  };

  const {
    data: langauges,
    isLoading: isLanguagesLoading,
    isError: isLanguagesError,
    error: langaugesError,
  } = useQuery({
    queryKey: ["languages"],
    queryFn: getLanguages,
    refetchOnWindowFocus: false,
    retry: 1,
  });

  const {
    data: speciality,
    isLoading,
    isError,
    error,
  } = useQuery({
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

  return (
    <>
      <div className="dashCard mb-4">
        <div className="row mb-3">
          <div className="col-12">
            <h2 className="mainTitle">
              <BackButton />
              Edit Profile
            </h2>
          </div>
        </div>

        <div className="row mb-3">
          <div className="col-lg-8">
            <Formik
              initialValues={initialValues}
              validationSchema={doctorProfileValidation}
              onSubmit={handleSubmit}
            >
              {({
                values,
                errors,
                touched,
                handleChange,
                handleBlur,
                handleSubmit,
                setFieldValue,
                setFieldError,
              }) => {
                return (
                  <form onSubmit={handleSubmit}>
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
                          <div className="errorText red-text">
                            {errors.image}
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="row">
                      <div className="col-lg-12">
                        <div className="row">
                          <div className="col-md-6">
                            <CustomInput
                              label="First Name"
                              labelclass="mainLabel"
                              type="text"
                              placeholder="Enter First Name"
                              className="mainInput"
                              id="first_name"
                              value={values.first_name}
                              onChange={handleChange}
                              onBlur={handleBlur}
                              error={touched.first_name && errors.first_name}
                            />
                          </div>
                          <div className="col-md-6">
                            <CustomInput
                              label="Last Name"
                              labelclass="mainLabel"
                              id="last_name"
                              placeholder="Enter Last Name"
                              className="mainInput"
                              value={values.last_name}
                              onChange={handleChange}
                              onBlur={handleBlur}
                              error={touched.last_name && errors.last_name}
                            />
                          </div>
                        </div>
                        <div className="row mb-3">
                          <div className="col-md-6">
                            <label htmlFor="phoneInput" className="mainLabel">
                              Phone number
                              <span className="text-danger">*</span>
                            </label>
                            <PhoneInput
                              defaultCountry="AE"
                              placeholder="Enter phone number"
                              value={values.phone}
                              onChange={(phone) =>
                                setFieldValue("phone", phone)
                              }
                              onBlur={() => setFieldTouched("phone", true)}
                              className="mainInput"
                            />
                            {touched.phone && errors.phone && (
                              <div className="text-danger">{errors.phone}</div>
                            )}
                          </div>
                          <div className="col-md-6">
                            <CustomInput
                              label="Your Experience"
                              labelclass="mainLabel"
                              id="experience"
                              placeholder="Enter Your Experience"
                              className="mainInput"
                              value={values.experience}
                              onChange={handleChange}
                              onBlur={handleBlur}
                              error={touched.experience && errors.experience}
                            />
                          </div>
                        </div>
                        <div className="row mb-3">
                          <div className="col-lg-6 mb-3">
                            <h6 className="secondaryLabel">Email Address:</h6>
                            <p className="secondaryText">{user?.email}</p>
                          </div>
                          <div className="col-lg-6 mb-3">
                            <h4 className="secondaryLabel">
                              Professional type:{" "}
                            </h4>
                            <p className="secondaryText">
                              {user?.professional}
                            </p>
                          </div>
                        </div>
                        <div className="row">
                          <div className="col-md-6">
                            <CustomInput
                              label="About"
                              labelclass="mainLabel"
                              type="textarea"
                              rows="5"
                              placeholder="Enter About"
                              className="mainInput"
                              id="about"
                              value={values.about}
                              onChange={handleChange}
                              onBlur={handleBlur}
                              error={touched.about && errors.about}
                            />
                          </div>
                          <div className="col-md-6">
                            <label className="mainLabel">
                              Languages you speak*
                            </label>
                            <Select
                              isMulti
                              name="languages"
                              options={langauges}
                              className="mainInput"
                              classNamePrefix="select"
                              value={values.languages}
                              onChange={(selectedOptions) => {
                                setFieldValue("languages", selectedOptions);
                              }}
                              placeholder="Select languages"
                            />
                            {errors.languages && touched.languages && (
                              <div className="errorText red-text">
                                {errors.languages}
                              </div>
                            )}
                          </div>
                        </div>
                        {/* <div className="row mb-3">
                          <div className="col-md-12 mb-3">
                            <h4>Select Session type</h4>
                          </div>
                          <div className="col-md-6">
                            <div className="d-block gap-3">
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

                                  <div className="session-price w-75">
                                    <CustomInput
                                      type="number"
                                      id={`session_type_${index}_price`}
                                      placeholder="Enter Price"
                                      className="mainInput"
                                      value={session.price}
                                      onChange={(e) =>
                                        setFieldValue(
                                          `session_type[${index}].price`,
                                          e.target.value
                                        )
                                      }
                                      onBlur={handleBlur}
                                      // Add validation error if needed
                                    />
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div> */}
                        <div className="row">
                          <div className="col-md-12 mb-3">
                            <h4>Education Details</h4>
                          </div>
                          <div className="col-lg-12">
                            <FieldArray name="education">
                              {({ push, remove }) => (
                                <>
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
                                          onBlur={handleBlur}
                                          error={
                                            touched.education?.[index]
                                              ?.institution_name &&
                                            errors.education?.[index]
                                              ?.institution_name
                                          }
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
                                          onBlur={handleBlur}
                                          error={
                                            touched.education?.[index]
                                              ?.degree_title &&
                                            errors.education?.[index]
                                              ?.degree_title
                                          }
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
                          </div>
                        </div>
                        <div className="row mb-3">
                          <div className="col-md-12 mb-3">
                            <h4>License Details</h4>
                          </div>
                          <div className="col-lg-12">
                            <div className="row">
                              <div className="col-md-6">
                                <CustomInput
                                  name="authroity"
                                  label="License authroity name"
                                  labelclass="mainLabel"
                                  type="text"
                                  placeholder="Enter License authroity name"
                                  className="mainInput"
                                  id="authroity"
                                  value={values.authroity}
                                  onChange={handleChange}
                                  onBlur={handleBlur}
                                  error={touched.authroity && errors.authroity}
                                />
                              </div>
                              <div className="col-md-6">
                                <CustomInput
                                  label="License number"
                                  labelclass="mainLabel"
                                  id="number"
                                  placeholder="Enter License number"
                                  className="mainInput"
                                  value={values.number}
                                  onChange={handleChange}
                                  onBlur={handleBlur}
                                  error={touched.number && errors.number}
                                />
                              </div>
                            </div>
                            <div className="row">
                              <div className="col-md-6">
                                <CustomInput
                                  label="License Expiry"
                                  labelclass="mainLabel"
                                  type="date"
                                  placeholder="Enter License Expiry"
                                  className="mainInput"
                                  id="expiry"
                                  name="expiry"
                                  value={values.expiry}
                                  onChange={handleChange}
                                  onBlur={handleBlur}
                                  min={new Date().toISOString().split("T")[0]}
                                  error={touched.expiry && errors.expiry}
                                />
                              </div>
                              <div className="col-md-6">
                                <CustomSelect
                                  label="Select Speciality*"
                                  labelclass="mainLabel"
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

                                {errors.specialty && touched.specialty && (
                                  <div className="errorText red-text">
                                    {errors.specialty}
                                  </div>
                                )}
                              </div>
                            </div>

                            <div className="row">
                              <div className="col-lg-6 mb-3">
                                <ImageUpload
                                  name="license_file"
                                  customLabel="Upload License"
                                  labelClass="mainLabel"
                                  placeholder="Upload License"
                                  className="mainInput"
                                  setFieldValue={setFieldValue}
                                  error={errors.license_file}
                                  accept="application/pdf"
                                  existingFile={user?.license?.file} // Pass the existing file data
                                />

                                {/* {errors.file && (
                                  <div className="errorText red-text">{errors.file}</div>
                                )} */}
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="row mt-4">
                          <div className="col-12">
                            <CustomButton
                              variant="btnBlueBG"
                              className="px-5"
                              text="Update"
                              isPending={mutation?.isPending}
                              type="submit"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </form>
                );
              }}
            </Formik>
          </div>
        </div>
      </div>
    </>
  );
};

export default withModal(EditProfile);
