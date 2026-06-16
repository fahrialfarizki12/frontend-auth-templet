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
import { ResetPasswordSchema } from "@/schema/auth/auth.zod";
import { toast } from "sonner";
import { Spinner } from "../ui/spinner";
import { useRouter, useSearchParams } from "next/navigation";

export default function ResetPasswordComponent() {
  const formData = useForm<ResetPasswordSchema>({
    resolver: zodResolver(ResetPasswordSchema),
  });
  //untuk menagmbil token di query dan di masukan di params axios
  const searchParams = useSearchParams();
  const token = searchParams.get("token");
  const router = useRouter();
  const submitForm = async (data: ResetPasswordSchema) => {
    //req api
    try {
      const result = await axiosInstance.post("/auth/reset-password", data, {
        params: {
          token,
        },
      });

      setTimeout(() => {
        router.push("/auth/login");
      }, 3000);
      //jika succes kita beri info success
      toast.success(
        "Password berhasil di reset,, tunggu 3 detik dan akan di redirect ke halaman login",
        { duration: 3000 },
      );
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
            <CardTitle className="text-center">Reset Password</CardTitle>
            <CardDescription className="text-center">
              Enter your Password to reset
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={formData.handleSubmit(submitForm)}>
              <div className="flex flex-col gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    type="password"
                    aria-invalid={
                      formData.formState.errors.password ? true : false
                    }
                    {...formData.register("password")}
                    placeholder="********"
                    required
                  />
                  {/* error message zod  */}
                  {formData.formState.errors.password && (
                    <p className="text-sm text-destructive">
                      {formData.formState.errors.password.message}
                    </p>
                  )}
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="confrimPassword">Confirm Password</Label>
                  <Input
                    id="confrimPassword"
                    type="password"
                    aria-invalid={
                      formData.formState.errors.confirmPassword ? true : false
                    }
                    {...formData.register("confirmPassword")}
                    placeholder="********"
                    required
                  />
                  {/* error message zod  */}
                  {formData.formState.errors.confirmPassword && (
                    <p className="text-sm text-destructive">
                      {formData.formState.errors.confirmPassword.message}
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
                      <p>Reset Password</p>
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
