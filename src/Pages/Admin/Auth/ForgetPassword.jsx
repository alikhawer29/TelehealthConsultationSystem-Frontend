import { Formik } from "formik";
import { AuthLayout } from "../../../Components/AdminLayout/Auth/index.jsx";
import { forgotEmail } from "../../../Config/Validations.jsx";
import CustomInput from "../../../Components/CustomInput/index.jsx";
import CustomButton from "../../../Components/CustomButton/index.jsx";
import { forgotPassword } from "../../../Services/Admin/Password.js";
import { showToast } from "../../../Components/Toast/index.jsx";
import { setEmail, showErrorToast } from "../../../Utils/helper.jsx";
import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";

const ForgetPassword = () => {
  const navigate = useNavigate();

  const handleSubmit = async (values) => {
    forgotPasswordMutation.mutate(values);
    setEmail(values?.email);
  };

  const forgotPasswordMutation = useMutation({
    mutationFn: forgotPassword,
    onSuccess: (data) => {
      showToast(data?.message, "success");
      navigate("/admin/verification");
    },
    onError: (error) => {
      showErrorToast(error);
    },
  });
  return (
    <AuthLayout
      authTitle="Forgot Password"
      authPara="Enter your email address to receive a verification code"
      backOption={true}
    >
      <Formik
        initialValues={{ email: "" }}
        validationSchema={forgotEmail}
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
              label="Email Address"
              id="email"
              type="email"
              placeholder="Enter Email Address"
              labelclass="mainLabel"
              className="mainInput mainInputLogIn"
              value={values.email}
              onChange={handleChange}
              onBlur={handleBlur}
              error={touched.email && errors.email}
            />
            <div className="mt-4 text-center">
              <CustomButton
                type="submit"
                className="w-100 px-5"
                text="Continue"
                isPending={forgotPasswordMutation.isPending}
                pendingText="Loading..."
              />
            </div>
          </form>
        )}
      </Formik>
    </AuthLayout>
  );
};

export default ForgetPassword;
