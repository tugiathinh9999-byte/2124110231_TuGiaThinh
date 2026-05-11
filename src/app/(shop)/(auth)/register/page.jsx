import RegisterForm from "@/components/shop/auth/registerForm";

export default function Page() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">

            <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-6">

                <h1 className="text-xl font-semibold text-gray-800 mb-2 text-center">
                    Đăng ký
                </h1>

                <p className="text-sm text-gray-500 mb-4 text-center">
                    Tạo tài khoản mới để tiếp tục
                </p>

                <RegisterForm />

                {/* Link login */}
                <p className="text-sm text-center mt-4 text-gray-500">
                    Đã có tài khoản?
                    <a href="/login" className="text-blue-600 ml-1 hover:underline">
                        Đăng nhập
                    </a>
                </p>

            </div>

        </div>
    );
}