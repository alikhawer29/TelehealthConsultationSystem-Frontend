import { Formik } from "formik";
import { AuthLayout } from "../../../Components/AdminLayout/Auth";
import CustomInput from "../../../Components/CustomInput";
import CustomButton from "../../../Components/CustomButton";
import { useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { showToast } from "../../../Components/Toast";
import {
  getEmail,
  setCode,
  showErrorToast,
  usePageTitle,
} from "../../../Utils/helper";
import { forgotPassword, verifyCode } from "../../../Services/Admin/Password";
import { useEffect, useState } from "react";
import { forgotCode } from "../../../Config/Validations";

const ForgetPassword2 = () => {
  usePageTitle("Forget Password");
  const navigate = useNavigate();
  const [remainingTime, setRemainingTime] = useState(0); // Countdown timer

  const handleSubmit = async (values) => {
    let email = getEmail();
    values.email = email;
    VerifyCodeMutation.mutate(values);
    setCode(values);
  };

  const VerifyCodeMutation = useMutation({
    mutationFn: verifyCode,
    onSuccess: (data) => {
      showToast(data?.message, "success");
      navigate("/admin/set-password");
    },
    onError: (error) => {
      showErrorToast(error);
    },
  });

  const resendCode = async (e) => {
    e.preventDefault();
    let email = getEmail();
    resendCodeMutation.mutate({ email: email });
  };

  const resendCodeMutation = useMutation({
    mutationFn: forgotPassword,
    onSuccess: (data) => {
      setRemainingTime(60);
      showToast(data?.message, "success");
    },
    onError: (error) => {
      showErrorToast(error);
    },
  });

  // Countdown effect
  useEffect(() => {
    let timer;
    if (remainingTime > 0) {
      timer = setInterval(() => {
        setRemainingTime((prevTime) => prevTime - 1);
      }, 1000);
    } else {
      clearInterval(timer);
    }

    return () => clearInterval(timer);
  }, [remainingTime]);

  return (
    <AuthLayout
      authTitle="Forgot Password"
      authPara="An email has been sent to you with a verification code. Please enter it here."
      backOption={true}
    >
      <Formik
        initialValues={{ code: "" }}
        validationSchema={forgotCode}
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
              label="Verification Code"
              id="code"
              type="number"
              placeholder="Enter Verification Code"
              labelclass="mainLabel"
              className="mainInput mainInputLogIn"
              value={values.code}
              onChange={handleChange}
              onBlur={handleBlur}
              error={touched.code && errors.code}
            />
            <div className="d-flex align-items-baseline justify-content-end mt-1">
              {remainingTime === 0 ? (
                <button
                  type="button"
                  className="notButton text-decoration-underline"
                  onClick={resendCode}
                >
                  {resendCodeMutation.isPending ? "Sending..." : "Resend Code"}
                </button>
              ) : (
                <p className="text-danger m-0">
                  Resending in {remainingTime} seconds
                </p>
              )}
            </div>
            <div className="mt-4 text-center">
              <CustomButton
                type="submit"
                className="w-100 px-5"
                text="Continue"
                isPending={VerifyCodeMutation.isPending}
              />
            </div>
          </form>
        )}
      </Formik>
    </AuthLayout>
  );
};

export default ForgetPassword2;
