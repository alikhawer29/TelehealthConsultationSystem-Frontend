import React, { useRef, useState, useEffect } from "react";
import "./index.css";

const ImageUpload = ({
  setFieldValue,
  error,
  initialImage,
  customLabel,
  name = "image",
  accept = "image/*",
  existingFile = null,
}) => {
  const [previewImage, setPreviewImage] = useState(initialImage);
  const [uploadedFile, setUploadedFile] = useState(null);
  const fileInputRef = useRef(null);

  // Check if existing file is PDF
  const isExistingPDF =
    existingFile?.name?.endsWith(".pdf") ||
    existingFile?.path?.endsWith(".pdf") ||
    existingFile?.file_url?.endsWith(".pdf");
  const isPDFFile = uploadedFile?.type === "application/pdf" || isExistingPDF;
  const inputId = `image-upload-${name}`;

  useEffect(() => {
    // Set preview for existing image files
    if (existingFile?.file_url && !isExistingPDF) {
      setPreviewImage(existingFile.file_url);
    }
  }, [existingFile, isExistingPDF]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setUploadedFile(file);

      // Only create preview for image files
      if (file.type.startsWith("image/")) {
        setPreviewImage(URL.createObjectURL(file));
      } else {
        setPreviewImage(null);
      }
      setFieldValue(name, file);
    }
  };

  const handleFileSelect = () => {
    fileInputRef.current.click();
  };

  const handleViewPdfClick = (e) => {
    e.stopPropagation(); // Prevent triggering file input when clicking "View PDF"
  };

  return (
    <div className="BannerBoxMain">
      <label className="mainLabel mb-3">
        {customLabel || "Upload Image"}
        <span className="red-text">*</span>
      </label>

      {/* Main container - only for styling, no click handler */}
      <div
        className={`BannerBoxMainImg ${
          !previewImage && !isPDFFile ? "uploadIcon" : ""
        } mb-2`}
      >
        {/* Show image preview */}
        {previewImage && (
          <div
            style={{
              width: "100%",
              height: "100%",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
            }}
            onClick={handleFileSelect}
          >
            <img
              src={previewImage}
              alt="preview"
              className="preview-img uploaded"
              style={{ cursor: "pointer" }}
            />
            <div className="mb-0 text-center w-100 mt-2">
              Click anywhere to replace or update
            </div>
          </div>
        )}

        {/* Show PDF icon for PDF files */}
        {isPDFFile && !previewImage && (
          <div
            className="pdf-preview"
            onClick={handleFileSelect}
            style={{
              cursor: "pointer",
              width: "100%",
              height: "100%",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg
              width="64"
              height="64"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M14 2H6C5.46957 2 4.96086 2.21071 4.58579 2.58579C4.21071 2.96086 4 3.46957 4 4V20C4 20.5304 4.21071 21.0391 4.58579 21.4142C4.96086 21.7893 5.46957 22 6 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V8L14 2Z"
                stroke="#dc3545"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M14 2V8H20"
                stroke="#dc3545"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M16 13H8"
                stroke="#dc3545"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M16 17H8"
                stroke="#dc3545"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M10 9H9H8"
                stroke="#dc3545"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <p className="mb-0 mt-2">
              {uploadedFile?.name || existingFile?.name || "Uploaded PDF"}
            </p>
            {existingFile?.file_url && (
              <a
                href={existingFile.file_url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-sm btn-outline-primary mt-2"
                onClick={handleViewPdfClick}
              >
                View PDF
              </a>
            )}
            <div className="mb-0 text-center w-100 mt-2">
              Click anywhere to replace or update
            </div>
          </div>
        )}

        {/* Show upload area when no file is selected */}
        {!previewImage && !isPDFFile && (
          <label
            htmlFor={inputId}
            style={{
              cursor: "pointer",
              width: "100%",
              height: "100%",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg
              width="64"
              height="64"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M21 15V19C21 19.5304 20.7893 20.0391 20.4142 20.4142C20.0391 20.7893 19.5304 21 19 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V15"
                stroke="#666"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M17 8L12 3L7 8"
                stroke="#666"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M12 3V15"
                stroke="#666"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <p className="mb-0 mt-2">Drag & Drop File</p>
          </label>
        )}

        {/* FILE INPUT - ALWAYS RENDERED BUT HIDDEN */}
        <input
          id={inputId}
          type="file"
          accept={accept}
          onChange={handleImageChange}
          ref={fileInputRef}
          style={{ display: "none" }}
        />
      </div>
      {error && <div className="errorText red-text">{error}</div>}
    </div>
  );
};

export default ImageUpload;
