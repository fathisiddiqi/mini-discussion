"use client";

import Navbar from "@/components/common/navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { registerSchema } from "@repo/schema";
import Link from "next/link";
import { useForm } from "react-hook-form";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRegister } from "@/services/auth";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

const Register = () => {
  const registerMutation = useRegister();
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<z.infer<typeof registerSchema>>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      username: "",
      password: "",
    },
  });

  const handleRegister = (data: z.infer<typeof registerSchema>) => {
    registerMutation.mutate(data, {
      onSuccess: () => {
        router.push("/");
      },
      onError: (err) => {
        toast.error(err.message);
      },
    });
  };

  return (
    <div className="flex flex-col gap-10 pb-20">
      <Navbar />

      <Card className="w-2/4 mx-auto">
        <form onSubmit={handleSubmit(handleRegister)}>
          <CardContent className="flex flex-col gap-6">
            <div>Register a new account</div>
            <div>
              <Label htmlFor="username">Username</Label>
              <Input
                type="text"
                placeholder="username"
                {...register("username")}
              />
              {errors.username && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.username.message}
                </p>
              )}
            </div>
            <div>
              <Label htmlFor="password">Password</Label>
              <Input
                type="password"
                placeholder="password"
                {...register("password")}
              />
              {errors.password && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.password.message}
                </p>
              )}
            </div>
            <div className="space-y-2">
              <Button type="submit" className="w-full cursor-pointer">
                Register
              </Button>

              <Link href="/login">
                <Button variant="outline" className="w-full cursor-pointer">
                  Login
                </Button>
              </Link>
            </div>
          </CardContent>
        </form>
      </Card>
    </div>
  );
};

export default Register;
