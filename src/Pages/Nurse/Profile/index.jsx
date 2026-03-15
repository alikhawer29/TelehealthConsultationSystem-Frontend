import { useNavigate } from "react-router";
import CustomButton from "../../../Components/CustomButton";
import { useAuth } from "../../../Hooks/useAuth";
import "./style.css";
import { images } from "../../../Assets";
import FileHelper, { usePageTitle } from "../../../Utils/helper";

const Profile = () => {
  usePageTitle("My Profile");

  const { user } = useAuth();
  const navigate = useNavigate();

  if (!user) return null;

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
          <div className="col-lg-6 mb-3"></div>
          {user?.license?.file && (
            <div className="col-2">
              <FileHelper.FilePreview
                file={user?.license?.file}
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
