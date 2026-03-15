import { useMutation } from "@tanstack/react-query";
import { Formik } from "formik";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthLayout } from "../../../Components/AdminLayout/Auth";
import CustomButton from "../../../Components/CustomButton";
import CustomInput from "../../../Components/CustomInput";
import CustomModal from "../../../Components/CustomModal";
import { showToast } from "../../../Components/Toast";
import { forgotPassword } from "../../../Config/Validations";
import { password } from "../../../Services/Admin/Password";
import {
  getCode,
  getEmail,
  showErrorToast,
  usePageTitle,
} from "../../../Utils/helper";
const ForgetPassword3 = () => {
  usePageTitle("Forget Password");
  const navigate = useNavigate();
  const [passwordModal, setPasswordModal] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const handleSubmit = async (values) => {
    let email = getEmail();
    let code = getCode();
    values.code = code;
    values.email = email;
    changePasswordMutation.mutate(values);
  };

  const changePasswordMutation = useMutation({
    mutationFn: password,
    onSuccess: (data) => {
      setPasswordModal(true);
      showToast(data?.message, "success");
    },
    onError: (error) => {
      showErrorToast(error);
    },
  });

  return (
    <>
      <AuthLayout
        authTitle="Forgot Password"
        authPara="Type in your new Password"
        backOption={true}
      >
        <Formik
          initialValues={{
            password: "",
            password_confirmation: "",
          }}
          validationSchema={forgotPassword}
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
            <form onSubmit={handleSubmit} className="mt-4">
              <CustomInput
                label="New Password"
                id="password"
                type="password"
                placeholder="Enter New Password"
                labelclass="mainLabel"
                className="mainInput mainInputLogIn"
                value={values.password}
                onChange={handleChange}
                onBlur={handleBlur}
                error={touched.password && errors.password}
              />

              <CustomInput
                label="Confirm Password"
                id="password_confirmation"
                type="password"
                placeholder="Confirm Password"
                labelclass="mainLabel"
                className="mainInput mainInputLogIn"
                value={values.password_confirmation}
                onChange={handleChange}
                onBlur={handleBlur}
                error={
                  touched.password_confirmation && errors.password_confirmation
                }
              />
              <div className="mt-4 text-center">
                <CustomButton
                  type="submit"
                  className="btnBlueBG px-5"
                  text="Update"
                  isPending={changePasswordMutation.isPending}
                />
              </div>
            </form>
          )}
        </Formik>
      </AuthLayout>
      <CustomModal
        show={passwordModal}
        success
        close={() => {
          setPasswordModal(false);
          navigate("/admin/login");
        }}
        heading="Successful"
        para="Your password has been reset. Please login to continue."
      />
    </>
  );
};

export default ForgetPassword3;
