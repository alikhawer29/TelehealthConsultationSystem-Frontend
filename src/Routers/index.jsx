import { lazy, Suspense } from "react";
import { Navigate, useRoutes } from "react-router-dom";
import { useAuth } from "../Hooks/useAuth";
import GuestRoutes from "./GuestRoutes";
import PrivateRoutes from "./PrivateRoutes";
import { Spinner } from "react-bootstrap";

/* Admin Routes */
const DashboardLayout = lazy(() =>
  import("../Components/AdminLayout/DashboardLayout")
);
// Auth
const ForgetPassword = lazy(() => import("../Pages/Admin/Auth/ForgetPassword"));
const ForgetPassword2 = lazy(() =>
  import("../Pages/Admin/Auth/ForgetPassword2")
);
const ForgetPassword3 = lazy(() =>
  import("../Pages/Admin/Auth/ForgetPassword3")
);
const AdminLogin = lazy(() => import("../Pages/Admin/Auth/Login"));
// Dashboard
const Dashboard = lazy(() => import("../Pages/Admin/Dashboard"));
// Notifications
const NotificationsAdmin = lazy(() => import("../Pages/Admin/Notifications"));
// Profile
const Profile = lazy(() => import("../Pages/Admin/Profile"));
const ChangePassword = lazy(() =>
  import("../Pages/Admin/Profile/ChangePassword")
);
const EditProfile = lazy(() => import("../Pages/Admin/Profile/EditProfile"));
// User Management
const UserManagement = lazy(() => import("../Pages/Admin/UserManagement"));
const UserDetails = lazy(() =>
  import("../Pages/Admin/UserManagement/UserDetails")
);
// Appointments
const AppointmentCalendar = lazy(() =>
  import("../Pages/Admin/AppointmentCalendar")
);
const AppointmentLogs = lazy(() => import("../Pages/Admin/AppointmentLogs"));
const AppointmentDetails = lazy(() =>
  import("../Pages/Admin/AppointmentLogs/AppointmentDetails")
);
const AppointmentLabDetails = lazy(() =>
  import("../Pages/Admin/AppointmentLogs/AppointmentLabDetails")
);
const AppointmentServiceDetails = lazy(() =>
  import("../Pages/Admin/AppointmentLogs/AppointmentServiceDetails")
);
// Chat
const Chat = lazy(() => import("../Pages/Admin/Chat/Chat"));
// Contact Us Information
const ContactUsInformationManagement = lazy(() =>
  import("../Pages/Admin/ContactUsInformationManagement")
);
const AddInformation = lazy(() =>
  import("../Pages/Admin/ContactUsInformationManagement/AddInformation")
);
const EditInformation = lazy(() =>
  import("../Pages/Admin/ContactUsInformationManagement/EditInformation")
);
const InformationDetails = lazy(() =>
  import("../Pages/Admin/ContactUsInformationManagement/InformationDetails")
);
// Healthcare Professionals
const HealthcareProfessionalManagement = lazy(() =>
  import("../Pages/Admin/HealthcareProfessionalManagement")
);
const AddNewProfessional = lazy(() =>
  import("../Pages/Admin/HealthcareProfessionalManagement/AddNewProfessional")
);
const EditProfessional = lazy(() =>
  import("../Pages/Admin/HealthcareProfessionalManagement/EditProfessional")
);
const HealthcareProfessionalDetails = lazy(() =>
  import(
    "../Pages/Admin/HealthcareProfessionalManagement/HealthcareProfessionalDetails"
  )
);
// Lab Service Bundle
const LabServiceBundleManagement = lazy(() =>
  import("../Pages/Admin/LabServiceBundleManagement")
);
const AddBundle = lazy(() =>
  import("../Pages/Admin/LabServiceBundleManagement/AddBundle")
);
const BundleDetails = lazy(() =>
  import("../Pages/Admin/LabServiceBundleManagement/BundleDetails")
);
const EditBundle = lazy(() =>
  import("../Pages/Admin/LabServiceBundleManagement/EditBundle")
);
// Payments
const PaymentLogs = lazy(() => import("../Pages/Admin/PaymentLogs"));
// Query Management
const QueryManagement = lazy(() => import("../Pages/Admin/QueryManagement"));
const QueryDetails = lazy(() =>
  import("../Pages/Admin/QueryManagement/QueryDetails")
);
// Report Management
const ReportManagement = lazy(() => import("../Pages/Admin/ReportManagement"));
const ReportDetails = lazy(() =>
  import("../Pages/Admin/ReportManagement/ReportDetails")
);
// Services
const ServiceManagement = lazy(() =>
  import("../Pages/Admin/ServiceManagement")
);
const AddService = lazy(() =>
  import("../Pages/Admin/ServiceManagement/AddService")
);
const EditService = lazy(() =>
  import("../Pages/Admin/ServiceManagement/EditService")
);
const ServiceDetails = lazy(() =>
  import("../Pages/Admin/ServiceManagement/ServiceDetails")
);
// Slots
const SlotsManagement = lazy(() => import("../Pages/Admin/SlotsManagement"));
const AddSlot = lazy(() => import("../Pages/Admin/SlotsManagement/AddSlot"));
const EditSlot = lazy(() => import("../Pages/Admin/SlotsManagement/EditSlot"));
const SlotDetails = lazy(() =>
  import("../Pages/Admin/SlotsManagement/SlotDetails")
);

const SlotsHistoryManagement = lazy(() =>
  import("../Pages/Admin/SlotsManagement/history")
);
const AdminMedicalManagement = lazy(() =>
  import("../Pages/Admin/MedicalManagement")
);
const AdminMedicalManagementDetails = lazy(() =>
  import("../Pages/Admin/MedicalManagement/MedicalManagementDetails")
);

const AddNewMedical = lazy(() =>
  import("../Pages/Admin/MedicalManagement/AddNewMedical/")
);
// Speciality
const SpecialityManagement = lazy(() =>
  import("../Pages/Admin/SpecialityManagement")
);
const AddSpeciality = lazy(() =>
  import("../Pages/Admin/SpecialityManagement/AddSpeciality")
);
const EditSpeciality = lazy(() =>
  import("../Pages/Admin/SpecialityManagement/EditSpeciality")
);
const SpecialityDetails = lazy(() =>
  import("../Pages/Admin/SpecialityManagement/SpecialityDetails")
);
// Insurance
const InsuranceLogs = lazy(() => import("../Pages/Admin/InsuranceLogs"));
const InsuranceDetails = lazy(() =>
  import("../Pages/Admin/InsuranceLogs/details")
);

const AboutUsManagement = lazy(() =>
  import("../Pages/Admin/AboutUsManagement")
);
const AboutUsDetails = lazy(() =>
  import("../Pages/Admin/AboutUsManagement/AboutUsDetails")
);
const AboutUsAddEdit = lazy(() =>
  import("../Pages/Admin/AboutUsManagement/AddEditAboutUs")
);

/* Doctor Routes */

const DoctorDashboard = lazy(() => import("../Pages/Doctor/Dashboard"));
const DoctorProfile = lazy(() => import("../Pages/Doctor/Profile"));
const DoctorEditProfile = lazy(() =>
  import("../Pages/Doctor/Profile/EditProfile")
);
const DoctorChangePassword = lazy(() =>
  import("../Pages/Doctor/Profile/ChangePassword")
);
const DoctorSlotsManagement = lazy(() =>
  import("../Pages/Doctor/SlotsManagement/")
);
const MedicalManagement = lazy(() =>
  import("../Pages/Doctor/MedicalManagement/")
);
const MedicalManagementDetails = lazy(() =>
  import("../Pages/Doctor/MedicalManagement/MedicalManagementDetails/")
);

const DoctorAddSlot = lazy(() =>
  import("../Pages/Doctor/SlotsManagement/AddSlot")
);
const DoctorEditSlot = lazy(() =>
  import("../Pages/Doctor/SlotsManagement/EditSlot")
);
const DoctorSlotDetails = lazy(() =>
  import("../Pages/Doctor/SlotsManagement/SlotDetails")
);
const DoctorChat = lazy(() => import("../Pages/Doctor/Chat/Chat"));
const DoctorAppointmentCalendar = lazy(() =>
  import("../Pages/Doctor/AppointmentCalendar")
);
const DoctorAppointmentLogs = lazy(() =>
  import("../Pages/Doctor/AppointmentLogs")
);
const DoctorAppointmentDetails = lazy(() =>
  import("../Pages/Doctor/AppointmentLogs/AppointmentDetails")
);
const NotificationsDoctor = lazy(() => import("../Pages/Doctor/Notifications"));
const SessionsRecording = lazy(() => import("../Pages/Doctor/Sessions"));
const ChatSession = lazy(() => import("../Pages/Doctor/Sessions/ChatDetails"));
const VideoRecording = lazy(() =>
  import("../Pages/Doctor/Sessions/VideoDetails")
);
const CallRecording = lazy(() =>
  import("../Pages/Doctor/Sessions/CallDetails")
);
const AppointmentCall = lazy(() =>
  import("../Pages/Doctor/AppointmentLogs/AppointmentCall")
);
const AppointmentCallGuest = lazy(() =>
  import("../Pages/Doctor/AppointmentLogs/AppointmentCallGuest")
);

const AddNewMedicalDoctor = lazy(() =>
  import("../Pages/Doctor/MedicalManagement/AddNewMedical/")
);

// Report Management
const ReportManagementDoctor = lazy(() =>
  import("../Pages/Doctor/ReportManagement")
);
const ReportDetailsDoctor = lazy(() =>
  import("../Pages/Doctor/ReportManagement/ReportDetails")
);

/* Nurse Routes */
const NurseDashboard = lazy(() => import("../Pages/Nurse/Dashboard"));
const NurseProfile = lazy(() => import("../Pages/Nurse/Profile"));
const NurseAppointmentLogs = lazy(() =>
  import("../Pages/Nurse/AppointmentLogs")
);
const NurseAppointmentDetails = lazy(() =>
  import("../Pages/Nurse/AppointmentLogs/AppointmentDetails")
);
const NurseAppointmentCalendar = lazy(() =>
  import("../Pages/Nurse/AppointmentCalendar")
);
const NurseChat = lazy(() => import("../Pages/Nurse/Chat/Chat"));
const NotificationsNurse = lazy(() => import("../Pages/Nurse/Notifications"));
const NurseEditProfile = lazy(() =>
  import("../Pages/Nurse/Profile/EditProfile")
);
const NurseChangePassword = lazy(() =>
  import("../Pages/Nurse/Profile/ChangePassword")
);
const NurseMedicalManagement = lazy(() =>
  import("../Pages/Nurse/MedicalManagement")
);
const NurseMedicalManagementDetails = lazy(() =>
  import("../Pages/Nurse/MedicalManagement/MedicalManagementDetails")
);

const AddNewMedicalNurse = lazy(() =>
  import("../Pages/Nurse/MedicalManagement/AddNewMedical/")
);

/* Physician Routes */
const PhysicianDashboard = lazy(() => import("../Pages/Physician/Dashboard"));
const PhysicianAppointmentCalendar = lazy(() =>
  import("../Pages/Physician/AppointmentCalendar")
);
const PhysicianProfile = lazy(() => import("../Pages/Physician/Profile"));
const PhysicianEditProfile = lazy(() =>
  import("../Pages/Physician/Profile/EditProfile")
);
const PhysicianChangePassword = lazy(() =>
  import("../Pages/Physician/Profile/ChangePassword")
);
const NotificationsPhysician = lazy(() =>
  import("../Pages/Physician/Notifications")
);
const PhysicianChat = lazy(() => import("../Pages/Physician/Chat/Chat"));
const PhysicianAppointmentLogs = lazy(() =>
  import("../Pages/Physician/AppointmentLogs")
);
const PhysicianAppointmentDetails = lazy(() =>
  import("../Pages/Physician/AppointmentLogs/AppointmentDetails")
);
const PhysicianMedicalManagement = lazy(() =>
  import("../Pages/Physician/MedicalManagement")
);
const PhysicianMedicalManagementDetails = lazy(() =>
  import("../Pages/Physician/MedicalManagement/MedicalManagementDetails")
);

const AddNewMedicalPhysician = lazy(() =>
  import("../Pages/Physician/MedicalManagement/AddNewMedical/")
);

const UserLogin = lazy(() => import("../Pages/Auth/Login"));
const UserForgetPassword = lazy(() => import("../Pages/Auth/ForgetPassword"));
const UserForgetPassword2 = lazy(() => import("../Pages/Auth/ForgetPassword2"));
const UserForgetPassword3 = lazy(() => import("../Pages/Auth/ForgetPassword3"));
const Unauthorized = lazy(() => import("../Pages/Unauthorized"));

const BannerManagement = lazy(() =>
  import("../Pages/Admin/BannerManagement/index")
);
const AddBanner = lazy(() =>
  import("../Pages/Admin/BannerManagement/AddBanner")
);
const BannerDetails = lazy(() =>
  import("../Pages/Admin/BannerManagement/BannerDetails")
);
const EditBanner = lazy(() =>
  import("../Pages/Admin/BannerManagement/EditBanner")
);

const OrderMedicationRequestManagemet = lazy(() =>
  import("../Pages/Admin/OrderMedicationRequestManagemet/index")
);
const OrderMedicationDetails = lazy(() =>
  import(
    "../Pages/Admin/OrderMedicationRequestManagemet/OrderMedicationDetails"
  )
);

const withSuspense = (Component) => (
  <Suspense
    fallback={
      <div className="fallbackSpinner">
        <Spinner />
      </div>
    }
  >
    <Component />
  </Suspense>
);

// GUEST ROUTES — ADMIN
const adminGuestRoutes = {
  element: <GuestRoutes roleType="admin" />,
  children: [
    { path: "admin", element: withSuspense(AdminLogin) },
    { path: "admin/login", element: withSuspense(AdminLogin) },
    {
      path: "admin/forget-password",
      element: withSuspense(ForgetPassword),
    },
    {
      path: "admin/verification",
      element: withSuspense(ForgetPassword2),
    },
    {
      path: "admin/set-password",
      element: withSuspense(ForgetPassword3),
    },
    { path: "admin/*", element: <Navigate to="/admin/login" replace /> },
  ],
};

// GUEST ROUTES — DOCTOR / NURSE / PHYSICIAN
const userGuestRoutes = {
  element: <GuestRoutes roleType={["doctor", "nurse", "physician"]} />,
  children: [
    { path: "/", element: withSuspense(UserLogin) },
    { path: "/login", element: withSuspense(UserLogin) },
    { path: "/forget-password", element: withSuspense(UserForgetPassword) },
    { path: "/verification", element: withSuspense(UserForgetPassword2) },
    { path: "/set-password", element: withSuspense(UserForgetPassword3) },
  ],
};

// PRIVATE ROUTES — DOCTOR
const doctorRoutes = {
  element: <PrivateRoutes allowedRoles={["doctor"]} />,
  children: [
    {
      element: withSuspense(DashboardLayout),
      children: [
        { path: "/*", element: <Navigate to="/dashboard" replace /> },
        { path: "/dashboard", element: withSuspense(DoctorDashboard) },
        { path: "/profile", element: withSuspense(DoctorProfile) },
        { path: "/edit-profile", element: withSuspense(DoctorEditProfile) },
        {
          path: "/change-password",
          element: withSuspense(DoctorChangePassword),
        },
        {
          path: "/slots-management",
          element: withSuspense(DoctorSlotsManagement),
        },
        {
          path: "/slots-management/add-slot",
          element: withSuspense(DoctorAddSlot),
        },
        {
          path: "/slots-management/details/edit/:id",
          element: withSuspense(DoctorEditSlot),
        },
        {
          path: "/slots-management/details/:id",
          element: withSuspense(DoctorSlotDetails),
        },
        { path: "/chat", element: withSuspense(DoctorChat) },
        {
          path: "/appointment-calendar",
          element: withSuspense(DoctorAppointmentCalendar),
        },
        {
          path: "/appointment-logs",
          element: withSuspense(DoctorAppointmentLogs),
        },
        {
          path: "/appointment-logs/:id",
          element: withSuspense(DoctorAppointmentDetails),
        },
        { path: "/notifications", element: withSuspense(NotificationsDoctor) },
        {
          path: "/sessions-recording",
          element: withSuspense(SessionsRecording),
        },
        {
          path: "/sessions-recording/video/:id",
          element: withSuspense(VideoRecording),
        },
        {
          path: "/sessions-recording/call/:id",
          element: withSuspense(CallRecording),
        },
        {
          path: "/sessions-recording/chat/:id",
          element: withSuspense(ChatSession),
        },
        {
          path: "/appointment-logs/sessions-call/:id",
          element: withSuspense(AppointmentCall),
        },
        {
          path: "/appointment-logs/sessions-call-guest/:id",
          element: withSuspense(AppointmentCallGuest),
        },
        {
          path: "/medical-management",
          element: withSuspense(MedicalManagement),
        },
        {
          path: "/medical-management/details/:id",
          element: withSuspense(MedicalManagementDetails),
        },
        {
          path: "/medical-management/add",
          element: withSuspense(AddNewMedicalDoctor),
        },
        {
          path: "/report-management",
          element: withSuspense(ReportManagementDoctor),
        },
        {
          path: "/report-management/:id",
          element: withSuspense(ReportDetailsDoctor),
        },
      ],
    },
  ],
};

// PRIVATE ROUTES — NURSE
const nurseRoutes = {
  element: <PrivateRoutes allowedRoles={["nurse"]} />,
  children: [
    {
      element: withSuspense(DashboardLayout),
      children: [
        { path: "/*", element: <Navigate to="/dashboard" replace /> },
        { path: "/dashboard", element: withSuspense(NurseDashboard) },
        { path: "/profile", element: withSuspense(NurseProfile) },
        { path: "/edit-profile", element: withSuspense(NurseEditProfile) },
        {
          path: "/change-password",
          element: withSuspense(NurseChangePassword),
        },
        {
          path: "/appointment-logs",
          element: withSuspense(NurseAppointmentLogs),
        },
        {
          path: "/appointment-logs/:id",
          element: withSuspense(NurseAppointmentDetails),
        },
        { path: "/chat", element: withSuspense(NurseChat) },
        {
          path: "/appointment-calendar",
          element: withSuspense(NurseAppointmentCalendar),
        },
        { path: "/notifications", element: withSuspense(NotificationsNurse) },
        {
          path: "/medical-management",
          element: withSuspense(NurseMedicalManagement),
        },
        {
          path: "/medical-management/details/:id",
          element: withSuspense(NurseMedicalManagementDetails),
        },
        {
          path: "/medical-management/add",
          element: withSuspense(AddNewMedicalNurse),
        },
      ],
    },
  ],
};

// PRIVATE ROUTES — PHYSICIAN
const physicianRoutes = {
  element: <PrivateRoutes allowedRoles={["physician"]} />,
  children: [
    {
      element: withSuspense(DashboardLayout),
      children: [
        {
          path: "/*",
          element: <Navigate to="/dashboard" replace />,
        },
        { path: "/dashboard", element: withSuspense(PhysicianDashboard) },
        { path: "/profile", element: withSuspense(PhysicianProfile) },
        { path: "/edit-profile", element: withSuspense(PhysicianEditProfile) },
        {
          path: "/change-password",
          element: withSuspense(PhysicianChangePassword),
        },
        {
          path: "/notifications",
          element: withSuspense(NotificationsPhysician),
        },
        {
          path: "/appointment-calendar",
          element: withSuspense(PhysicianAppointmentCalendar),
        },
        { path: "/chat", element: withSuspense(PhysicianChat) },
        {
          path: "/appointment-logs",
          element: withSuspense(PhysicianAppointmentLogs),
        },
        {
          path: "/appointment-logs/:id",
          element: withSuspense(PhysicianAppointmentDetails),
        },
        {
          path: "/medical-management",
          element: withSuspense(PhysicianMedicalManagement),
        },
        {
          path: "/medical-management/details/:id",
          element: withSuspense(PhysicianMedicalManagementDetails),
        },

        {
          path: "/medical-management/add",
          element: withSuspense(AddNewMedicalPhysician),
        },
      ],
    },
  ],
};

// PRIVATE ROUTES — ADMIN
const adminRoutes = {
  element: <PrivateRoutes allowedRoles={["admin"]} />,
  children: [
    {
      element: withSuspense(DashboardLayout),
      children: [
        {
          path: "admin/*",
          element: <Navigate to="/admin/dashboard" replace />,
        },
        { path: "admin/dashboard", element: withSuspense(Dashboard) },
        {
          path: "admin/appointment-calendar",
          element: withSuspense(AppointmentCalendar),
        },
        {
          path: "admin/appointment-logs",
          element: withSuspense(AppointmentLogs),
        },
        {
          path: "admin/appointment-logs/:id",
          element: withSuspense(AppointmentDetails),
        },
        {
          path: "admin/appointment-logs/service/:id",
          element: withSuspense(AppointmentServiceDetails),
        },
        {
          path: "admin/appointment-logs/lab/:id",
          element: withSuspense(AppointmentLabDetails),
        },
        {
          path: "admin/contact-us-information-management",
          element: withSuspense(ContactUsInformationManagement),
        },
        {
          path: "admin/contact-us-information-management/:id",
          element: withSuspense(InformationDetails),
        },
        {
          path: "admin/contact-us-information-management/edit/:id",
          element: withSuspense(EditInformation),
        },
        {
          path: "admin/contact-us-information-management/add",
          element: withSuspense(AddInformation),
        },
        {
          path: "admin/healthcare-professional-management",
          element: withSuspense(HealthcareProfessionalManagement),
        },
        {
          path: "admin/healthcare-professional-management/details/:id",
          element: withSuspense(HealthcareProfessionalDetails),
        },
        {
          path: "admin/healthcare-professional-management/add",
          element: withSuspense(AddNewProfessional),
        },
        {
          path: "admin/healthcare-professional-management/edit/:id",
          element: withSuspense(EditProfessional),
        },
        {
          path: "admin/service-management",
          element: withSuspense(ServiceManagement),
        },
        {
          path: "admin/service-management/add",
          element: withSuspense(AddService),
        },
        {
          path: "admin/service-management/details/:id",
          element: withSuspense(ServiceDetails),
        },
        {
          path: "admin/service-management/edit/:id",
          element: withSuspense(EditService),
        },
        {
          path: "admin/lab-service-bundle-management",
          element: withSuspense(LabServiceBundleManagement),
        },
        {
          path: "admin/lab-service-bundle-management/add",
          element: withSuspense(AddBundle),
        },
        {
          path: "admin/lab-service-bundle-management/details/:id",
          element: withSuspense(BundleDetails),
        },
        {
          path: "admin/lab-service-bundle-management/edit/:id",
          element: withSuspense(EditBundle),
        },
        {
          path: "admin/slots-management",
          element: withSuspense(SlotsManagement),
        },
        {
          path: "admin/slots-management/history/:id",
          element: withSuspense(SlotsHistoryManagement),
        },
        { path: "admin/slots-management/add", element: withSuspense(AddSlot) },
        {
          path: "admin/slots-management/details/:id",
          element: withSuspense(SlotDetails),
        },
        {
          path: "admin/slots-management/details/edit/:id",
          element: withSuspense(EditSlot),
        },
        { path: "admin/profile", element: withSuspense(Profile) },
        { path: "admin/edit-profile", element: withSuspense(EditProfile) },
        {
          path: "admin/change-password",
          element: withSuspense(ChangePassword),
        },
        {
          path: "admin/user-management",
          element: withSuspense(UserManagement),
        },
        {
          path: "admin/user-management/:id",
          element: withSuspense(UserDetails),
        },
        {
          path: "admin/query-management",
          element: withSuspense(QueryManagement),
        },
        {
          path: "admin/query-management/:id",
          element: withSuspense(QueryDetails),
        },
        {
          path: "admin/report-management",
          element: withSuspense(ReportManagement),
        },
        {
          path: "admin/report-management/:id",
          element: withSuspense(ReportDetails),
        },
        {
          path: "admin/speciality-management",
          element: withSuspense(SpecialityManagement),
        },
        {
          path: "admin/speciality-management/:id",
          element: withSuspense(SpecialityDetails),
        },
        {
          path: "admin/speciality-management/add",
          element: withSuspense(AddSpeciality),
        },
        {
          path: "admin/speciality-management/edit/:id",
          element: withSuspense(EditSpeciality),
        },
        { path: "admin/payment-logs", element: withSuspense(PaymentLogs) },
        {
          path: "admin/notifications",
          element: withSuspense(NotificationsAdmin),
        },
        { path: "admin/chat", element: withSuspense(Chat) },
        { path: "admin/insurance-logs", element: withSuspense(InsuranceLogs) },
        {
          path: "admin/insurance-details/:id",
          element: withSuspense(InsuranceDetails),
        },
        {
          path: "admin/banner-management",
          element: withSuspense(BannerManagement),
        },
        {
          path: "admin/banner-management/add",
          element: withSuspense(AddBanner),
        },
        {
          path: "admin/banner-management/details/:id",
          element: withSuspense(BannerDetails),
        },
        {
          path: "admin/banner-management/edit/:id",
          element: withSuspense(EditBanner),
        },
        {
          path: "admin/order-medication-request",
          element: withSuspense(OrderMedicationRequestManagemet),
        },
        {
          path: "admin/order-medication-request/:id",
          element: withSuspense(OrderMedicationDetails),
        },
        {
          path: "admin/medical-management",
          element: withSuspense(AdminMedicalManagement),
        },
        {
          path: "admin/medical-management/details/:id",
          element: withSuspense(AdminMedicalManagementDetails),
        },
        {
          path: "admin/medical-management/add",
          element: withSuspense(AddNewMedical),
        },
        {
          path: "admin/about-us-management",
          element: withSuspense(AboutUsManagement),
        },
        {
          path: "admin/about-us-management/:id",
          element: withSuspense(AboutUsDetails),
        },
        {
          path: "admin/about-us-management/add",
          element: withSuspense(AboutUsAddEdit),
        },
        {
          path: "admin/about-us-management/edit/:id",
          element: withSuspense(AboutUsAddEdit),
        },
      ],
    },
  ],
};

// FALLBACK / ERROR ROUTES
const fallbackRoutes = [
  { path: "/unauthorized", element: withSuspense(Unauthorized) },
  { path: "*", element: withSuspense(Unauthorized) },
];

// === MAIN ROUTER FUNCTION ===
const Routers = () => {
  const { role, checkAuth } = useAuth();
  let routes = [adminGuestRoutes, userGuestRoutes];

  if (checkAuth) {
    switch (role) {
      case "doctor":
        routes.push(doctorRoutes);
        break;
      case "nurse":
        routes.push(nurseRoutes);
        break;
      case "physician":
        routes.push(physicianRoutes);
        break;
      case "admin":
        routes.push(adminRoutes);
        break;
      default:
        routes.push({ path: "*", element: <Unauthorized /> });
    }
  }

  routes.push(...fallbackRoutes);

  return useRoutes(routes);
};

export default Routers;
