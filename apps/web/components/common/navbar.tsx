import { Button } from "../ui/button";

const Navbar = () => {
  return (
    <div className="flex flex-row justify-between px-6 py-2 shadow-sm">
      <div className="text-xl font-bold">MiniDis</div>
      <div className="flex flex-row space-x-2">
        <Button>Login</Button>
        <Button>Register</Button>
      </div>
    </div>
  );
};

export default Navbar;
