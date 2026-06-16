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
import { RegisterZodSchema } from "@/schema/auth/auth.zod";
import { toast } from "sonner";
import { Spinner } from "../ui/spinner";

export default function RegisterFormComponent() {
  const formData = useForm<RegisterZodSchema>({
    resolver: zodResolver(RegisterZodSchema),
  });

  const submitForm = async (data: RegisterZodSchema) => {
    //req api
    try {
      const result = await axiosInstance.post("/auth/register", data);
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
            <CardTitle className="text-center">Sign Up</CardTitle>
            <CardDescription className="text-center">
              Create an account
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={formData.handleSubmit(submitForm)}>
              <div className="flex flex-col gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="username">Username</Label>
                  <Input
                    id="username"
                    type="text"
                    aria-invalid={
                      formData.formState.errors.username ? true : false
                    }
                    {...formData.register("username")}
                    placeholder="budi"
                    required
                  />
                  {/* error message zod  */}
                  {formData.formState.errors.username && (
                    <p className="text-sm text-destructive">
                      {formData.formState.errors.username.message}
                    </p>
                  )}
                </div>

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
                  <div className="flex items-center">
                    <Label htmlFor="password">Password</Label>
                  </div>
                  <Input
                    id="password"
                    aria-invalid={
                      formData.formState.errors.password ? true : false
                    }
                    type="password"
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

                {/* confirm password register  */}

                <div className="grid gap-2">
                  <Label htmlFor="password">Confirm Password</Label>
                  <Input
                    id="password"
                    aria-invalid={
                      formData.formState.errors.confirmPassword ? true : false
                    }
                    type="password"
                    {...formData.register("confirmPassword")}
                    placeholder="masukan confirm password"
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
                  Sudah ada akun?
                </Link>

                <div className="w-full">
                  <Button
                    disabled={formData.formState.isSubmitting}
                    className="w-full"
                  >
                    {formData.formState.isSubmitting ? (
                      <p className="inline-flex items-center gap-x-2">
                        <Spinner /> Loading....
                      </p>
                    ) : (
                      <p>Sign Up</p>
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
