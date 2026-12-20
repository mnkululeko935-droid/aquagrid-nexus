"use client";

import { useState } from "react";

export default function ReportPage() {
  const [form, setForm] = useState({
    category: "Electricity",
    location: "",
    priority: "Medium",
    description: ""
  });

  const [reference, setReference] = useState("");

  function updateField(event) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    const referenceNumber =
      "AGN-DEMO-" + Date.now().toString().slice(-7);

    setReference(referenceNumber);
  }

  return (
    <main className="section">
      <div className="container">
        <div className="section-heading">
          <span className="eyebrow">COMMUNITY PARTICIPATION</span>

          <h1>Report an infrastructure issue</h1>

          <p>
            Use this demonstration form to see how residents
            could report water and electricity infrastructure
            problems through AquaGrid Nexus.
          </p>
        </div>

        <div className="card" style={{ marginBottom: 25 }}>
          <span className="badge">PROTOTYPE NOTICE</span>
          <p style={{ marginTop: 12 }}>
            This is a demonstration only. Reports are not
            transmitted to municipal departments and are
            not permanently stored.
          </p>
        </div>

        {reference ? (
          <div className="card">
            <span className="badge">DEMO REFERENCE GENERATED</span>

            <h2 style={{ marginTop: 15 }}>
              Demonstration report created
            </h2>

            <p style={{ marginTop: 12 }}>
              Your example reference number is:
            </p>

            <h2 style={{ marginTop: 12 }}>
              {reference}
            </h2>

            <p style={{ marginTop: 15 }}>
              This number is generated in your browser.
              It does not confirm that a municipality
              received or processed a report.
            </p>

            <button
              className="button button-primary"
              style={{ marginTop: 20 }}
              onClick={() => setReference("")}
            >
              Create another demonstration report
            </button>
          </div>
        ) : (
          <form className="card" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="category">
                Infrastructure category
              </label>

              <select
                id="category"
                name="category"
                value={form.category}
                onChange={updateField}
                required
              >
                <option value="Electricity">Electricity</option>
                <option value="Water">Water</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="location">
                Incident location
              </label>

              <input
                id="location"
                name="location"
                type="text"
                placeholder="Enter suburb, street or area"
                value={form.location}
                onChange={updateField}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="priority">
                Incident priority
              </label>

              <select
                id="priority"
                name="priority"
                value={form.priority}
                onChange={updateField}
                required
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
                <option value="Critical">Critical</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="description">
                Incident description
              </label>

              <textarea
                id="description"
                name="description"
                rows="5"
                placeholder="Describe the infrastructure issue..."
                value={form.description}
                onChange={updateField}
                required
              />
            </div>

            <button
              className="button button-primary"
              type="submit"
            >
              Generate demonstration reference
            </button>
          </form>
        )}
      </div>
    </main>
  );
}
