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
import { LoginZodSchema } from "@/schema/auth/auth.zod";
import { toast } from "sonner";
import { Spinner } from "../ui/spinner";
import { useRouter } from "next/navigation";

export default function LoginFormComponent() {
  const formData = useForm<LoginZodSchema>({
    resolver: zodResolver(LoginZodSchema),
  });
  const router = useRouter();
  const submitForm = async (data: LoginZodSchema) => {
    //req api
    try {
      const result = await axiosInstance.post("/auth/login", data);
      //jika succes kita beri info succes
      toast.success(result.data.message);
      //simpan data email dan username sebagai user json ke localstorage
      const { email, username } = result.data.data;
      localStorage.setItem(
        "account-users",
        JSON.stringify({ email, username }),
      );
      //redirect to dashboard
      router.push("/");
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
            <CardTitle className="text-center">Log In</CardTitle>
            <CardDescription className="text-center">
              Login with your email and password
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

                <div className="grid gap-2">
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    type="password"
                    aria-invalid={
                      formData.formState.errors.password ? true : false
                    }
                    {...formData.register("password")}
                    placeholder="masukan password"
                    required
                  />
                  {/* error message zod  */}
                  {formData.formState.errors.password && (
                    <p className="text-sm text-destructive">
                      {formData.formState.errors.password.message}
                    </p>
                  )}
                </div>

                <div className="flex gap-2 items-center">
                  <Link href="/auth/register" className="underline">
                    Belum ada akun?
                  </Link>
                  <Link href="/auth/forgot-password" className="underline">
                    Lupa Password?
                  </Link>
                </div>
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
                      <p>Log In</p>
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
