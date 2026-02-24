import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-purple-300 via-purple-400 to-purple-500 p-6">
      
      <div className="bg-white rounded-3xl shadow-2xl flex max-w-6xl w-full overflow-hidden">

        {/* LADO IZQUIERDO - IMAGEN */}
        <div className="hidden md:flex relative w-1/2">
          <Image
            src="/image.png"
            alt="Astronaut"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-purple-900/60 to-transparent flex flex-col justify-end p-10 text-white">
            <h2 className="text-3xl font-bold leading-tight">
              Exploring new frontiers,
              <br /> one step at a time.
            </h2>
            <p className="mt-4 text-sm opacity-90">
              Report issue here
            </p>
          </div>
        </div>

        {/* LADO DERECHO - FORMULARIO */}
        <div className="w-full md:w-1/2 p-12">

          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-bold text-gray-800">
              Create Account
            </h1>
            <p className="text-sm text-gray-500">
              Already a member?{" "}
              <span className="text-purple-600 font-medium cursor-pointer hover:underline">
                Sign in
              </span>
            </p>
          </div>

          {/* Botones sociales */}
          <div className="flex gap-4 mb-6">
            <button className="flex-1 border border-gray-300 py-2 rounded-xl text-sm font-medium hover:bg-gray-50 transition">
              Sign up with Google
            </button>
            <button className="flex-1 border border-gray-300 py-2 rounded-xl text-sm font-medium hover:bg-gray-50 transition">
              Sign up with Facebook
            </button>
          </div>

          <div className="flex items-center my-6">
            <div className="flex-1 h-px bg-gray-200"></div>
            <span className="px-4 text-sm text-gray-400">
              Or sign up with email
            </span>
            <div className="flex-1 h-px bg-gray-200"></div>
          </div>

          {/* Inputs */}
          <div className="space-y-4">
            <input
              type="text"
              placeholder="Full Name"
              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />

            <input
              type="email"
              placeholder="Email"
              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />

            <input
              type="password"
              placeholder="Password"
              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />

            <div className="flex items-center text-sm text-gray-500">
              <input type="checkbox" className="mr-2" />
              I agree to the Terms & Privacy Policy
            </div>

            <button className="w-full bg-purple-700 text-white py-3 rounded-xl font-semibold hover:bg-purple-800 transition shadow-md">
              Sign Up
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}