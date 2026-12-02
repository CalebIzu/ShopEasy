import { useState } from "react";
import { Link, useNavigate } from "react-router";

import { useAuth } from "../context/AuthContext";
import useDocumentTitle from "../hooks/useDocumentTitle";

import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import ErrorMessage from "../components/ui/ErrorMessage";

// Validate registration form
function validate(form) {
  const errors = {};

  if (!form.firstName.trim()) {
    errors.firstName = "Enter your first name.";
  }

  if (!form.lastName.trim()) {
    errors.lastName = "Enter your last name.";
  }

  if (!/^\S+@\S+\.\S+$/.test(form.email)) {
    errors.email = "Enter a valid email address.";
  }

  if (form.username.trim().length < 3) {
    errors.username = "Username must be at least 3 characters.";
  }

  if (form.password.length < 8) {
    errors.password = "Password must be at least 8 characters.";
  }

  if (form.confirmPassword !== form.password) {
    errors.confirmPassword = "Passwords don't match.";
  }

  return errors;
}

export default function Register() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    username: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const { register } = useAuth();
  const navigate = useNavigate();

  useDocumentTitle("Create account");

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

    const found = validate(form);
    setErrors(found);

    if (Object.keys(found).length > 0) return;

    setSubmitting(true);

    try {
      // Don't send confirmPassword to the API
      const { confirmPassword, ...details } = form;

      await register(details);

      navigate("/account", { replace: true });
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
      <h1>Create an account</h1>

      {serverError && (
        <ErrorMessage message={serverError} />
      )}

      <Input
        label="First name"
        name="firstName"
        value={form.firstName}
        onChange={handleChange}
        error={errors.firstName}
        autoComplete="given-name"
      />

      <Input
        label="Last name"
        name="lastName"
        value={form.lastName}
        onChange={handleChange}
        error={errors.lastName}
        autoComplete="family-name"
      />

      <Input
        label="Email"
        name="email"
        type="email"
        value={form.email}
        onChange={handleChange}
        error={errors.email}
        autoComplete="email"
      />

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
        autoComplete="new-password"
      />

      <Input
        label="Confirm password"
        name="confirmPassword"
        type="password"
        value={form.confirmPassword}
        onChange={handleChange}
        error={errors.confirmPassword}
        autoComplete="new-password"
      />

      <Button type="submit" disabled={submitting}>
        {submitting ? "Creating account..." : "Create account"}
      </Button>

      <p>
        Already have an account? <Link to="/login">Log in</Link>
      </p>
    </form>
  );
}