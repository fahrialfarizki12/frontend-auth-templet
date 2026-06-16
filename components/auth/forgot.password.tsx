"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";

import { axiosInstance } from "@/lib/axios/axios";
import { ResendOtpSchema } from "@/schema/auth/auth.zod";
import { toast } from "sonner";
import { Spinner } from "../ui/spinner";

export default function ForgotPasswordComponent() {
  const formData = useForm<ResendOtpSchema>({
    resolver: zodResolver(ResendOtpSchema),
  });

  const submitForm = async (data: ResendOtpSchema) => {
    //req api
    try {
      const result = await axiosInstance.post("/auth/forgot-password", data);
      //jika succes kita beri info succes
      toast.success(result.data.message);
      formData.reset();
    } catch (Error) {
      //jika error kita ambli response axios
      if (axios.isAxiosError(Error)) {
        toast.error(Error.response?.data.message);
      }
      formData.reset();
    }
  };

  return (
    <>
      <div className="flex w-full justify-center items-center min-h-screen">
        <Card className="w-full max-w-sm space-y-2">
          <CardHeader>
            <CardTitle className="text-center">Forgot Password</CardTitle>
            <CardDescription className="text-center">
              Enter your email address to resend link
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={formData.handleSubmit(submitForm)}>
              <div className="flex flex-col gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    aria-invalid={
                      formData.formState.errors.email ? true : false
                    }
                    {...formData.register("email")}
                    placeholder="m@example.com"
                    required
                  />
                  {/* error message zod  */}
                  {formData.formState.errors.email && (
                    <p className="text-sm text-destructive">
                      {formData.formState.errors.email.message}
                    </p>
                  )}
                </div>

                <Link href="/auth/login" className="underline">
                  Login to your account?
                </Link>
                <div className="w-full">
                  <Button
                    disabled={formData.formState.isSubmitting}
                    className="w-full"
                  >
                    {formData.formState.isSubmitting ? (
                      <p className="inline-flex items-center gap-x-2">
                        <Spinner /> Loading...
                      </p>
                    ) : (
                      <p>Forgot Password</p>
                    )}
                  </Button>
                </div>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
