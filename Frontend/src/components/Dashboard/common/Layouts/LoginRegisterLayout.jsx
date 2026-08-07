import { Outlet } from "react-router-dom";
import LoginIllustration from "@/assets/login-illustration.svg";

const LoginRegisterLayout = () => (
  <div className="container min-h-full h-[calc(100vh-8vh)] flex flex-col items-center justify-center md:grid lg:max-w-none lg:grid-cols-2 lg:px-0">
    <div className="relative hidden h-full flex-col items-center justify-center p-10 text-white lg:flex overflow-hidden bg-gradient-to-br from-[#FF9966] to-[#FF6B4A]">
      {/* Soft decorative circles for depth */}
      <div className="absolute -top-24 -left-24 w-72 h-72 bg-white/10 rounded-full" />
      <div className="absolute -bottom-32 -right-16 w-96 h-96 bg-white/10 rounded-full" />

      <div className="relative z-10 flex flex-col items-center gap-8 max-w-md text-center">
        <h2 className="text-3xl font-grotesk font-bold leading-tight">
          Find your next opportunity with HireGo
        </h2>
        <img
          src={LoginIllustration}
          alt="Login illustration"
          className="w-full max-w-sm drop-shadow-xl"
        />
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 text-lg font-medium">
        <div className="text-3xl font-grotesk text-white border py-2 px-6 rounded-xl font-black tracking-wider bg-black/20 backdrop-blur-sm">
          HireGo
        </div>
      </div>
    </div>

    <div className="flex flex-col items-center justify-center lg:p-8">
      <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[350px]">
        <Outlet />
      </div>
    </div>
  </div>
);

export default LoginRegisterLayout;