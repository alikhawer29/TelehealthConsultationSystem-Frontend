import { AuthLayout } from "../Components/AdminLayout/Auth";

const Unauthorized = () => {
  return (
    <AuthLayout
      authTitle="Unauthorized Access"
      authPara="You do not have permission to view this page. Please log in with an authorized account."
    />
  );
};

export default Unauthorized;
