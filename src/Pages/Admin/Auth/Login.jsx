import { AuthLayout } from "../../../Components/AdminLayout/Auth";
import "./style.css";
import { usePageTitle } from "../../../Utils/helper";
import { loginValidationSchema } from "../../../Config/Validations.jsx";
import { useLogin } from "../../../Hooks/useLogin.js";
import { Formik, Form } from "formik";
import CustomInput from "../../../Components/CustomInput/index.jsx";
import { Link } from "react-router-dom";
import CustomButton from "../../../Components/CustomButton/index.jsx";
import { Form as ReactForm } from "react-bootstrap";
import { useEffect, useRef, useState } from "react";
import { loadCredentials } from "../../../Utils/rememberMeHelper.jsx";

const AdminLogin = () => {
  usePageTitle("Admin Login");
  const loginMutation = useLogin("admin");
  const [rememberMe, setRememberMe] = useState(false);
  const formikRef = useRef(null);

  const handleSubmit = (values) => {
    const payload = {
      ...values,
      rememberMe: rememberMe,
    };
    loginMutation.mutate(payload);
  };

  //for remeber me functionality
  useEffect(() => {
    const { email, password } = loadCredentials();

    if (email && formikRef.current) {
      formikRef.current.setFieldValue("email", email);
      formikRef.current.setFieldValue("password", password);
      setRememberMe(true);
    }
  }, []);

  return (
    <>
      <AuthLayout authTitle="admin login" authPara="log In to Your Account">
        <Formik
          innerRef={formikRef}
          initialValues={{ email: "", password: "" }}
          validationSchema={loginValidationSchema}
          onSubmit={handleSubmit}
        >
          {({ values, handleChange, handleBlur, touched, errors }) => (
            <Form className="mt-3">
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
              <CustomInput
                label="Password"
                id="password"
                type="password"
                placeholder="Enter Password"
                labelclass="mainLabel"
                className="mainInput mainInputLogIn"
                value={values.password}
                onChange={handleChange}
                onBlur={handleBlur}
                error={touched.password && errors.password}
              />
              <div className="d-flex align-items-baseline justify-content-between mt-1">
                <ReactForm.Check
                  type="switch"
                  id="custom-switch"
                  label="Remember Me"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                <Link
                  to={`/admin/forget-password`}
                  className="fw-light text-decoration-underline primaryColor"
                >
                  Forgot Password?
                </Link>
              </div>
              <div className="mt-4 text-center">
                <CustomButton
                  className="px-5 w-100 green-btn"
                  text="Log In"
                  pendingText="Loading..."
                  isPending={loginMutation.isPending}
                  type="submit"
                />
              </div>
            </Form>
          )}
        </Formik>
      </AuthLayout>
    </>
  );
};

export default AdminLogin;
