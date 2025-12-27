import { useState } from "react";

export default function SignUpForm() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [message, setMessage] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      setMessage(data.message);
    } catch (err) {
      setMessage("Error submitting form");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-800 relative overflow-hidden">
      {/* animated circles */}
      <div className="absolute w-72 h-72 bg-indigo-500/30 blur-3xl rounded-full -top-10 -left-10 animate-pulse"></div>
      <div className="absolute w-72 h-72 bg-pink-500/30 blur-3xl rounded-full bottom-0 right-0 animate-pulse"></div>

      {/* card */}
      <div className="relative group p-[2px] rounded-3xl bg-gradient-to-tr from-indigo-500 to-pink-500 shadow-2xl">
        <div className="bg-slate-900/90 backdrop-blur-xl p-8 rounded-3xl w-[420px] transition-transform duration-300 group-hover:-translate-y-1 group-hover:rotate-[0.8deg]">
          <h1 className="text-3xl font-bold text-white mb-2 text-center">
            Create Account
          </h1>
          <p className="text-slate-300 text-sm mb-6 text-center">
            Join us — it takes less than a minute
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-slate-300 text-sm">Name</label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                className="mt-1 w-full px-4 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white outline-none focus:border-indigo-500 focus:shadow-[0_0_12px_#6366f1]"
              />
            </div>

            <div>
              <label className="text-slate-300 text-sm">Email</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                className="mt-1 w-full px-4 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white outline-none focus:border-indigo-500 focus:shadow-[0_0_12px_#6366f1]"
              />
            </div>

            <div>
              <label className="text-slate-300 text-sm">Password</label>
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                className="mt-1 w-full px-4 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white outline-none focus:border-pink-500 focus:shadow-[0_0_12px_#ec4899]"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2 mt-2 rounded-xl bg-gradient-to-tr from-indigo-500 to-pink-500 text-white font-semibold shadow-lg hover:shadow-pink-500/40 hover:-translate-y-0.5 transition-all"
            >
              Sign Up
            </button>
          </form>

          {message && (
            <p className="text-center text-sm text-emerald-400 mt-4">
              {message}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}







