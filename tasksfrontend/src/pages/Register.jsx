import { useState } from "react";
import { Link } from "react-router-dom";

function Register() {
  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:8081/api/users/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(user),
      });

      const message = await response.text();

      alert(message);

      setUser({ name: "", email: "", password: "" });
    } catch (error) {
      console.error(error);
      alert("Registration Failed");
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden"
      style={{ background: "linear-gradient(135deg, #0f0c29, #302b63, #24243e)" }}
    >
      {/* Background blobs */}
      <div
        className="fixed top-[-100px] right-[-80px] w-96 h-96 rounded-full opacity-20 blur-3xl pointer-events-none"
        style={{ background: "radial-gradient(circle, #7c3aed, transparent)" }}
      />
      <div
        className="fixed bottom-[-80px] left-[-80px] w-96 h-96 rounded-full opacity-15 blur-3xl pointer-events-none"
        style={{ background: "radial-gradient(circle, #2563eb, transparent)" }}
      />
      <div
        className="fixed top-1/3 left-1/2 w-64 h-64 rounded-full opacity-10 blur-2xl pointer-events-none"
        style={{ background: "radial-gradient(circle, #ec4899, transparent)" }}
      />

      <div
        className="w-full max-w-4xl flex rounded-3xl overflow-hidden shadow-2xl"
        style={{
          backdropFilter: "blur(24px)",
          background: "rgba(255,255,255,0.04)",
          border: "1px solid rgba(255,255,255,0.1)",
        }}
      >
        {/* Left panel */}
        <div
          className="hidden md:flex flex-col justify-between w-1/2 p-10"
          style={{
            background: "rgba(255,255,255,0.05)",
            borderRight: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          <div className="flex items-center gap-2.5">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center"
              style={{
                background: "rgba(255,255,255,0.15)",
                border: "1px solid rgba(255,255,255,0.2)",
              }}
            >
              <svg
                className="w-5 h-5 text-white"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
                />
              </svg>
            </div>
            <span className="text-white font-semibold text-base tracking-tight">
              Task Manager
            </span>
          </div>

          <div>
            <h2 className="text-3xl font-bold text-white leading-snug mb-4">
              Start your journey.<br />
              <span style={{ color: "#a78bfa" }}>Get things done.</span>
            </h2>
            <p
              className="text-sm leading-relaxed"
              style={{ color: "rgba(255,255,255,0.5)" }}
            >
              Join thousands of people who use Task Manager to stay on top of
              their work, hit deadlines, and build better habits every day.
            </p>

            <div className="mt-8 space-y-3">
              {[
                {
                  icon: "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z",
                  label: "Personal workspace, just for you",
                },
                {
                  icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4",
                  label: "Create, update & delete tasks easily",
                },
                {
                  icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z",
                  label: "Track status in real-time",
                },
                {
                  icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
                  label: "Secure & private by default",
                },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div
                    className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{
                      background: "rgba(167,139,250,0.15)",
                      border: "1px solid rgba(167,139,250,0.25)",
                    }}
                  >
                    <svg
                      className="w-3.5 h-3.5"
                      style={{ color: "#a78bfa" }}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2.5}
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d={item.icon} />
                    </svg>
                  </div>
                  <span
                    className="text-sm"
                    style={{ color: "rgba(255,255,255,0.65)" }}
                  >
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <p className="text-xs" style={{ color: "rgba(255,255,255,0.25)" }}>
            © 2025 Task Manager. All rights reserved.
          </p>
        </div>

        {/* Right panel — form */}
        <div className="w-full md:w-1/2 p-8 md:p-10 flex flex-col justify-center">
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-white mb-1">Create account</h1>
            <p className="text-sm" style={{ color: "rgba(255,255,255,0.45)" }}>
              Register to start managing your tasks
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                className="block text-xs font-medium mb-1.5"
                style={{ color: "rgba(255,255,255,0.6)" }}
              >
                Full name
              </label>
              <input
                type="text"
                name="name"
                placeholder="John Doe"
                value={user.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-xl text-sm text-white placeholder-white/30 outline-none transition-all"
                style={{
                  background: "rgba(255,255,255,0.07)",
                  border: "1px solid rgba(255,255,255,0.12)",
                }}
                onFocus={e => {
                  e.target.style.border = "1px solid rgba(167,139,250,0.6)";
                  e.target.style.background = "rgba(255,255,255,0.1)";
                }}
                onBlur={e => {
                  e.target.style.border = "1px solid rgba(255,255,255,0.12)";
                  e.target.style.background = "rgba(255,255,255,0.07)";
                }}
              />
            </div>

            <div>
              <label
                className="block text-xs font-medium mb-1.5"
                style={{ color: "rgba(255,255,255,0.6)" }}
              >
                Email address
              </label>
              <input
                type="email"
                name="email"
                placeholder="you@example.com"
                value={user.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-xl text-sm text-white placeholder-white/30 outline-none transition-all"
                style={{
                  background: "rgba(255,255,255,0.07)",
                  border: "1px solid rgba(255,255,255,0.12)",
                }}
                onFocus={e => {
                  e.target.style.border = "1px solid rgba(167,139,250,0.6)";
                  e.target.style.background = "rgba(255,255,255,0.1)";
                }}
                onBlur={e => {
                  e.target.style.border = "1px solid rgba(255,255,255,0.12)";
                  e.target.style.background = "rgba(255,255,255,0.07)";
                }}
              />
            </div>

            <div>
              <label
                className="block text-xs font-medium mb-1.5"
                style={{ color: "rgba(255,255,255,0.6)" }}
              >
                Password
              </label>
              <input
                type="password"
                name="password"
                placeholder="••••••••"
                value={user.password}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-xl text-sm text-white placeholder-white/30 outline-none transition-all"
                style={{
                  background: "rgba(255,255,255,0.07)",
                  border: "1px solid rgba(255,255,255,0.12)",
                }}
                onFocus={e => {
                  e.target.style.border = "1px solid rgba(167,139,250,0.6)";
                  e.target.style.background = "rgba(255,255,255,0.1)";
                }}
                onBlur={e => {
                  e.target.style.border = "1px solid rgba(255,255,255,0.12)";
                  e.target.style.background = "rgba(255,255,255,0.07)";
                }}
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl text-sm font-semibold text-white transition-all mt-1"
              style={{ background: "linear-gradient(135deg, #7c3aed, #4f46e5)" }}
              onMouseEnter={e => (e.currentTarget.style.opacity = "0.9")}
              onMouseLeave={e => (e.currentTarget.style.opacity = "1")}
            >
              Create account
            </button>
          </form>

          <div
            className="mt-6 pt-6"
            style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}
          >
            <p
              className="text-center text-sm"
              style={{ color: "rgba(255,255,255,0.4)" }}
            >
              Already have an account?{" "}
              <Link
                to="/"
                className="font-semibold transition-colors"
                style={{ color: "#a78bfa" }}
              >
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Register;