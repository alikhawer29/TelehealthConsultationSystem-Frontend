import React from "react";
import { Modal } from "react-bootstrap";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTimes } from "@fortawesome/free-solid-svg-icons";
import CustomButton from "../CustomButton";
import { images } from "../../Assets";
import "./style.css";

const CustomModal = (props) => {
  return (
    <Modal show={props?.show} size={props?.size} centered onHide={props?.close}>
      <button className="closeButton" onClick={props?.close}>
        <FontAwesomeIcon icon={faTimes} />
      </button>
      <Modal.Body className="text-center">
        {props?.success ? (
          <img src={images.Check} alt="check" className="modalImage mb-0" />
        ) : props?.showReason || props?.noButton ? (
          ""
        ) : props.alert ? (
          <img src={images.alert} alt="alert" className="modalImage mb-0" />
        ) : (
          <img
            src={images.Question}
            alt="question"
            className="modalImage mb-0"
          />
        )}
        <div className="modalContent">
          {props?.heading && (
            <h2 className="modalHeading">
              {props?.showReason ? "" : props?.heading}
            </h2>
          )}
          {props?.para && <p className="modalpara">{props?.para}</p>}
          {props?.showReason && (
            <div className="modalReason my-3 text-start">
              <label className="mainLabel">{props?.reasonLabel}</label>
              <textarea
                className="mainInput"
                placeholder={props?.reasonPlaceholder}
                rows="4"
                onChange={props?.onChange}
                value={props?.value}
              ></textarea>
              {props?.errorMessage && (
                <p className="text-danger">{props?.errorMessage}</p> // Display error message
              )}
            </div>
          )}
          {props?.children}
          {props?.success ? (
            <CustomButton
              onClick={props?.close}
              className="btnBlueBG px-5"
              text="Ok"
            />
          ) : props?.showReason ? (
            <>
              <CustomButton
                onClick={props?.action} // Ensure this is a function
                variant="btnBlueBG"
                text={props?.btnText}
              />
              <CustomButton
                onClick={props?.close}
                variant="btngrayBG ms-2 px-5"
                text="Cancel"
              />
            </>
          ) : props?.alert ? (
            <>
              <CustomButton
                onClick={props?.close}
                className="btnBlueBG px-5"
                text="Ok"
              />
            </>
          ) : props?.noButton ? (
            ""
          ) : (
            <>
              <CustomButton
                onClick={props?.action} // Ensure this is a function
                variant="btnBlueBG px-5"
                disabled={props?.loading}
                text={props?.loading ? "Loading..." : "Yes"} // ✅ Toggle based on loading
                className="me-2"
              />
              <CustomButton
                onClick={props?.close}
                variant="btngrayBG px-5"
                text="No"
              />
            </>
          )}
        </div>
      </Modal.Body>
    </Modal>
  );
};

export default CustomModal;
