"use client";
import { register } from '@/services/authService';
import { validateRegister, isEmpty } from '@/utils/validator';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

export const RegisterForm = () => {
    const [username, setUsername] = useState("");
    const [fullname, setFullname] = useState("");
    const [email, setEmail] = useState("");
    const [pass, setPass] = useState("");
    const [confirm_password, setConfirm_password] = useState("");
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState("");
    const router = useRouter();

    const handleSubmit = async (e) => {
        e.preventDefault();
        const validateErrors = validateRegister({
            username,
            fullname,
            email,
            pass,
            confirm_password
        });
        setErrors(validateErrors);
        if (!isEmpty(validateErrors)) return;

        let data = { username, fullname, email, pass };

        try {
            setLoading(true);
            await register(data);
            setSuccess("Đăng ký thành công");
            setTimeout(() => {
                router.push('/login');
            }, 2000);
        } catch (e) {
            setErrors({ message: e.data?.error });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="w-full space-y-4">

            {/* Message */}
            {errors.message && (
                <p className="text-sm text-red-500">{errors.message}</p>
            )}
            {success && (
                <p className="text-sm text-green-500">{success}</p>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">



                {/* Username */}
                <div>
                    <label className="block text-sm text-gray-700 mb-1">
                        Tên người dùng
                    </label>
                    {errors.username && (
                        <p className="text-xs text-red-500 mb-1">{errors.username}</p>
                    )}
                    <input
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        placeholder="Nhập username"
                        className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm 
                       focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                {/* Fullname */}
                <div>
                    <label className="block text-sm text-gray-700 mb-1">
                        Họ tên đầy đủ
                    </label>
                    {errors.fullname && (
                        <p className="text-xs text-red-500 mb-1">{errors.fullname}</p>
                    )}
                    <input
                        type="text"
                        value={fullname}
                        onChange={(e) => setFullname(e.target.value)}
                        placeholder="Nhập họ tên"
                        className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm 
                       focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                {/* Email */}
                <div>
                    <label className="block text-sm text-gray-700 mb-1">
                        Email
                    </label>
                    {errors.email && (
                        <p className="text-xs text-red-500 mb-1">{errors.email}</p>
                    )}
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Nhập email"
                        className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm 
                       focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                {/* Password */}
                <div>
                    <label className="block text-sm text-gray-700 mb-1">
                        Mật khẩu
                    </label>
                    {errors.pass && (
                        <p className="text-xs text-red-500 mb-1">{errors.pass}</p>
                    )}
                    <input
                        type="password"
                        value={pass}
                        onChange={(e) => setPass(e.target.value)}
                        placeholder="Nhập mật khẩu"
                        className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm 
                       focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                {/* Confirm Password */}
                <div>
                    <label className="block text-sm text-gray-700 mb-1">
                        Nhập lại mật khẩu
                    </label>
                    {errors.confirm_password && (
                        <p className="text-xs text-red-500 mb-1">
                            {errors.confirm_password}
                        </p>
                    )}
                    <input
                        type="password"
                        value={confirm_password}
                        onChange={(e) => setConfirm_password(e.target.value)}
                        placeholder="Nhập lại mật khẩu"
                        className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm 
                       focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                {/* Button */}
                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-blue-600 text-white py-2.5 rounded-lg 
                   hover:bg-blue-700 transition font-medium
                   disabled:opacity-50"
                >
                    {loading ? "Đang xử lý..." : "Đăng ký"}
                </button>

            </form>
        </div>
    );
};

export default RegisterForm;