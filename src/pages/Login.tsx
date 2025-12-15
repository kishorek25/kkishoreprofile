import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Eye, EyeOff, User, Shield } from "lucide-react";
import { toast } from "@/hooks/use-toast";

const Login = () => {
  const navigate = useNavigate();
  const [showAdminForm, setShowAdminForm] = useState(false);
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleViewerLogin = () => {
    navigate("/viewer");
  };

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const storedPassword = localStorage.getItem("adminPassword") || "kishore@2007";
    
    if (password === storedPassword) {
      sessionStorage.setItem("adminLoggedIn", "true");
      setError("");
      toast({
        title: "Login Successful",
        description: "Welcome back, Admin!",
      });
      navigate("/admin");
    } else {
      setError("Invalid Password. Please try again.");
      setPassword("");
    }
  };

  return (
    <div className="min-h-screen gradient-hero flex items-center justify-center p-4">
      <div className="w-full max-w-md animate-scale-in">
        <div className="bg-card rounded-xl shadow-card p-8">
          <div className="text-center mb-8">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full gradient-primary flex items-center justify-center">
              <span className="text-2xl font-bold text-primary-foreground">K</span>
            </div>
            <h1 className="text-2xl font-bold text-foreground">Kishore's Portfolio</h1>
            <p className="text-muted-foreground mt-2">Choose your access type</p>
          </div>

          {/* Public Viewer Button */}
          <Button
            onClick={handleViewerLogin}
            className="w-full mb-4 h-12 text-base font-medium bg-secondary hover:bg-secondary/80 text-secondary-foreground"
          >
            <User className="w-5 h-5 mr-2" />
            View Public Profile
          </Button>

          {/* Admin Toggle */}
          <button
            onClick={() => setShowAdminForm(!showAdminForm)}
            className="w-full text-center text-sm text-primary hover:text-primary/80 transition-colors cursor-pointer mt-4"
          >
            {showAdminForm ? "Hide Admin Login" : "Are you the Admin? Click here to Login."}
          </button>

          {/* Admin Form */}
          {showAdminForm && (
            <div className="mt-6 pt-6 border-t border-border animate-fade-in">
              <div className="flex items-center gap-2 mb-4">
                <Shield className="w-5 h-5 text-primary" />
                <h3 className="font-semibold text-foreground">Admin Login</h3>
              </div>
              
              <form onSubmit={handleAdminLogin} className="space-y-4">
                <div>
                  <Label htmlFor="password" className="text-foreground font-medium">
                    Password
                  </Label>
                  <div className="relative mt-1">
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter admin password"
                      className="pr-10 bg-input border-border"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {error && (
                  <p className="text-destructive text-sm font-medium">{error}</p>
                )}

                <Button type="submit" className="w-full h-11 gradient-primary text-primary-foreground hover:opacity-90">
                  Login to Dashboard
                </Button>
              </form>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default Login;
