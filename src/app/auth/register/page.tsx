"use client";
import React from "react";

export default function RegisterPage() {
  return (
    <div
      style={{
        maxWidth: 400,
        margin: "40px auto",
        padding: 24,
        border: "1px solid #eee",
        borderRadius: 8,
        background: "#fff",
      }}
    >
      <h2 style={{ textAlign: "center", marginBottom: 24 }}>Register</h2>
      <form
        method="POST"
        action="/auth/register"
        style={{ display: "flex", flexDirection: "column", gap: 16 }}
      >
        <label>
          Username
          <input
            type="text"
            name="username"
            required
            style={{
              width: "100%",
              padding: 8,
              marginTop: 4,
              borderRadius: 4,
              border: "1px solid #ccc",
            }}
          />
        </label>
        <label>
          Email
          <input
            type="email"
            name="email"
            required
            style={{
              width: "100%",
              padding: 8,
              marginTop: 4,
              borderRadius: 4,
              border: "1px solid #ccc",
            }}
          />
        </label>
        <label>
          Password
          <input
            type="password"
            name="password"
            required
            style={{
              width: "100%",
              padding: 8,
              marginTop: 4,
              borderRadius: 4,
              border: "1px solid #ccc",
            }}
          />
        </label>
        <button
          type="submit"
          style={{
            padding: 10,
            borderRadius: 4,
            background: "#0070f3",
            color: "#fff",
            border: "none",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          Register
        </button>
      </form>
    </div>
  );
}
