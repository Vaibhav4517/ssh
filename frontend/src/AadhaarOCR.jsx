import React, { useState } from "react";
import axios from "axios";

const AadhaarOCR = () => {
  const [image, setImage] = useState(null);
  const [extractedData, setExtractedData] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleImageChange = (e) => {
    setImage(e.target.files[0]);
  };

  const handleUpload = async () => {
    if (!image) return;
    setLoading(true);
    const formData = new FormData();
    formData.append("file", image);

    try {
      const response = await axios.post("http://127.0.0.1:8000/upload/", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setExtractedData(response.data);
    } catch (error) {
      console.error("Error extracting data:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-100 p-6">
      <h1 className="text-2xl font-bold mb-4">Aadhaar OCR Extractor</h1>
      <input type="file" accept="image/*" onChange={handleImageChange} className="mb-4" />
      <button
        onClick={handleUpload}
        className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        disabled={loading}
      >
        {loading ? "Extracting..." : "Upload & Extract"}
      </button>
      {extractedData && (
        <div className="mt-6 p-4 bg-white rounded-lg shadow-md w-1/2">
          <h2 className="text-xl font-semibold mb-2">Extracted Details</h2>
          <p><strong>Name:</strong> {extractedData.name}</p>
          <p><strong>Date of Birth:</strong> {extractedData.dob}</p>
          <p><strong>Aadhaar Number:</strong> {extractedData.aadhar_number}</p>
          <p><strong>Father's Name:</strong> {extractedData.father_name}</p>
          <p><strong>Phone Number:</strong> {extractedData.phone}</p>
        </div>
      )}
    </div>
  );
};

export default AadhaarOCR;
