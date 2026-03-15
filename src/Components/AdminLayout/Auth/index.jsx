import { Link, useLocation } from "react-router-dom";
import "./style.css";
import { images } from "../../../Assets";

export const AuthLayout = (props) => {
  const location = useLocation();
  const isAdmin = location.pathname.includes("/admin/");
  const loginPath = isAdmin ? "/admin/login" : "/login";

  return (
    <>
      <section className={`authBg ${props?.authClasMain}`}>
        <div className="container-fluid">
          <div className="row">
            <div className="col-xxl-10 ps-lg-5 col-xl-11 mx-auto">
              <div className="row">
                <div className="col-12">
                  <div className="authBox mx-auto">
                    <div className="auth-form-inner">
                      <div className="text-center">
                        <img
                          src={images.logo}
                          alt=""
                          width={200}
                          className="img-fluid"
                        />
                        <div className="mt-3">
                          <h2 className="text-uppercase semi-bold">
                            {props?.authTitle}
                          </h2>
                          {props?.authPara && (
                            <p className="authPara text-capitalize grayColor">
                              {props?.authPara}
                            </p>
                          )}
                        </div>
                      </div>
                      {props?.children}
                      {props?.backOption && (
                        <div className="text-center mt-4">
                          <Link
                            to={loginPath}
                            className="fw-normal text-decoration-underline primaryColor"
                          >
                            Back to Login
                          </Link>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
