import { useState, useEffect, useContext } from "react";
import userContext from "./context";
import "../index.css";

function PatientForm() {
  const { submit, setSubmit, editIndex, setEditIndex } = useContext(userContext);

  const [formData, setFormData] = useState({
    patientName: "",
    patientID: "",
    age: "",
    gender: "",
    contactNo: "",
    medicalHistory: "",
  });

  const [img, setImg] = useState(null);
  const [preview, setPreview] = useState(null);
  const [visibility, setVisibility] = useState(false);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    if (editIndex !== null) {
      const patientToEdit = submit[editIndex];
      setFormData({
        patientName: patientToEdit.patientName,
        patientID: patientToEdit.patientID,
        age: patientToEdit.age,
        gender: patientToEdit.gender,
        contactNo: patientToEdit.contactNo,
        medicalHistory: patientToEdit.medicalHistory,
      });
      setPreview(patientToEdit.image || null);
      setImg(patientToEdit.imageInfo || null);
      setShowForm(true);
    }
  }, [editIndex]);

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  function handleImg(event) {
    const file = event.target.files[0];
    if (file) {
      setImg(file);
      setPreview(URL.createObjectURL(file));
    }
  }

  function ImgForm() {
    setVisibility((prev) => !prev);
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (editIndex !== null) {
      const updated = [...submit];
      updated[editIndex] = { ...formData, image: preview, imageInfo: img };
      setSubmit(updated);
      setEditIndex(null);
    } else {
      setSubmit((prev) => [...prev, { ...formData, image: preview, imageInfo: img }]);
    }

    setFormData({
      patientName: "",
      patientID: "",
      age: "",
      gender: "",
      contactNo: "",
      medicalHistory: "",
    });
    setPreview(null);
    setImg(null);
    setShowForm(false);
  }

  return (
    <div className="forms-container" style={{ position: "relative", minHeight: "100vh", padding: "20px" }}>

      {/* 🔹 Floating Add Patient Button */}
      {!showForm && (
        <button
          className="floating-add-btn"
          onClick={() => setShowForm(true)}
        >
          + Add Patient
        </button>
      )}

      {/* 🔹 Patient Form */}
      {showForm && (
        <form className="user-info-form" onSubmit={handleSubmit}>
          <h3>{editIndex !== null ? "Edit Patient Info" : "Add Patient Info"}</h3>

          {visibility && <input type="file" onChange={handleImg} accept="image/*" />}
          <button type="button" onClick={ImgForm} className="custom-button">
            Upload Image
          </button>

          {preview && (
            <div style={{ marginTop: "10px" }}>
              <img
                src={preview}
                alt="Preview"
                style={{ width: "100px", height: "100px", borderRadius: "10px" }}
              />
            </div>
          )}

          <label>Patient Name</label>
          <input type="text" name="patientName" value={formData.patientName} onChange={handleChange} required />

          <label>Patient ID</label>
          <input type="text" name="patientID" value={formData.patientID} onChange={handleChange} required />

          <label>Age</label>
          <input type="number" name="age" value={formData.age} onChange={handleChange} required />

          <label>Gender</label>
          <input type="text" name="gender" value={formData.gender} onChange={handleChange} required />

          <label>Contact No</label>
          <input type="text" name="contactNo" value={formData.contactNo} onChange={handleChange} required />

          <label>Medical History</label>
          <textarea name="medicalHistory" value={formData.medicalHistory} onChange={handleChange} rows="3" />

          <div style={{ marginTop: "10px" }}>
            <button type="submit" className="custom-button">
              {editIndex !== null ? "Update" : "Add"}
            </button>

            <button
              type="button"
              className="custom-button cancel"
              style={{ marginLeft: "10px", background: "#f44336" }}
              onClick={() => setShowForm(false)}>
              Cancel
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

export default PatientForm;
