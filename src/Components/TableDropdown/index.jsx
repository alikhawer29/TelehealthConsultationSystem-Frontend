import React from "react";
import { Button, Dropdown } from "react-bootstrap";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEllipsisV, faEye } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";
import PropTypes from "prop-types";

const TableDropdown = ({
  itemId,
  linkPath,
  handleStatusChange,
  statusDetail,
  view,
  itemType,
  onlyEye,
  edit,
  state = null,
  refName = null,
  showEye = false,
}) => {
  const handleStatusClick = () => {
    handleStatusChange(itemId, statusDetail);
  };

  return (
    <>
      {onlyEye ? (
        <Link
          to={{
            pathname: `${linkPath}/${itemId}`,
            search: itemType ? `?type=${itemType}` : "",
          }}
          state={{
            fromTab:
              itemType === "home"
                ? "homecare"
                : itemType === "lab"
                ? "lab"
                : itemType === "nursing_care"
                ? "nursing_care"
                : itemType === "iv_drip"
                ? "iv_drip"
                : "",
            ...state,
            referenceName: refName,
          }}
          className="primary-color"
        >
          {/* View */}
          {/* 👁 Conditionally show eye icon */}
          {showEye ? <FontAwesomeIcon icon={faEye} /> : "View"}
        </Link>
      ) : (
        <Dropdown className="tableDropdown">
          <Dropdown.Toggle
            variant="transparent"
            className="notButton classicToggle"
          >
            <FontAwesomeIcon icon={faEllipsisV} />
          </Dropdown.Toggle>
          <Dropdown.Menu align="end" className="tableDropdownMenu">
            {view && (
              <Link
                to={{
                  pathname: `${linkPath}/${itemId}`,
                  search: itemType ? `?type=${itemType}` : "",
                }}
                state={{
                  fromTab:
                    itemType === "home"
                      ? "homecare"
                      : itemType === "lab"
                      ? "lab"
                      : itemType === "nursing_care"
                      ? "nursing_care"
                      : itemType === "iv_drip"
                      ? "iv_drip"
                      : "",
                  ...state,
                  referenceName: refName,
                }}
                className="tableAction"
              >
                {/* View */}
                {/* 👁 Conditionally show eye icon */}
                {showEye ? <FontAwesomeIcon icon={faEye} /> : "View"}
              </Link>
            )}
            {edit && (
              <Link
                // to={`${linkPath}/edit/${itemId}`}
                to={{
                  pathname: `${linkPath}/edit/${itemId}`,
                  search: itemType ? `?type=${itemType}` : "",
                }}
                className="tableAction"
              >
                Edit
              </Link>
            )}
            {handleStatusChange && (
              <Button onClick={handleStatusClick} className="tableAction">
                {statusDetail === "Inactive" ? "Activate" : "Inactivate"}
              </Button>
            )}
          </Dropdown.Menu>
        </Dropdown>
      )}
    </>
  );
};

TableDropdown.propTypes = {
  itemId: PropTypes.number.isRequired,
  linkPath: PropTypes.string.isRequired,
  handleStatusChange: PropTypes.func,
  statusDetail: PropTypes.string,
  view: PropTypes.bool,
  edit: PropTypes.bool,
  itemType: PropTypes.string,
};

export default React.memo(TableDropdown);
