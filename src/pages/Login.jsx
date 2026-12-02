import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";

import { useAuth } from "../context/AuthContext";
import useDocumentTitle from "../hooks/useDocumentTitle";

import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import ErrorMessage from "../components/ui/ErrorMessage";

export default function Login() {
  const [form, setForm] = useState({
    username: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const { login } = useAuth();

  const navigate = useNavigate();
  const location = useLocation();

  useDocumentTitle("Log in");

  // Where to go after login:
  // The page the guard remembered, or the account page
  const fromLocation = location.state?.from;

  const from = fromLocation
    ? fromLocation.pathname + (fromLocation.search || "")
    : "/account";

  // Handle input changes
  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  // Handle form submission
  async function handleSubmit(e) {
    e.preventDefault();

    const found = {};

    if (!form.username.trim()) {
      found.username = "Enter your username.";
    }

    if (!form.password) {
      found.password = "Enter your password.";
    }

    setErrors(found);

    if (Object.keys(found).length > 0) return;

    setSubmitting(true);
    setServerError("");

    try {
      await login(form.username.trim(), form.password);

      navigate(from, { replace: true });
    } catch (err) {
      setServerError(err.message);
      setSubmitting(false);
    }
  }

  return (
    <form
      className="auth-form"
      onSubmit={handleSubmit}
      noValidate
    >
      <h1>Log in</h1>

      <p className="muted">
        Test account: username <strong>emilys</strong>,
        password <strong>emilyspass</strong>
      </p>

      {serverError && (
        <ErrorMessage message={serverError} />
      )}

      <Input
        label="Username"
        name="username"
        value={form.username}
        onChange={handleChange}
        error={errors.username}
        autoComplete="username"
      />

      <Input
        label="Password"
        name="password"
        type="password"
        value={form.password}
        onChange={handleChange}
        error={errors.password}
        autoComplete="current-password"
      />

      <Button type="submit" disabled={submitting}>
        {submitting ? "Logging in..." : "Log in"}
      </Button>

      <p>
        New here? <Link to="/register">Create an account</Link>
      </p>
    </form>
  );
}