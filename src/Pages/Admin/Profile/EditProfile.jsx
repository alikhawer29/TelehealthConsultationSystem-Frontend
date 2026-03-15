import { faCamera } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Formik } from "formik";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { images } from "../../../Assets";
import BackButton from "../../../Components/BackButton";
import CustomButton from "../../../Components/CustomButton";
import CustomInput from "../../../Components/CustomInput";
import { adminProfileValidation } from "../../../Config/Validations";
import withModal from "../../../HOC/withModal";
import { useAuth } from "../../../Hooks/useAuth";
import { showErrorToast, validateImage } from "../../../Utils/helper";
import PhoneInput, { parsePhoneNumber } from "react-phone-number-input";
import "react-phone-number-input/style.css";
import "./style.css";
import { useMutation } from "@tanstack/react-query";
// import { setData } from "../../../Store/actions";
import { setData } from "../../../Store/reducers/dataSlice";
import { updateProfile } from "../../../Services/Admin/Profile";

const EditProfile = ({ showModal }) => {
  const { user } = useAuth();
  const dispatch = useDispatch();

  const [imageObject, setImageObject] = useState({});
  const [profilePic, setProfilePic] = useState(user?.file?.file_url);

  const handleImageChange = (e, setFieldValue, setFieldError) => {
    const file = e.target.files[0];
    if (validateImage(file)) {
      setFieldError("image", validateImage(file));
    } else {
      setFieldError("image", "");
      setProfilePic(URL.createObjectURL(file));
      setImageObject(file);
    }
  };

  const handleSubmit = async (values) => {
    values.image = imageObject;
    let parsedMobileNumber;
    if (values.phone?.length > 3) {
      parsedMobileNumber = parsePhoneNumber(values.phone, "US");
    }
    let finalData = {
      ...values,
      ...(parsedMobileNumber && {
        phone: parsedMobileNumber.nationalNumber,
        country_code: parsedMobileNumber
          ? `+${parsedMobileNumber.countryCallingCode}`
          : "",
      }),
    };

    mutation.mutate(finalData);
  };

  const mutation = useMutation({
    mutationFn: updateProfile,
    onSuccess: (response) => {
      dispatch(setData(response.detail));
      showModal(`Profile updated successfully`, null, true, "/admin/profile");
    },
    onError: (error) => {
      showErrorToast(error?.data);
    },
  });

  const initialValues = {
    first_name: user?.first_name || "",
    last_name: user?.last_name || "",
    phone: user.phone_number || "",
  };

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
              validationSchema={adminProfileValidation}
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
                          <img
                            src={profilePic ?? images.userImage}
                            alt="User"
                          />
                          <input
                            type="file"
                            accept="image/*"
                            className="d-none"
                            id="profileImage"
                            onChange={(event) =>
                              handleImageChange(
                                event,
                                setFieldValue,
                                setFieldError
                              )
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
                      <div className="col-lg-8">
                        <div className="row mb-3">
                          <div className="col-md-8">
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
                        </div>

                        <div className="row mb-3">
                          <div className="col-md-8">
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
                          <div className="col-md-8">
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
                            {touched.phone && errors.phone ? (
                              <div className="text-danger">{errors.phone}</div>
                            ) : null}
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
