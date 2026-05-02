"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";

type ImageType = {
  file?: File;
  preview: string;
  existing?: boolean;
};

export default function ClinicInfo() {
  const [clinicName, setClinicName] = useState("");
  const [clinicAddress, setClinicAddress] = useState("");
  const [images, setImages] = useState<ImageType[]>([]);
  const fileRef = useRef<HTMLInputElement>(null);

  // ✅ Validation
  const validateFiles = (files: File[]) => {
    const valid: ImageType[] = [];

    files.forEach((file) => {
      if (!file.type.startsWith("image/")) {
        alert(`${file.name} is not an image`);
        return;
      }

      if (file.size > 2 * 1024 * 1024) {
        alert(`${file.name} exceeds 2MB`);
        return;
      }

      valid.push({
        file,
        preview: URL.createObjectURL(file),
      });
    });

    return valid;
  };

  // ✅ Handle Upload
  const handleFiles = (files: File[]) => {
    const validFiles = validateFiles(files);
    setImages((prev) => [...prev, ...validFiles]);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    handleFiles(files);
  };

  // ✅ Drag Drop
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const files = Array.from(e.dataTransfer.files);
    handleFiles(files);
  };

  // ✅ Remove Image
  const removeImage = (index: number) => {
    setImages(images.filter((_, i) => i !== index));
  };

  // ✅ Submit to Backend
  const handleSubmit = async () => {
    const formData = new FormData();

    formData.append("clinic_name", clinicName);
    formData.append("clinic_address", clinicAddress);

    images.forEach((img) => {
      if (img.file) {
        formData.append("images[]", img.file);
      }
    });

    try {
      const res = await fetch("/api/clinic", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      console.log("Uploaded:", data);
      alert("Saved successfully!");
    } catch (err) {
      console.error(err);
      alert("Upload failed");
    }
  };

  return (
    <div className="card">
      <div className="card-body">
        <h4 className="card-title">Clinic Info</h4>

        <div className="row form-row">
          {/* Clinic Name */}
          <div className="col-md-6">
            <div className="form-group">
              <label>Clinic Name</label>
              <input
                type="text"
                className="form-control"
                value={clinicName}
                onChange={(e) => setClinicName(e.target.value)}
              />
            </div>
          </div>

          {/* Clinic Address */}
          <div className="col-md-6">
            <div className="form-group">
              <label>Clinic Address</label>
              <input
                type="text"
                className="form-control"
                value={clinicAddress}
                onChange={(e) => setClinicAddress(e.target.value)}
              />
            </div>
          </div>

          {/* Upload */}
          <div className="col-md-12">
            <div className="form-group">
              <label>Clinic Images</label>

              <div
                className="dropzone text-center p-4"
                onClick={() => fileRef.current?.click()}
                onDragOver={(e) => e.preventDefault()}
                onDrop={handleDrop}
                style={{ cursor: "pointer" }}
              >
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  ref={fileRef}
                  onChange={handleInputChange}
                  hidden
                />
                <p className="mb-0">
                  Drag & Drop or Click to Upload Images (Max 2MB)
                </p>
              </div>
            </div>

            {/* Preview */}
            <div className="upload-wrap d-flex flex-wrap gap-2">
              {images.map((img, index) => (
                <div
                  className="upload-images position-relative"
                  key={index}
                >
                  <Image
                    src={img.preview}
                    width={80}
                    height={80}
                    alt="Upload"
                  />

                  <button
                    type="button"
                    className="btn btn-icon btn-danger btn-sm"
                    style={{
                      position: "absolute",
                      top: 0,
                      right: 0,
                    }}
                    onClick={() => removeImage(index)}
                  >
                    <i className="far fa-trash-alt"></i>
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Submit */}
          {/* <div className="col-md-12 mt-3">
            <button
              type="button"
              className="btn btn-primary"
              onClick={handleSubmit}
            >
              Save Clinic Info
            </button>
          </div> */}
        </div>
      </div>
    </div>
  );
}