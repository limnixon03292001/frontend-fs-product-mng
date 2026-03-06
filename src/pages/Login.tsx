import React, { useEffect, useState } from "react";

import { PackageIcon } from "lucide-react";
import { Input } from "../component/Input";
import { Button } from "../component/Button";
import { validateEmail } from "../utils/validateEmail";
import { toast } from "sonner";

import { useMutation } from "@tanstack/react-query";
import { loginUser } from "../api/loginApi";
import { useAuthStore } from "../store/useAuthStore";
import { Link, replace, useNavigate } from "react-router-dom";

export function Login() {
  const setAccessToken = useAuthStore((state) => state.setAccessToken);
  const setUser = useAuthStore((state) => state.setUser);
  const user = useAuthStore((state) => state);
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  const loginMutation = useMutation({
    mutationFn: async ({
      email,
      password,
    }: {
      email: string;
      password: string;
    }) => {
      await loginUser({ email, password, setAccessToken, setUser });
    },
    onMutate: () => {
      setIsLoading(true);
    },
    onSuccess: (data) => {
      // e.g., store token in zustand
      // authStore.getState().setUser(data.user);
      setIsLoading(false);
      toast.success("Login Successfull!");
      navigate("/");
      console.log("client mutation success", data);
    },
    onError: (err) => {
      setIsLoading(false);
      toast.error(`Something went wrong Error messsage: ${err.message}`);
    },
  });

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.target as HTMLFormElement);

    const email = formData.get("email")?.toString()!;
    const password = formData.get("password")?.toString()!;

    if (!validateEmail(email)) return toast.error("Invalid Email");

    console.log(email, password);

    loginMutation.mutate({ email, password });
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 bg-white p-8 sm:p-10 rounded-2xl shadow-sm border border-gray-100">
        <div className="flex flex-col items-center">
          <div className="w-12 h-12 bg-gray-900 rounded-xl flex items-center justify-center mb-6 shadow-md">
            <PackageIcon className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-center text-2xl font-bold tracking-tight text-gray-900">
            Sign in to your account
          </h2>
          <p className="mt-2 text-center text-sm text-gray-500">
            Manage your products cleanly and efficiently.
          </p>
        </div>

        <form className="mt-8 space-y-6" onSubmit={handleFormSubmit}>
          <div className="space-y-4">
            <Input
              id="email"
              name="email"
              label="Email address"
              autoComplete="email"
              required
              placeholder="you@example.com"
            />
            <Input
              id="password"
              name="password"
              label="Password"
              type="password"
              autoComplete="current-password"
              required
              placeholder="••••••••"
            />
          </div>

          <Button type="submit" className="w-full" isLoading={isLoading}>
            Sign in
          </Button>

          <div className="flex items-center justify-center">
            <div className="text-sm">
              <Link
                to={"/register"}
                className="font-medium text-gray-600 hover:text-gray-900 transition-colors"
              >
                Register
              </Link>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
