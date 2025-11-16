import Link from "next/link";
import { Button } from "../ui/button";
import { useAuthState } from "@/store/auth";

const Navbar = () => {
  const token = useAuthState((state) => state.token);
  const setToken = useAuthState((state) => state.setToken);

  const handleLogout = () => {
    setToken("");
  };

  return (
    <div className="flex flex-row justify-between px-6 py-2 shadow-sm">
      <Link href="/">
        <div className="text-xl font-bold cursor-pointer">MiniDis</div>
      </Link>
      {token ? (
        <Button className="cursor-pointer" onClick={handleLogout}>
          Logout
        </Button>
      ) : (
        <div className="flex flex-row space-x-2">
          <Link href="/login">
            <Button className="cursor-pointer">Login</Button>
          </Link>
          <Link href="/register">
            <Button className="cursor-pointer">Register</Button>
          </Link>
        </div>
      )}
    </div>
  );
};

export default Navbar;
