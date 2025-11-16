import Link from "next/link";
import { Button } from "../ui/button";

const Navbar = () => {
  return (
    <div className="flex flex-row justify-between px-6 py-2 shadow-sm">
      <Link href="/">
        <div className="text-xl font-bold cursor-pointer">MiniDis</div>
      </Link>
      <div className="flex flex-row space-x-2">
        <Link href="/login">
          <Button className="cursor-pointer">Login</Button>
        </Link>
        <Link href="/register">
          <Button className="cursor-pointer">Register</Button>
        </Link>
      </div>
    </div>
  );
};

export default Navbar;
