import { useState } from "react";
import {
  Container,
  Row,
  Col,
  Form,
  Button,
  Alert,
  Card,
} from "react-bootstrap";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import { useNavigate } from "react-router-dom";
import "./Signup.css";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  const isEmailValid = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);

  const canSubmit = () =>
    email.trim() &&
    password.trim() &&
    confirmPassword.trim() &&
    password === confirmPassword &&
    isEmailValid(email) &&
    password.length >= 6;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!isEmailValid(email)) return setError("Please enter a valid email.");
    if (password !== confirmPassword)
      return setError("Passwords do not match.");
    if (password.length < 6)
      return setError("Password should be at least 6 characters.");

    setLoading(true);
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      console.log("User has successfully signed up.");
      setSuccess("User successfully created! Redirecting...");
      setTimeout(() => navigate("/login"), 1500);
    } catch (err) {
      const code = err.code || "";
      let msg = "Something went wrong. Please try again.";
      if (code === "auth/email-already-in-use") msg = "Email already in use.";
      else if (code === "auth/invalid-email") msg = "Invalid email.";
      else if (code === "auth/weak-password") msg = "Weak password.";
      else if (code === "auth/network-request-failed") msg = "Network error.";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container className="signup-container">
      <Row className="w-100">
        <Col xs={12} md={6} className="mx-auto">
          <Card className="signup-card">
            <h3 className="signup-title">Sign up</h3>

            {error && <Alert variant="danger">{error}</Alert>}
            {success && <Alert variant="success">{success}</Alert>}

            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-3" controlId="formEmail">
                <Form.Label>Email</Form.Label>
                <Form.Control
                  type="email"
                  placeholder="Enter email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </Form.Group>

              <Form.Group className="mb-3" controlId="formPassword">
                <Form.Label>Password</Form.Label>
                <Form.Control
                  type="password"
                  placeholder="Enter password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </Form.Group>

              <Form.Group className="mb-3" controlId="formConfirmPassword">
                <Form.Label>Confirm Password</Form.Label>
                <Form.Control
                  type="password"
                  placeholder="Confirm password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />
              </Form.Group>

              <Button
                className="signup-btn"
                type="submit"
                disabled={!canSubmit() || loading}
              >
                {loading ? "Creating..." : "Create Account"}
              </Button>

              <div className="form-text">
                Already have an account? <a href="/login">Login</a>
              </div>
            </Form>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}
