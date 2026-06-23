import { firebaseAuth } from "@/lib/firebase";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { sendPasswordResetEmail } from "firebase/auth";
import { useState } from "react";
import { Link } from "wouter";
import { Spinner } from "@/components/ui/spinner";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await sendPasswordResetEmail(firebaseAuth, email);
      setSuccess(true);
    } catch (err: any) {
      setError(getErrorMessage(err.code));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center bg-muted/30 px-4 pt-16">
      <img src="/natta-logo.png" alt="NATTA" className="h-12 mb-10" />

      <div className="text-center mb-8 w-full max-w-md">
        <h1 className="text-4xl font-bold tracking-tight">Reset Password</h1>
        <p className="text-muted-foreground mt-2 text-base">
          Enter your email and we'll send you a reset link
        </p>
      </div>

      <Card className="w-full max-w-md shadow-sm">
        <CardContent className="p-6 space-y-5">
          {success ? (
            <div className="space-y-4 text-center">
              <p className="text-sm">
                If an account exists for <strong>{email}</strong>, a password reset
                link has been sent. Check your inbox.
              </p>
              <Link href="/login" className="text-blue-600 font-semibold hover:underline">
                Back to Sign In
              </Link>
            </div>
          ) : (
            <>
              <form onSubmit={handleReset} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email" className="font-semibold">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    required
                    disabled={loading}
                  />
                </div>

                {error && <p className="text-sm text-destructive">{error}</p>}

                <Button
                  type="submit"
                  className="w-full h-12 text-base bg-blue-600 hover:bg-blue-700"
                  disabled={loading}
                >
                  {loading ? <Spinner className="mr-2 h-4 w-4" /> : null}
                  Send Reset Link
                </Button>
              </form>

              <p className="text-center text-sm text-muted-foreground">
                Remembered your password?{" "}
                <Link href="/login" className="text-blue-600 font-semibold hover:underline">
                  Sign In
                </Link>
              </p>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function getErrorMessage(code: string): string {
  switch (code) {
    case "auth/invalid-email":
      return "Invalid email.";
    case "auth/user-not-found":
      return "No account found with this email.";
    case "auth/too-many-requests":
      return "Too many attempts. Try again later.";
    case "auth/network-request-failed":
      return "Connection error. Check your internet.";
    default:
      return "An error occurred. Please try again.";
  }
}
