import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { isValidEmail, minLength } from "../../utils/validators";

export default function Login() {
  const [email, setEmail] = useState("test@example.com");
  const [password, setPassword] = useState("123456");
  const [touched, setTouched] = useState({ email: false, password: false });
  const [error, setError] = useState<string | null>(null);
  const { login, loading } = useAuth();
  const nav = useNavigate();

  const emailErr = !isValidEmail(email) && touched.email ? "Email không hợp lệ" : "";
  const pwdErr = !minLength(password, 6) && touched.password ? "Mật khẩu phải >= 6 ký tự" : "";

  const formValid = isValidEmail(email) && minLength(password, 6);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      await login(email, password);
      nav("/courses");
    } catch (err: any) {
      setError(err.message || "Đăng nhập lỗi");
    }
  };

  return (
    <div className="card min-h-[80vh] flex items-center justify-center p-4">
      <form onSubmit={onSubmit} className="card w-full max-w-md bg-surface dark:bg-gray-800 p-6 rounded shadow">
        <h2 className="text-2xl font-semibold mb-4">Đăng nhập</h2>
        {error && <div className="text-sm text-red-600 mb-2">{error}</div>}
        <label className="block mb-3">
          <div className="text-sm mb-1">Email</div>
          <input
            value={email}
            onChange={e => setEmail(e.target.value)}
            onBlur={() => setTouched(s => ({ ...s, email: true }))}
            className="w-full p-2 border rounded bg-white dark:bg-gray-700"
            placeholder="you@example.com"
          />
          <div className="text-xs text-red-500 mt-1">{emailErr}</div>
        </label>
        <label className="block mb-4">
          <div className="text-sm mb-1">Password</div>
          <input
            value={password}
            onChange={e => setPassword(e.target.value)}
            onBlur={() => setTouched(s => ({ ...s, password: true }))}
            type="password"
            className="w-full p-2 border rounded bg-white dark:bg-gray-700"
            placeholder="••••••"
          />
          <div className="text-xs text-red-500 mt-1">{pwdErr}</div>
        </label>
        <button disabled={!formValid || loading} className={`w-full py-3 rounded text-white ${formValid ? "bg-primary" : "bg-gray-300 cursor-not-allowed"}`}>
          {loading ? "Đang..." : "Login"}
        </button>
        <p className="text-xs mt-3 text-gray-500">Hoặc dùng DummyJSON login (username = email prefix)</p>
      </form>
    </div>
  );
}
