import { useNavigate } from "react-router-dom";
import { useAuth } from "../../features/auth/context/AuthContext";
import { toast } from "react-toastify";


function Navbar() {
   const { logout } = useAuth();      
   const navigate = useNavigate();
   
  const handleLogout = () => {
    logout();                        // 1️⃣ clear token + auth state
    toast.success("Logged out");     // 2️⃣ feedback
    navigate("/login");              // 3️⃣ redirect
  };
  
  return (
    <header className="h-14 bg-white border-b flex items-center justify-between px-6">
      <h1 className="text-lg font-semibold">My App</h1>

      <div className="flex items-center gap-4">
        <span className="text-sm text-gray-600">Welcome</span>
        <button     onClick={handleLogout} className="text-sm text-red-600 hover:underline">
          Logout
        </button>
      </div>
    </header>
  );
}

export default Navbar;
