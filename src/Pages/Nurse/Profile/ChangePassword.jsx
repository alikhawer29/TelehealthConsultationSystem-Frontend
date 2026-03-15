import { useState } from "react";
import BackButton from "../../../Components/BackButton";
import "./style.css";
import withModal from "../../../HOC/withModal";
import { useMutation } from "@tanstack/react-query";
import { showToast } from "../../../Components/Toast";
import { Formik } from "formik";
import { changePassword } from "../../../Config/Validations";
import CustomInput from "../../../Components/CustomInput";
import CustomButton from "../../../Components/CustomButton";
import { passwordUpdate } from "../../../Services/User/Nurse/Profile";
import { usePageTitle } from "../../../Utils/helper";

const ChangePassword = ({ showModal }) => {
  usePageTitle("Change Password");

  const [errorMessage, setErrorMessage] = useState("");

  const mutation = useMutation({
    mutationFn: passwordUpdate,
    onSuccess: () => {
      showModal(`Password Updated successfully`, null, true, "/profile");
    },
    onError: (error) => {
      setErrorMessage(error?.message || "An unexpected error occurred.");
      showToast(error.message, "error");
    },
  });

  const handleSubmit = (values, { resetForm }) => {
    mutation.mutate(values, { context: { resetForm } });
  };
  return (
    <>
      <div className="dashCard mb-4">
        <div className="row mb-3">
          <div className="col-md-12">
            <h2 className="mainTitle">
              <BackButton />
              Change Password
            </h2>
          </div>
        </div>
        <div className="row mb-3">
          <div className="col-xl-4 col-lg-4">
            <Formik
              initialValues={{
                current_password: "",
                password: "",
                password_confirmation: "",
              }}
              validationSchema={changePassword}
              onSubmit={handleSubmit}
            >
              {({
                values,
                errors,
                touched,
                handleChange,
                handleBlur,
                handleSubmit,
              }) => (
                <form onSubmit={handleSubmit} className="pCPass">
                  <div className="row mb-3">
                    <div className="col-md-12">
                      <CustomInput
                        label="Current Password"
                        labelclass="mainLabel"
                        type="password"
                        placeholder="Enter Current Password"
                        className="mainInput"
                        id="current_password"
                        value={values.current_password}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={
                          touched.current_password && errors.current_password
                        }
                      />
                    </div>
                    <div className="col-md-12">
                      <CustomInput
                        label="New Password"
                        labelclass="mainLabel"
                        type="password"
                        placeholder="Enter New Password"
                        className="mainInput"
                        id="password"
                        value={values.password}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={touched.password && errors.password}
                      />
                    </div>
                    <div className="col-md-12">
                      <CustomInput
                        label="Confirm New Password"
                        labelclass="mainLabel"
                        type="password"
                        placeholder="Confirm New Password"
                        className="mainInput"
                        id="password_confirmation"
                        value={values.password_confirmation}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={
                          touched.password_confirmation &&
                          errors.password_confirmation
                        }
                      />
                    </div>
                  </div>
                  <div className="row mb-3">
                    <div className="col-md-12">
                      <CustomButton
                        type="submit"
                        variant="btnBlueBG"
                        className="px-5"
                        text="Update"
                        isPending={mutation.isPending}
                      />
                    </div>
                  </div>
                </form>
              )}
            </Formik>
          </div>
        </div>
      </div>
    </>
  );
};

export default withModal(ChangePassword);
