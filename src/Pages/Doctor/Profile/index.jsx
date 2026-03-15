import { useNavigate } from "react-router";
import CustomButton from "../../../Components/CustomButton";
import { useAuth } from "../../../Hooks/useAuth";
import "./style.css";
import { images } from "../../../Assets";
import FileHelper from "../../../Utils/helper";

const Profile = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleLogin = () => {
    const clientId = process.env.REACT_APP_WEBEX_CLIENT_ID;
    const redirectUri = encodeURIComponent(
      process.env.REACT_APP_WEBEX_REDIRECT_URI
    );

    const scope = encodeURIComponent(
      "meeting:admin_preferences_write meeting:recordings_read spark:all meeting:admin_schedule_write meeting:admin_preferences_read meeting:schedules_read meeting:participants_read meeting:admin_participants_read meeting:preferences_write meeting:admin_recordings_read meeting:recordings_write meeting:preferences_read meeting:transcripts_read meeting:schedules_write spark:kms meeting:controls_write meeting:admin_recordings_write meeting:controls_read meeting:participants_write meeting:admin_config_write meeting:admin_config_read meeting:admin_transcripts_read meeting:admin_schedule_read"
    );

    const state = `webex_oauth_state_123__doctor_${user?.id}`;

    const authUrl = `https://webexapis.com/v1/authorize?client_id=${clientId}&response_type=code&redirect_uri=${redirectUri}&scope=${scope}&state=${state}`;

    window.location.href = authUrl;
  };

  const renderSessionTypes = () => (
    <div className="col-lg-12">
      <h4>Session Type</h4>
      <div className="row">
        {user?.session_type?.length ? (
          user.session_type.map((item, index) => (
            <div className="col-md-6 mb-3" key={index}>
              <p className="secondaryText">{item.session_type}</p>
              {/* <p className="secondaryText">AED {item.price}</p> */}
            </div>
          ))
        ) : (
          <p className="secondaryText">No session types available</p>
        )}
      </div>
    </div>
  );

  const renderEducationDetails = () =>
    user?.education?.length > 0 && (
      <div className="col-lg-12 mb-4">
        <div className="row">
          <div className="col-lg-12 mb-3">
            <h4>Education Details</h4>
          </div>
          {user.education.map((education, index) => (
            <div className="col-lg-6 mb-3" key={index}>
              <h4 className="secondaryLabel">Institute Name:</h4>
              <p className="secondaryText">{education?.institution_name}</p>
              <h4 className="secondaryLabel">Degree Title:</h4>
              <p className="secondaryText">{education?.degree_title}</p>
            </div>
          ))}
        </div>
      </div>
    );

  const renderLicenseDetails = () =>
    user?.license && (
      <div className="col-lg-12 mb-4">
        <div className="row">
          <div className="col-lg-12 mb-3">
            <h4>License Details</h4>
          </div>
          <div className="col-lg-6 mb-3">
            <h4 className="secondaryLabel">License Authority:</h4>
            <p className="secondaryText">
              {user.license?.authroity ?? user.license?.authority}
            </p>
          </div>
          <div className="col-lg-6 mb-3">
            <h4 className="secondaryLabel">License Number:</h4>
            <p className="secondaryText">{user.license?.number}</p>
          </div>
          <div className="col-lg-6 mb-3">
            <h4 className="secondaryLabel">License Expiry:</h4>
            <p className="secondaryText">{user.license?.expiry}</p>
          </div>
          <div className="col-lg-6 mb-3">
            <h4 className="secondaryLabel">Specialty:</h4>
            <p className="secondaryText">{user.license?.specialty}</p>
          </div>
          {user?.license?.file && (
            <div className="col-2">
              <FileHelper.FilePreview
                file={user.license.file}
                imageProps={{
                  width: 200,
                  style: { maxHeight: "200px", objectFit: "contain" },
                }}
                pdfProps={{ size: 80 }}
              />
            </div>
          )}
        </div>
      </div>
    );

  return (
    <div className="dashCard mb-4">
      <div className="row mb-3">
        <div className="col-12">
          <h2 className="mainTitle">My Profile</h2>
        </div>
      </div>

      <div className="row mb-3">
        <div className="col-12 mb-2 text-end">
          <button
            onClick={handleLogin}
            style={{
              padding: "10px 20px",
              backgroundColor: "#007AAA",
              color: "white",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
            }}
          >
            Login with Webex
          </button>
        </div>
        <div className="col-12">
          <div className="row mb-3">
            <div className="col-lg-12 mb-3">
              <div className="profileImage">
                <img src={user?.file?.file_url || images.avatar} alt="User" />
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-lg-8">
              <div className="row mb-4">
                <div className="col-lg-12 mb-3">
                  <h4 className="secondaryLabel">Full Name</h4>
                  <p className="secondaryText">
                    {user?.first_name} {user?.last_name}
                  </p>
                </div>
                <div className="col-lg-6 mb-3">
                  <h4 className="secondaryLabel">Contact Number:</h4>
                  <p className="secondaryText">{user?.phone_number}</p>
                </div>
                <div className="col-lg-12 mb-3">
                  <h4 className="secondaryLabel">Email Address</h4>
                  <p className="secondaryText">{user?.email}</p>
                </div>
                <div className="col-lg-6 mb-3">
                  <h4 className="secondaryLabel">Professional Type:</h4>
                  <p className="secondaryText">{user?.professional}</p>
                </div>

                {user?.complete_profile && (
                  <>
                    <div className="col-lg-6 mb-3">
                      <h4 className="secondaryLabel">Your Experience:</h4>
                      <p className="secondaryText">{user?.experience}</p>
                    </div>
                    <div className="col-lg-6 mb-3">
                      <h4 className="secondaryLabel">Languages:</h4>
                      <p className="secondaryText">
                        {user?.languages?.map((lang) => lang.trim()).join(", ")}
                      </p>
                    </div>
                    <div className="col-lg-12 mb-3">
                      <h4 className="secondaryLabel">About:</h4>
                      <p className="secondaryText">{user?.about}</p>
                    </div>
                    {renderSessionTypes()}
                    {renderEducationDetails()}
                    {renderLicenseDetails()}
                  </>
                )}
              </div>
            </div>

            <div className="col-md-12 d-flex align-items-center gap-3 flex-wrap">
              <CustomButton
                type="button"
                variant="btnBlueBG"
                className="px-5"
                text="Edit Profile"
                onClick={() => navigate("/edit-profile")}
              />
              <CustomButton
                type="button"
                className="primaryColor"
                text="Change Password"
                onClick={() => navigate("/change-password")}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
