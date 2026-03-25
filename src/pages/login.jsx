export default function Login() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white p-10 rounded-2xl shadow-2xl w-full max-w-sm">
        <h2 className="text-3xl font-bold text-center mb-6 text-gray-800">Login</h2>
        <form className="flex flex-col gap-4">
          <input type="email" placeholder="Email" className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"/>
          <input type="password" placeholder="Password" className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"/>
          <button type="submit" className="bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition font-semibold shadow-md hover:shadow-lg transform hover:scale-105">
            Sign In
          </button>
        </form>
        <p className="text-center text-gray-500 mt-4">
          Don't have an account? <a href="/home" className="text-blue-600 hover:underline">Sign Up</a>
        </p>
      </div>
    </div>
  );
}