import LoginForm from "@/components/shop/auth/loginForm";

export default function Page() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
            <div className="w-full max-w-md bg-white rounded-xl shadow-md p-6">

                <p className="text-sm text-gray-500 mb-4 text-center">
                    Vui lòng nhập tài khoản để tiếp tục
                </p>

                <LoginForm />

            </div>
        </div>
    );
}