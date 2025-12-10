// UserInputForm.jsx
import React, { useEffect, useState } from "react";
import "./userInputForm.css"; // adjust path to your form CSS if needed

const EMPTY_ADDR = {
  fullName: "",
  email: "",
  mobileNumber: "",
  pincode: "",
  locality: "",
  fullAddress: "",
  city: "",
  state: "",
};

/**
 * Props:
 * - initial: null or address object to prefill (for edit)
 * - onSaved: function(address) => parent will persist the array
 * - onCancel: function() when user cancels editing/adding
 */
export default function UserInputForm({ initial = null, onSaved, onCancel }) {
  const [data, setData] = useState(initial || { ...EMPTY_ADDR });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setData(initial || { ...EMPTY_ADDR });
  }, [initial]);

  const setField = (k, v) => {
    setData((d) => ({ ...d, [k]: v }));
    setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const validate = () => {
    const e = {};
    if (!data.fullName.trim()) e.fullName = "Full name is required.";
    if (!/^\d{10}$/.test((data.mobileNumber || "").trim()))
      e.mobileNumber = "Enter a valid 10-digit mobile number.";
    if (!/^\d{6}$/.test((data.pincode || "").trim()))
      e.pincode = "Enter a valid 6-digit pincode.";
    if (!data.locality.trim()) e.locality = "Locality is required.";
    if (!data.fullAddress.trim()) e.fullAddress = "Address is required.";
    if (!data.city.trim()) e.city = "City is required.";
    if (!data.state.trim()) e.state = "State is required.";
    if (!data.email || !data.email.includes("@"))
      e.email = "Valid email is required.";
    return e;
  };

  const submit = (ev) => {
    ev?.preventDefault();
    const e = validate();
    if (Object.keys(e).length) {
      setErrors(e);
      document
        .querySelector(".is-invalid")
        ?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    const toSave = { ...data, id: data.id ?? Date.now() }; // ensure id for new address
    onSaved && onSaved(toSave);
    // Note: parent will persist to localStorage and close the form
  };

  return (
    <form
      onSubmit={submit}
      className="card shadow-sm border-0 rounded-3 p-4 card-step"
    >
      <h3 className="fs-4 fw-semibold text-dark mb-2">
        {data.id ? "Edit Address" : "Add Address"}
      </h3>
      <p className="text-secondary mb-3">Fill delivery details below.</p>

      <div className="row g-3">
        <div className="col-md-6">
          <div className="form-floating mb-3">
            <input
              id="fullName"
              className={`form-control ${errors.fullName ? "is-invalid" : ""}`}
              placeholder="Full name"
              value={data.fullName}
              onChange={(e) => setField("fullName", e.target.value)}
            />
            <label htmlFor="fullName">Full name</label>
            {errors.fullName && (
              <div className="invalid-feedback">{errors.fullName}</div>
            )}
          </div>
        </div>

        <div className="col-md-6">
          <div className="form-floating mb-3">
            <input
              id="mobileNumber"
              className={`form-control ${
                errors.mobileNumber ? "is-invalid" : ""
              }`}
              placeholder="Mobile"
              value={data.mobileNumber}
              onChange={(e) => setField("mobileNumber", e.target.value)}
            />
            <label htmlFor="mobileNumber">10-digit mobile number</label>
            {errors.mobileNumber && (
              <div className="invalid-feedback">{errors.mobileNumber}</div>
            )}
          </div>
        </div>

        <div className="col-md-6">
          <div className="form-floating mb-3">
            <input
              id="pincode"
              className={`form-control ${errors.pincode ? "is-invalid" : ""}`}
              placeholder="Pincode"
              value={data.pincode}
              onChange={(e) => setField("pincode", e.target.value)}
            />
            <label htmlFor="pincode">Pincode</label>
            {errors.pincode && (
              <div className="invalid-feedback">{errors.pincode}</div>
            )}
          </div>
        </div>

        <div className="col-md-6">
          <div className="form-floating mb-3">
            <input
              id="locality"
              className={`form-control ${errors.locality ? "is-invalid" : ""}`}
              placeholder="Locality"
              value={data.locality}
              onChange={(e) => setField("locality", e.target.value)}
            />
            <label htmlFor="locality">Locality</label>
            {errors.locality && (
              <div className="invalid-feedback">{errors.locality}</div>
            )}
          </div>
        </div>

        <div className="col-12">
          <div className="form-floating mb-3">
            <textarea
              id="fullAddress"
              className={`form-control ${
                errors.fullAddress ? "is-invalid" : ""
              }`}
              placeholder="Address"
              rows="2"
              value={data.fullAddress}
              onChange={(e) => setField("fullAddress", e.target.value)}
            />
            <label htmlFor="fullAddress">Address (Area and Street)</label>
            {errors.fullAddress && (
              <div className="invalid-feedback">{errors.fullAddress}</div>
            )}
          </div>
        </div>

        <div className="col-md-6">
          <div className="form-floating mb-3">
            <input
              id="city"
              className={`form-control ${errors.city ? "is-invalid" : ""}`}
              placeholder="City"
              value={data.city}
              onChange={(e) => setField("city", e.target.value)}
            />
            <label htmlFor="city">City / District</label>
            {errors.city && (
              <div className="invalid-feedback">{errors.city}</div>
            )}
          </div>
        </div>

        <div className="col-md-6">
          <div className="form-floating mb-3">
            <select
              id="state"
              className={`form-select ${errors.state ? "is-invalid" : ""}`}
              value={data.state}
              onChange={(e) => setField("state", e.target.value)}
            >
              <option value="">Select state</option>
              <option>Haryana</option>
              <option>Delhi</option>
              <option>Maharashtra</option>
              <option>Karnataka</option>
            </select>
            <label htmlFor="state">State</label>
            {errors.state && (
              <div className="invalid-feedback">{errors.state}</div>
            )}
          </div>
        </div>

        <div className="col-md-6">
          <div className="form-floating mb-3">
            <input
              id="email"
              type="email"
              className={`form-control ${errors.email ? "is-invalid" : ""}`}
              placeholder="Email"
              value={data.email}
              onChange={(e) => setField("email", e.target.value)}
            />
            <label htmlFor="email">Contact Email</label>
            {errors.email && (
              <div className="invalid-feedback">{errors.email}</div>
            )}
          </div>
        </div>
      </div>

      <div className="d-flex justify-content-end pt-3 border-top mt-2">
        <button
          type="button"
          className="btn btn-outline-secondary px-4 py-2 rounded-pill me-2"
          onClick={() => {
            setData({ ...EMPTY_ADDR });
            setErrors({});
            onCancel && onCancel();
          }}
        >
          Cancel
        </button>
        <button
          type="submit"
          className="btn btn-primary px-4 py-2 rounded-pill"
        >
          Save address
        </button>
      </div>
    </form>
  );
}
