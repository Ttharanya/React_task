import { useState, useContext } from "react";
import PatientForm from "./forms";
import Modal from "react-modal";
import userContext from "./context";

Modal.setAppElement("#root");

function PatientTable() {
  const { submit, setSubmit, setEditIndex } = useContext(userContext);
  const [showModal, setShowModal] = useState(false);

  const handleEditClick = (index) => {
    setEditIndex(index);
    setShowModal(true);
  };

  const handleClose = () => {
    setShowModal(false);
    setEditIndex(null);
  };

  const handleDelete = (index) => {
    const updated = submit.filter((_, i) => i !== index);
    setSubmit(updated);
  };

  return (
    <>
      <div className="entered-info">
        <h2>Patient Information</h2>
        {submit.length > 0 ? (
          <table border="1" cellPadding="10" cellSpacing="2">
            <thead>
              <tr>
                <th>Image</th>
                <th>Patient Name</th>
                <th>Patient ID</th>
                <th>Age</th>
                <th>Gender</th>
                <th>Contact No</th>
                <th>Medical History</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {submit.map((data, index) => (
                <tr key={index}>
                  <td>
                    {data.image ? (
                      <img
                        src={data.image}
                        width="80"
                        height="80"
                        alt="Preview"
                      />
                    ) : (
                      "No Image"
                    )}
                  </td>
                  <td>{data.patientName}</td>
                  <td>{data.patientID}</td>
                  <td>{data.age}</td>
                  <td>{data.gender}</td>
                  <td>{data.contactNo}</td>
                  <td>{data.medicalHistory}</td>
                  <td className="action-btn">
                    <button onClick={() => handleEditClick(index)}>Edit</button>{" "}
                    <button
                      style={{ color: "red" }}
                      onClick={() => handleDelete(index)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p>No patient data yet. Please add info from the form.</p>
        )}
      </div>

      <Modal
        isOpen={showModal}
        onRequestClose={handleClose}
        style={{
          content: {
            top: "50%",
            left: "50%",
            right: "auto",
            height: "700px",
            transform: "translate(-50%, -50%)",
            padding: "10px",
          },
        }}
      >
        <div style={{ textAlign: "end", marginTop: "5px" }}>
          <button onClick={handleClose} className="close-btn">
            Close
          </button>
        </div>
        <div>
          <PatientForm />
        </div>
      </Modal>
    </>
  );
}

export default PatientTable;
