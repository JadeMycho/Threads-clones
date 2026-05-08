import React from 'react';
import Head from 'next/head';

const ThreadsLogin = () => {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-between p-6 font-sans">
      <Head>
        <title>Login • Threads</title>
      </Head>

      {/* Top Spacer or Logo (Optional) */}
      <div className="hidden sm:block h-20" />

      {/* Main Login Card */}
      <main className="w-full max-w-[370px] flex flex-col items-center">
        <h2 className="text-base font-semibold mb-6">
          Log in with your Instagram account
        </h2>

        <form className="w-full space-y-2">
          <input
            type="text"
            placeholder="Username, phone or email"
            className="w-full bg-[#121212] border border-[#333] rounded-xl p-4 text-sm focus:outline-none focus:border-[#555] transition"
          />
          <input
            type="password"
            placeholder="Password"
            className="w-full bg-[#121212] border border-[#333] rounded-xl p-4 text-sm focus:outline-none focus:border-[#555] transition"
          />
          
          <button
            type="submit"
            className="w-full bg-white text-black font-semibold py-3 rounded-xl mt-4 hover:bg-gray-200 transition"
          >
            Log in
          </button>
        </form>

        <button className="mt-6 text-sm text-gray-400 hover:underline">
          Forgot password?
        </button>

        <div className="flex items-center w-full my-8 text-gray-600">
          <div className="flex-grow border-t border-[#333]"></div>
          <span className="px-4 text-xs">or</span>
          <div className="flex-grow border-t border-[#333]"></div>
        </div>

        {/* OAuth Option */}
        <button className="w-full flex items-center justify-between border border-[#333] rounded-2xl p-4 hover:bg-[#050505] transition group">
          <div className="flex items-center gap-3">
            <img 
              src="https://upload.wikimedia.org/wikipedia/commons/e/e7/Instagram_logo_2016.svg" 
              alt="Instagram" 
              className="w-6 h-6"
            />
            <span className="text-sm font-semibold">Continue with Instagram</span>
          </div>
          <span className="text-gray-500 group-hover:translate-x-1 transition-transform">
            &gt;
          </span>
        </button>
      </main>

      {/* Footer Links */}
      <footer className="w-full max-w-4xl py-8 mt-auto">
        <div className="flex flex-wrap justify-center gap-4 text-[12px] text-gray-500">
          <span>© 2026</span>
          <a href="#" className="hover:underline">Threads Terms</a>
          <a href="#" className="hover:underline">Privacy Policy</a>
          <a href="#" className="hover:underline">Cookies Policy</a>
          <a href="#" className="hover:underline">Report a problem</a>
        </div>
      </footer>

      {/* Background Decorative Elements (Simplified) */}
      <div className="fixed top-[-50px] left-[-50px] w-64 h-64 border-[30px] border-white/5 rounded-full pointer-events-none -rotate-12" />
      <div className="fixed top-[-50px] right-[-50px] w-64 h-64 border-[30px] border-white/5 rounded-full pointer-events-none rotate-12" />
    </div>
  );
};

export default ThreadsLogin;