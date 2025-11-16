import Navbar from "@/components/common/navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";

const Login = () => {
  return (
    <div className="flex flex-col gap-10 pb-20">
      <Navbar />

      <Card className="w-1/4 mx-auto">
        <CardContent className="flex flex-col gap-4">
          <div>Register a new account</div>
          <div>
            <Label htmlFor="username">Username</Label>
            <Input type="text" placeholder="username" />
          </div>
          <div>
            <Label htmlFor="password">Password</Label>
            <Input type="password" placeholder="password" />
          </div>
          <Button className="w-full cursor-pointer">Register</Button>
          <Link href="/login">
            <Button variant="outline" className="w-full cursor-pointer">
              Login
            </Button>
          </Link>
        </CardContent>
      </Card>
    </div>
  );
};

export default Login;
