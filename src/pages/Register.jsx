import React, { useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const nav = useNavigate();

  async function submit(e) {
    e.preventDefault();
    try {
      await API.post("/auth/register", { email, password });
      alert("Registration successful! Please log in.");
      nav("/login"); // Redirect to login page
    } catch (err) {
      alert(err.response?.data?.message || "Register failed");
    }
  }

  return (
    <form onSubmit={submit}>
      <h2>Register</h2>
      <input
        value={email}
        onChange={e => setEmail(e.target.value)}
        placeholder="Email"
      />
      <input
        type="password"
        value={password}
        onChange={e => setPassword(e.target.value)}
        placeholder="Password"
      />
      <button>Register</button>
    </form>
  );
}