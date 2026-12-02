import { useState } from "react";

import Input from "../ui/Input";
import Button from "../ui/Button";

// Validate email address
function validate(email) {
  const errors = {};

  if (!email.trim()) {
    errors.email = "Please enter your email.";
  } else if (!/^\S+@\S+\.\S+$/.test(email)) {
    errors.email = "That doesn't look like an email address.";
  }

  return errors;
}

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(false);

  // Handle form submission
  function handleSubmit(e) {
    e.preventDefault();

    const found = validate(email);
    setErrors(found);

    // Stop if there are errors
    if (Object.keys(found).length > 0) return;

    setDone(true);
  }

  // Show success message after subscribing
  if (done) {
    return (
      <p role="status">
        Thanks! You're subscribed.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <Input
        label="Get deals by email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        error={errors.email}
      />

      <Button type="submit">
        Subscribe
      </Button>
    </form>
  );
}