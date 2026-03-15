import React from "react";
import CustomFilters from "../CustomFilters";
import CustomPagination from "../CustomPagination";
import "./style.css";
import { Table } from "react-bootstrap";
import { TableLoading } from "react-bootstrap-table-loading";

const CustomTable = (props) => {
  return (
    <>
      {props?.noFilters ? (
        ""
      ) : (
        <CustomFilters
          noSearch={props?.noSearch}
          filters={props?.filters}
          setFilters={props?.setFilters}
          selectOptions={props?.selectOptions}
          dateFilters={props?.dateFilters}
        />
      )}
      <div className="customTable mt-4 pb-4 table-responsive position-relative">
        <Table>
          <thead>
            <tr>
              {props?.headers.map((header) => (
                <th key={header?.key}>{header?.title}</th>
              ))}
            </tr>
          </thead>
          {props?.loading && (
            <TableLoading columns={props?.headers?.length} lines={4} />
          )}
          {!props?.loading && props?.children?.props?.children?.length === 0 ? (
            <tbody>
              <tr>
                <td
                  colSpan={props?.headers?.length}
                  style={{ textAlign: "center" }}
                >
                  No Records Found
                </td>
              </tr>
            </tbody>
          ) : (
            props?.children
          )}
        </Table>
      </div>
      {props?.pagination ? (
        <CustomPagination
          pagination={props?.pagination}
          setFilters={props?.setFilters}
        />
      ) : (
        ""
      )}
    </>
  );
};

export default CustomTable;
