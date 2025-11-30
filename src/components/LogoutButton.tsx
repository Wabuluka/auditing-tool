import { useAppDispatch } from "../store/hooks";
import { logout } from "../store/slices/authSlice";
import { Button } from "./ui/button";

interface LogoutButtonProps {
  className?: string;
  children?: React.ReactNode;
}

export const LogoutButton = ({ className, children = "Logout" }: LogoutButtonProps) => {
  const dispatch = useAppDispatch();

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <Button onClick={handleLogout} className={className} variant="outline">
      {children}
    </Button>
  );
};