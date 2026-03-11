"use client";

import { useState } from "react";

function CreateGroupForm() {
  const [formData, setFormData] = useState({
    groupName: "",
    groupDescription: "",
    groupType: "",
    currency: "",
  });

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => {
      return { ...prev, [name]: value };
    });
  };

  const handleGroupCreate = (e) => {
    e.preventDefault();
    console.log(formData);
  };

  return (
    <form onSubmit={handleGroupCreate}>
      <input
        type="text"
        placeholder="Enter your group name"
        name="groupName"
        value={formData.groupName}
        onChange={handleFormChange}
      ></input>
      <input
        type="text"
        placeholder="Description"
        name="groupDescription"
        value={formData.groupDescription}
        onChange={handleFormChange}
      ></input>
      <div>
        <select
          name="groupType"
          value={formData.groupType}
          onChange={handleFormChange}
        >
          <option value="home">Home</option>
          <option value="office">Office</option>
          <option value="trip">Trip</option>
        </select>
      </div>
      <div>
        <select
          name="currency"
          value={formData.currency}
          onChange={handleFormChange}
        >
          <option value="ruppee">Ruppee</option>
          <option value="dollar">Dollar</option>
        </select>
      </div>
      <button
        type="submit"
        style={{
          padding: "10px 10px",
          backgroundColor: "green",
          textDecoration: "none",
        }}
      >
        Create
      </button>
    </form>
  );
}

export default CreateGroupForm;
