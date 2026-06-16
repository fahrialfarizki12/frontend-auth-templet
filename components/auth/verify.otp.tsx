"use client";

import { axiosInstance } from "@/lib/axios/axios";
import { VerifyOTPSchema } from "@/schema/auth/auth.zod";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { REGEXP_ONLY_DIGITS } from "input-otp";
import { RefreshCwIcon } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import { Button } from "../ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "../ui/input-otp";
import { Spinner } from "../ui/spinner";

export default function VerifyOtpComponent() {
  const router = useRouter();
  const query = useSearchParams();
  const token = query.get("token");

  //handle form
  const formData = useForm<VerifyOTPSchema>({
    resolver: zodResolver(VerifyOTPSchema),
  });

  //submit form
  const submitForm = async (data: VerifyOTPSchema) => {
    //req api
    try {
      await axiosInstance.post("/auth/verify-otp", {
        otp: data.otp,
        token,
      });
      //jika succes kita beri info succes
      toast.success(
        "Verifikasi code berhasil, tunggu 3 detik dan akan di redirect ke halaman login",
        { duration: 3000 },
      );
      setTimeout(() => {
        router.push("/auth/login");
      }, 3000);
      formData.reset();
    } catch (Error) {
      //jika error kita ambli response axios
      if (axios.isAxiosError(Error)) {
        console.log(Error.response?.data);
        toast.error(Error.response?.data.message);
      }
      formData.reset({
        otp: "",
      });
    }
  };
  return (
    <>
      <div className="flex justify-center items-center min-h-screen">
        <Card className="max-w-md w-full space-y-5">
          <CardHeader>
            <CardTitle>Verify your account</CardTitle>
            <CardDescription>
              Enter the verification code we sent to your email address
            </CardDescription>
          </CardHeader>
          <CardContent className="flex justify-center ">
            <form onSubmit={formData.handleSubmit(submitForm)}>
              <Controller
                control={formData.control}
                name="otp"
                render={({ field }) => (
                  <InputOTP
                    maxLength={4}
                    id="otp-verification"
                    value={field.value}
                    onChange={field.onChange}
                    required
                    pattern={REGEXP_ONLY_DIGITS}
                  >
                    <InputOTPGroup className="*:data-[slot=input-otp-slot]:h-12 *:data-[slot=input-otp-slot]:w-11 *:data-[slot=input-otp-slot]:text-xl">
                      <InputOTPSlot index={0} />
                      <InputOTPSlot index={1} />
                    </InputOTPGroup>
                    <InputOTPSeparator className="mx-2" />
                    <InputOTPGroup className="*:data-[slot=input-otp-slot]:h-12 *:data-[slot=input-otp-slot]:w-11 *:data-[slot=input-otp-slot]:text-xl">
                      <InputOTPSlot index={2} />
                      <InputOTPSlot index={3} />
                    </InputOTPGroup>
                  </InputOTP>
                )}
              ></Controller>
              <Button
                type="submit"
                disabled={formData.formState.isSubmitting}
                className="mt-4 w-full"
              >
                {formData.formState.isSubmitting ? (
                  <p className="inline-flex items-center gap-x-2">
                    <Spinner /> Loading....
                  </p>
                ) : (
                  <p>Verify Code</p>
                )}
              </Button>
              <div className="flex items-center mt-3">
                <Link
                  className="text-center cursor-pointer inline-flex gap-2 items-center justify-center w-full underline"
                  href="/auth/resend-otp"
                >
                  <RefreshCwIcon size={13} /> Resend Code
                </Link>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
