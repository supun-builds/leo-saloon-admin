"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { useState, type FormEvent } from "react";
import toast from "react-hot-toast";
import api from "@/lib/api";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  async function handleLogin(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMessage("");

    // Read from FormData so browser-autofilled values are included even if onChange did not fire
    const formData = new FormData(e.currentTarget);
    const submittedEmail = String(formData.get("email") ?? email).trim();
    const submittedPassword = String(formData.get("password") ?? password);

    if (!submittedEmail || !submittedPassword) {
      setErrorMessage("Please enter both email and password.");
      return;
    }

    setIsLoading(true);
    try {
      const response = await api.post("/api/auth", {
        email: submittedEmail,
        password: submittedPassword,
      });

      if (response.data.role === "ADMIN") {
        window.location.href = "/dashboard";
      } else {
        const msg = "You are not authorized to login as admin";
        setErrorMessage(msg);
        toast.error(msg);
      }
    } catch (error: any) {
      console.error("Login error:", error);
      const msg =
        error.response?.data?.message ||
        "Cannot connect to server. Check that the backend is running on http://localhost:3000.";
      setErrorMessage(msg);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="h-screen flex justify-center items-center">
      <Card className="w-[400px]">
        <CardHeader>
          <CardTitle className="text-center">Login To Saloon Leo Admin</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-3">
            <div>
              <Label htmlFor="email" className="mb-2">
                Email
              </Label>
              <Input
                id="email"
                name="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                type="email"
                autoComplete="email"
                placeholder="Enter Your Email"
                disabled={isLoading}
              />
            </div>

            <div>
              <Label htmlFor="password" className="my-2">
                Password
              </Label>
              <Input
                id="password"
                name="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                type="password"
                autoComplete="current-password"
                placeholder="Enter Your Password"
                disabled={isLoading}
              />
            </div>

            {errorMessage && (
              <p className="text-sm text-red-500">{errorMessage}</p>
            )}

            <Button type="submit" className="mt-4 w-full" disabled={isLoading}>
              {isLoading && <Spinner />}
              {isLoading ? "Logging in..." : "Login"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
