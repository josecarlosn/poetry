import React from "react";

export default function Login() {
  return (
    <div className="flex min-h-screen items-center justify-center  bg-[url('/bg.jfif')] bg-cover bg-center ">
      <div className=" w-full max-w-md space-y-8 rounded-sm bg-white p-7 shadow-lg ">
        <div>
          <h1 className="text-center text-3xl font-extrabold text-gray-900/80 tracking-tight ">
            Login
          </h1>
          <p className="mt-2 text-center text-sm text-gray-600 backdrop-blur-lg">
            Entre na sua conta para continuar
          </p>
        </div>
        <form 
          className="mt-8 space-y-6" 
          onSubmit={(e) => e.preventDefault()}
        >
          <div className="space-y-2 rounded-md shadow-sm">
            <div>
              <label htmlFor="email-address" className="sr-only">Email</label>
              <input
                id="email-address"
                name="email"
                type="email"
                autoComplete="email"
                required
                className="relative block w-full appearance-none rounded-md border border-gray-300 px-3 py-2 text-gray-900 placeholder-gray-500 focus:z-10 focus:border-lime-600 focus:outline-none sm:text-sm"
                placeholder="Email"
              />
            </div>
            <div>
              <label htmlFor="password" className="sr-only">Senha</label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                className="relative block w-full appearance-none rounded-md border border-gray-300 px-3 py-2 text-gray-900 placeholder-gray-500 focus:z-10 focus:border-lime-600 focus:outline-none focus:ring-indigo-500 sm:text-sm"
                placeholder="Senha"
              />
            </div>
          </div>
          <div>
            <button
              type="submit"
              className="group relative flex w-full justify-center rounded-md border border-transparent bg-lime-900 cursor-pointer py-2 px-4 text-sm font-medium text-white hover:bg-lime-950/80 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-colors"
            >
              Entrar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}