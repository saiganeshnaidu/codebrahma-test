import React, { useState, useEffect } from "react";

export default function UserForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [companyId, setCompanyId] = useState("");
  const [companies, setCompanies] = useState([]);
  const [message, setMessage] = useState("");

  // Fetch companies on mount
  useEffect(() => {
    fetch("/companies")
      .then((res) => res.json())
      .then((data) => setCompanies(data))
      .catch(() => setCompanies([]));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, company_id: companyId }),
      });

      const data = await res.json();

      if (res.ok) {
        window.location.href = `/dashboard?company_id=${data.company_id}&user_id=${data.user.id}`;
      } else {
        setMessage(data.errors.join(", "));
      }
    } catch (err) {
      setMessage("Something went wrong.");
    }
  };

  return (
<div
  style={{
    maxWidth: "400px",
    margin: "5rem auto",
    padding: "1.5rem",
    border: "1px solid #ddd",
    borderRadius: "0.5rem",
    backgroundColor: "#fff",
    boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
  }}
>
  <h2
    style={{
      fontSize: "1.5rem",
      fontWeight: "bold",
      marginBottom: "1.5rem",
      textAlign: "center",
    }}
  >
    Create User
  </h2>

  <form onSubmit={handleSubmit}>
    {/* Name */}
    <div style={{ marginBottom: "1rem" }}>
      <label style={{ display: "block", fontWeight: 500, marginBottom: "0.25rem" }}>
        Name:
      </label>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
        style={{
          width: "100%",
          padding: "0.5rem 0.75rem",
          border: "1px solid #ccc",
          borderRadius: "0.25rem",
          fontSize: "0.875rem",
        }}
      />
    </div>

    {/* Email */}
    <div style={{ marginBottom: "1rem" }}>
      <label style={{ display: "block", fontWeight: 500, marginBottom: "0.25rem" }}>
        Email:
      </label>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
        style={{
          width: "100%",
          padding: "0.5rem 0.75rem",
          border: "1px solid #ccc",
          borderRadius: "0.25rem",
          fontSize: "0.875rem",
        }}
      />
    </div>

    {/* Company */}
    <div style={{ marginBottom: "1rem" }}>
      <label style={{ display: "block", fontWeight: 500, marginBottom: "0.25rem" }}>
        Company:
      </label>
      <select
        value={companyId}
        onChange={(e) => setCompanyId(e.target.value)}
        required
        style={{
          width: "100%",
          padding: "0.5rem 0.75rem",
          border: "1px solid #ccc",
          borderRadius: "0.25rem",
          fontSize: "0.875rem",
        }}
      >
        <option value="">Select Company</option>
        {companies.map((company) => (
          <option key={company.id} value={company.id}>
            {company.name}
          </option>
        ))}
      </select>
    </div>

    <button
      type="submit"
      style={{
        width: "100%",
        backgroundColor: "#3b82f6",
        color: "#fff",
        fontWeight: 500,
        padding: "0.5rem 0",
        borderRadius: "0.25rem",
        cursor: "pointer",
        transition: "background-color 0.2s",
      }}
      onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#2563eb")}
      onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "#3b82f6")}
    >
      Submit
    </button>
  </form>

  {message && (
    <p style={{ marginTop: "1rem", textAlign: "center", fontSize: "0.875rem", color: "#ef4444" }}>
      {message}
    </p>
  )}
</div>

  );
}
