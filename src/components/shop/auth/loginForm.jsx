"use client";
import { login } from '@/services/authService';
import { validateLogin, isEmpty } from '@/utils/validator';
import React, { useContext, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AuthContext } from '@/context/AuthProvider';

export const LoginForm = () => {
    const [username, setUsername] = useState("");
    const [pass, setPass] = useState("");
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState("");
    const router = useRouter();
    const { setUser } = useContext(AuthContext);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const validateErrors = validateLogin({ username, pass });
        setErrors(validateErrors);
        if (!isEmpty(validateErrors)) return;

        try {
            setLoading(true);
            let res = await login({ username, pass });

            setSuccess("Login successful");
            setUser(res.user);

            setTimeout(() => {
                if (res.user.user_type == "admin") router.push("/admin");
                else router.push("/");
            }, 1500);
        } catch (e) {
            setErrors({
                message:
                    e.message ||
                    e.data?.message ||
                    "Đăng nhập thất bại. Vui lòng thử lại",
            });
        } finally {
            setLoading(false);
        }
    };

    return (

        <form onSubmit={handleSubmit} className="w-full space-y-4">

            {/* Title */}
            <h2 className="text-xl font-semibold text-gray-800 text-center">
                Đăng nhập
            </h2>

            {/* Error / Success */}
            {errors.message && (
                <p className="text-sm text-red-500 text-center">
                    {errors.message}
                </p>
            )}
            {success && (
                <p className="text-sm text-green-600 text-center">
                    {success}
                </p>
            )}

            {/* Username */}
            <div>
                <label className="block text-sm text-gray-700 mb-1">
                    Tên người dùng
                </label>
                <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Nhập username"
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm
                       focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                {errors.username && (
                    <p className="text-xs text-red-500 mt-1">
                        {errors.username}
                    </p>
                )}
            </div>

            {/* Password */}
            <div>
                <label className="block text-sm text-gray-700 mb-1">
                    Mật khẩu
                </label>
                <input
                    type="password"
                    value={pass}
                    onChange={(e) => setPass(e.target.value)}
                    placeholder="Nhập mật khẩu"
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm
                       focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                {errors.pass && (
                    <p className="text-xs text-red-500 mt-1">
                        {errors.pass}
                    </p>
                )}
            </div>

            {/* Button */}
            <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 text-white py-2.5 rounded-lg
                   hover:bg-blue-700 transition font-medium
                   disabled:opacity-50"
            >
                {loading ? "Đang xử lý..." : "Đăng nhập"}
            </button>

        </form>

    );
};

export default LoginForm;