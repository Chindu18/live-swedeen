// // "use client";
// // import { useState } from "react";
// // import { useNavigate } from "react-router-dom";
// // import axios from "axios";
// // import { toast } from "sonner";
// // import { Film, Eye, EyeOff } from "lucide-react";
// // import { Button } from "@/components/ui/button";
// // import { Input } from "@/components/ui/input";
// // import { Label } from "@/components/ui/label";
// // import {
// //   Card,
// //   CardContent,
// //   CardDescription,
// //   CardHeader,
// //   CardTitle,
// // } from "@/components/ui/card";
// // import { backend_url } from "@/config";

// // const Login = () => {
// //   const [password, setPassword] = useState("");
// //   const [showPassword, setShowPassword] = useState(false);
// //   const navigate = useNavigate();

// //   const handleLogin = async (e: React.FormEvent) => {
// //     e.preventDefault();

// //     if (!password) {
// //       toast.error("Please enter a password");
// //       return;
// //     }

// //     // Local password checks for specific users
// //     const localPasswords = ["keerthi", "rangan", "kathis"];
    
// //     if (localPasswords.includes(password.toLowerCase())) {
// //       // Set session and local storage
// //       sessionStorage.setItem("isLoggedIn", "true");
// //       sessionStorage.setItem("role", "admin");
// //       localStorage.setItem("isLoggedIn", "true");
// //       localStorage.setItem("role", "admin");
      
// //       toast.success("Login successful!");
// //       navigate("/dashboard");
// //       return;
// //     }

// //     // If not a local password, try backend login
// //     try {
// //       const res = await axios.post(`${backend_url}/auth/logins`, { password });

// //       if (res.data.success) {
// //         const role = res.data.role;
// //         sessionStorage.setItem("isLoggedIn", "true");
// //         sessionStorage.setItem("role", role);

// //         localStorage.setItem("isLoggedIn", "true");
// //         localStorage.setItem("role", role);

// //         toast.success(res.data.message);

// //         if (role === "admin") navigate("/dashboard");
// //         else if (role === "scanner") navigate("/scanner");
// //       } else {
// //         toast.error(res.data.message);
// //       }
// //     } catch (err: any) {
// //       toast.error(err.response?.data?.message || "Login error");
// //     }
// //   };

// //   return (
// //     <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-secondary to-background p-4">
// //       <Card className="w-full max-w-md shadow-2xl border-2">
// //         <CardHeader className="space-y-3 text-center">
// //           <div className="mx-auto p-3 bg-gradient-to-br from-primary to-red-700 rounded-2xl shadow-lg w-fit">
// //             <Film className="h-10 w-10 text-primary-foreground" />
// //           </div>
// //           <CardTitle className="text-3xl font-bold bg-gradient-to-r from-primary to-red-700 bg-clip-text text-transparent">
// //             Tamil Film Sweden
// //           </CardTitle>
// //           <CardDescription className="text-base">
// //             Admin Panel Login
// //           </CardDescription>
// //         </CardHeader>

// //         <CardContent>
// //           <form onSubmit={handleLogin} className="space-y-4">
// //             <div className="space-y-2 relative">
// //               <Label htmlFor="password">Password</Label>
// //               <div className="relative">
// //                 <Input
// //                   id="password"
// //                   type={showPassword ? "text" : "password"}
// //                   placeholder="Enter Admin or Scanner password"
// //                   value={password}
// //                   onChange={(e) => setPassword(e.target.value)}
// //                   className="h-11 pr-10"
// //                 />
// //                 <button
// //                   type="button"
// //                   onClick={() => setShowPassword(!showPassword)}
// //                   className="absolute inset-y-0 right-3 flex items-center text-gray-500 hover:text-gray-700"
// //                 >
// //                   {showPassword ? (
// //                     <Eye className="h-5 w-5" />
// //                   ) : (
// //                     <EyeOff className="h-5 w-5" />
// //                   )}
// //                 </button>
// //               </div>
// //             </div>

// //             <Button
// //               type="submit"
// //               className="w-full h-11 bg-gradient-to-r from-primary to-red-700 hover:opacity-90 transition-opacity shadow-lg text-lg font-semibold"
// //             >
// //               Login
// //             </Button>
// //           </form>
// //         </CardContent>
// //       </Card>
// //     </div>
// //   );
// // };

// // export default Login;\


// // // "use client";

// // // import { useState, useEffect } from "react";
// // // import { useNavigate } from "react-router-dom";
// // // import { Film, Eye, EyeOff } from "lucide-react";
// // // import { Button } from "@/components/ui/button";
// // // import { Input } from "@/components/ui/input";
// // // import { Label } from "@/components/ui/label";
// // // import {
// // //   Card,
// // //   CardContent,
// // //   CardDescription,
// // //   CardHeader,
// // //   CardTitle,
// // // } from "@/components/ui/card";
// // // import { toast } from "sonner";
// // // import axios from "axios";
// // // import { backend_url } from "@/config";

// // // const REGISTER_FLAG_KEY = "tfs_has_registered";

// // // const Login = () => {
// // //   // ✅ force http to avoid SSL error
// // //   const backend = backend_url.replace("https://", "http://");
// // //   const navigate = useNavigate();

// // //   const [isLogin, setIsLogin] = useState(false);
// // //   const [hasRegistered, setHasRegistered] = useState(false);

// // //   const [username, setUsername] = useState("");
// // //   const [password, setPassword] = useState("");
// // //   const [showPassword, setShowPassword] = useState(false);

// // //   useEffect(() => {
// // //     const flag = localStorage.getItem(REGISTER_FLAG_KEY);
// // //     if (flag === "true") {
// // //       setHasRegistered(true);
// // //       setIsLogin(true);
// // //     }
// // //   }, []);

// // //   const handleSubmit = async (e: React.FormEvent) => {
// // //     e.preventDefault();

// // //     if (!username.trim() || !password.trim()) {
// // //       toast.error("Please enter username and password");
// // //       return;
// // //     }

// // //     try {
// // //       if (isLogin) {
// // //         if (!hasRegistered) {
// // //           toast.error("Please register first");
// // //           setIsLogin(false);
// // //           return;
// // //         }

// // //         const res = await axios.post(`${backend}/adminAuth/login`, {
// // //           username,
// // //           password,
// // //         });

// // //         toast.success(res.data.message || "Login successful");

// // //         sessionStorage.setItem("isLoggedIn", "true");
// // //         localStorage.setItem("isLoggedIn", "true");
// // //         localStorage.setItem("id", res.data.userId);
// // //         localStorage.setItem("username", res.data.username);
// // //         localStorage.setItem("access", res.data.access);
// // //         localStorage.setItem("role", res.data.role);

// // //         navigate("/dashboard", { replace: true });
// // //       } else {
// // //         const res = await axios.post(`${backend}/adminAuth/register`, {
// // //           username,
// // //           password,
// // //         });

// // //         toast.success(res.data.message || "Registered successfully");

// // //         localStorage.setItem(REGISTER_FLAG_KEY, "true");
// // //         setHasRegistered(true);
// // //         setIsLogin(true);
// // //         setPassword("");
// // //       }
// // //     } catch (err: any) {
// // //       console.error("AXIOS ERROR =>", err);

// // //       const msg =
// // //         err?.response?.data?.message ||
// // //         err?.response?.data?.error ||
// // //         err?.message ||
// // //         "Something went wrong";

// // //       toast.error(msg);
// // //     }
// // //   };

// // //   return (
// // //     <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-secondary to-background p-4">
// // //       <Card className="w-full max-w-md shadow-2xl border-2">
// // //         <CardHeader className="space-y-3 text-center">
// // //           <div className="mx-auto p-3 bg-gradient-to-br from-primary to-red-700 rounded-2xl shadow-lg w-fit">
// // //             <Film className="h-10 w-10 text-primary-foreground" />
// // //           </div>
// // //           <CardTitle className="text-3xl font-bold bg-gradient-to-r from-primary to-red-700 bg-clip-text text-transparent">
// // //             Tamil Film Sweden
// // //           </CardTitle>
// // //           <CardDescription className="text-base">
// // //             {isLogin ? "Admin Panel Login" : "Create an Account"}
// // //           </CardDescription>
// // //         </CardHeader>

// // //         <CardContent>
// // //           <form onSubmit={handleSubmit} className="space-y-4">
// // //             <div className="space-y-2">
// // //               <Label>Username</Label>
// // //               <Input
// // //                 value={username}
// // //                 onChange={(e) => setUsername(e.target.value)}
// // //                 placeholder="Enter your username"
// // //                 className="h-11"
// // //               />
// // //             </div>

// // //             <div className="space-y-2 relative">
// // //               <Label>Password</Label>
// // //               <Input
// // //                 type={showPassword ? "text" : "password"}
// // //                 value={password}
// // //                 onChange={(e) => setPassword(e.target.value)}
// // //                 placeholder={isLogin ? "Enter your password" : "Set a password"}
// // //                 className="h-11 pr-10"
// // //               />
// // //               <button
// // //                 type="button"
// // //                 className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
// // //                 onClick={() => setShowPassword(!showPassword)}
// // //               >
// // //                 {showPassword ? (
// // //                   <EyeOff className="w-5 h-5 mt-4" />
// // //                 ) : (
// // //                   <Eye className="w-5 h-5 mt-4" />
// // //                 )}
// // //               </button>
// // //             </div>

// // //             <Button
// // //               type="submit"
// // //               className="w-full h-11 bg-gradient-to-r from-primary to-red-700 hover:opacity-90 transition-opacity shadow-lg text-lg font-semibold"
// // //             >
// // //               {isLogin ? "Login" : "Register"}
// // //             </Button>

// // //             <div className="text-center pt-3">
// // //               {isLogin ? (
// // //                 <p className="text-sm">
// // //                   Want to create a new account?{" "}
// // //                   <span
// // //                     className="text-primary font-semibold cursor-pointer"
// // //                     onClick={() => setIsLogin(false)}
// // //                   >
// // //                     Register
// // //                   </span>
// // //                 </p>
// // //               ) : (
// // //                 <p className="text-sm">
// // //                   Already registered?{" "}
// // //                   <span
// // //                     className={`font-semibold cursor-pointer ${
// // //                       hasRegistered
// // //                         ? "text-primary"
// // //                         : "text-gray-400 cursor-not-allowed"
// // //                     }`}
// // //                     onClick={() => {
// // //                       if (!hasRegistered) {
// // //                         toast.error("Register first to enable login");
// // //                         return;
// // //                       }
// // //                       setIsLogin(true);
// // //                     }}
// // //                   >
// // //                     Login
// // //                   </span>
// // //                 </p>
// // //               )}
// // //             </div>
// // //           </form>
// // //         </CardContent>
// // //       </Card>
// // //     </div>
// // //   );
// // // };

// // // export default Login;





// "use client";

// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";
// import { toast } from "sonner";
// import { Film, Eye, EyeOff } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";
// import { backend_url } from "@/config";

// const Login = () => {
//   const backend = backend_url.replace("https://", "http://");
//   const navigate = useNavigate();

//   // ✅ optional username for agency users
//   const [username, setUsername] = useState("");

//   // ✅ old style password-only login field
//   const [password, setPassword] = useState("");
//   const [showPassword, setShowPassword] = useState(false);

//   const handleLogin = async (e: React.FormEvent) => {
//     e.preventDefault();

//     if (!password.trim()) {
//       toast.error("Please enter a password");
//       return;
//     }

//     // ✅ OLD local admin passwords still work
//     const localPasswords = ["keerthi", "rangan", "kathis"];
//     if (!username.trim() && localPasswords.includes(password.toLowerCase())) {
//       sessionStorage.setItem("isLoggedIn", "true");
//       sessionStorage.setItem("role", "admin");
//       localStorage.setItem("isLoggedIn", "true");
//       localStorage.setItem("role", "admin");

//       // ✅ admin should see all, so clear permissions
//       localStorage.removeItem("permissions");
//       sessionStorage.removeItem("permissions");

//       toast.success("Login successful!");
//       navigate("/dashboard", { replace: true });
//       return;
//     }

//     try {
//       // ✅ NEW agency/admin login (username + password)
//       if (username.trim()) {
//         const res = await axios.post(`${backend}/adminAuth/login`, {
//           username,
//           password,
//         });

//         if (res.data.success) {
//           const role = (res.data.role || "agency").toLowerCase();

//           sessionStorage.setItem("isLoggedIn", "true");
//           localStorage.setItem("isLoggedIn", "true");

//           sessionStorage.setItem("role", role);
//           localStorage.setItem("role", role);

//           localStorage.setItem("id", res.data.userId);
//           localStorage.setItem("username", res.data.username);
//           localStorage.setItem("email", res.data.email || "");

//           // ✅ normalize + store permissions correctly
//           const perms = (res.data.permissions || []).map((p: string) =>
//             p.toLowerCase()
//           );

//           localStorage.setItem("permissions", JSON.stringify(perms));
//           sessionStorage.setItem("permissions", JSON.stringify(perms));

//           toast.success(res.data.message || "Login successful");

//           navigate("/dashboard", { replace: true });
//           return;
//         }

//         toast.error(res.data.message || "Login failed");
//         return;
//       }

//       // ✅ OLD password-only backend login
//       const res = await axios.post(`${backend}/auth/logins`, { password });

//       if (res.data.success) {
//         const role = (res.data.role || "admin").toLowerCase();

//         sessionStorage.setItem("isLoggedIn", "true");
//         sessionStorage.setItem("role", role);
//         localStorage.setItem("isLoggedIn", "true");
//         localStorage.setItem("role", role);

//         // ✅ old login users are admin/scanner, so no permissions needed
//         localStorage.removeItem("permissions");
//         sessionStorage.removeItem("permissions");

//         toast.success(res.data.message);

//         if (role === "admin") navigate("/dashboard", { replace: true });
//         else if (role === "scanner") navigate("/scanner", { replace: true });
//         else navigate("/dashboard", { replace: true });
//       } else {
//         toast.error(res.data.message);
//       }
//     } catch (err: any) {
//       console.error("Login error:", err);
//       toast.error(err.response?.data?.message || "Login error");
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-secondary to-background p-4">
//       <Card className="w-full max-w-md shadow-2xl border-2">
//         <CardHeader className="space-y-3 text-center">
//           <div className="mx-auto p-3 bg-gradient-to-br from-primary to-red-700 rounded-2xl shadow-lg w-fit">
//             <Film className="h-10 w-10 text-primary-foreground" />
//           </div>

//           <CardTitle className="text-3xl font-bold bg-gradient-to-r from-primary to-red-700 bg-clip-text text-transparent">
//             Tamil Film Sweden
//           </CardTitle>

//           <CardDescription className="text-base">
//             Admin / Agency Login
//           </CardDescription>
//         </CardHeader>

//         <CardContent>
//           <form onSubmit={handleLogin} className="space-y-4">
//             {/* ✅ optional username */}
//             <div className="space-y-2">
//               <Label htmlFor="username">Username (only for agency)</Label>
//               <Input
//                 id="username"
//                 type="text"
//                 placeholder="Leave empty for Admin old login"
//                 value={username}
//                 onChange={(e) => setUsername(e.target.value)}
//                 className="h-11"
//               />
//             </div>

//             {/* ✅ old password field */}
//             <div className="space-y-2 relative">
//               <Label htmlFor="password">Password</Label>
//               <div className="relative">
//                 <Input
//                   id="password"
//                   type={showPassword ? "text" : "password"}
//                   placeholder="Enter Admin / Scanner / Agency password"
//                   value={password}
//                   onChange={(e) => setPassword(e.target.value)}
//                   className="h-11 pr-10"
//                 />
//                 <button
//                   type="button"
//                   onClick={() => setShowPassword(!showPassword)}
//                   className="absolute inset-y-0 right-3 flex items-center text-gray-500 hover:text-gray-700"
//                 >
//                   {showPassword ? (
//                     <Eye className="h-5 w-5" />
//                   ) : (
//                     <EyeOff className="h-5 w-5" />
//                   )}
//                 </button>
//               </div>
//             </div>

//             <Button
//               type="submit"
//               className="w-full h-11 bg-gradient-to-r from-primary to-red-700 hover:opacity-90 transition-opacity shadow-lg text-lg font-semibold"
//             >
//               Login
//             </Button>
//           </form>
//         </CardContent>
//       </Card>
//     </div>
//   );
// };

// export default Login;



"use client";

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "sonner";
import { Film, Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { backend_url } from "@/config";

const Login = () => {
  const backend = backend_url;
  const navigate = useNavigate();

  // ✅ DEFAULT username for admin users
  const [username, setUsername] = useState("admin");

  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!password.trim()) {
      toast.error("Please enter a password");
      return;
    }

    // ✅ legacy local admin passwords still work ONLY if username is empty
    const localPasswords = ["keerthi", "rangan", "kathis"];
    if (!username.trim() && localPasswords.includes(password.toLowerCase())) {
      sessionStorage.setItem("isLoggedIn", "true");
      sessionStorage.setItem("role", "admin");
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("role", "admin");

      localStorage.removeItem("permissions");
      sessionStorage.removeItem("permissions");

      toast.success("Admin login successful!");
      navigate("/dashboard", { replace: true });
      return;
    }

    try {
      // ✅ DB login for admin + agency
      if (username.trim()) {
        const res = await axios.post(`${backend}/adminAuth/login`, {
          username: username.trim(),
          password: password.trim(),
        });

        if (res.data.success) {
          const role = (res.data.role || "agency").toLowerCase();

          sessionStorage.setItem("isLoggedIn", "true");
          localStorage.setItem("isLoggedIn", "true");
          sessionStorage.setItem("role", role);
          localStorage.setItem("role", role);

          localStorage.setItem("id", res.data.userId);
          localStorage.setItem("username", res.data.username);
          localStorage.setItem("email", res.data.email || "");
          sessionStorage.setItem("username", res.data.username);
          sessionStorage.setItem("email", res.data.email || "");

          let perms: string[] = [];
          if (role === "admin") {
            perms = ["movie", "revenue", "scanner"]; // ✅ admin full access
          } else {
            perms = (res.data.permissions || []).map((p: string) =>
              p.toLowerCase()
            );
          }

          localStorage.setItem("permissions", JSON.stringify(perms));
          sessionStorage.setItem("permissions", JSON.stringify(perms));

          toast.success(res.data.message || "Login successful");
          navigate("/dashboard", { replace: true });
          return;
        }

        toast.error(res.data.message || "Login failed");
        return;
      }

      // ✅ fallback to old password-only backend login
      const res = await axios.post(`${backend}/auth/logins`, {
        password: password.trim(),
      });

      if (res.data.success) {
        const role = (res.data.role || "admin").toLowerCase();

        sessionStorage.setItem("isLoggedIn", "true");
        sessionStorage.setItem("role", role);
        localStorage.setItem("isLoggedIn", "true");
        localStorage.setItem("role", role);

        localStorage.removeItem("permissions");
        sessionStorage.removeItem("permissions");

        toast.success(res.data.message);

        if (role === "admin") navigate("/dashboard", { replace: true });
        else if (role === "scanner") navigate("/scanner", { replace: true });
        else navigate("/dashboard", { replace: true });
      } else {
        toast.error(res.data.message);
      }
    } catch (err: any) {
      console.error("Login error:", err);
      toast.error(err?.response?.data?.message || "Login error");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-secondary to-background p-4">
      <Card className="w-full max-w-md shadow-2xl border-2">
        <CardHeader className="space-y-3 text-center">
          <div className="mx-auto p-3 bg-gradient-to-br from-primary to-red-700 rounded-2xl shadow-lg w-fit">
            <Film className="h-10 w-10 text-primary-foreground" />
          </div>

          <CardTitle className="text-3xl font-bold bg-gradient-to-r from-primary to-red-700 bg-clip-text text-transparent">
            Tamil Film Sweden
          </CardTitle>

          <CardDescription className="text-base">
            For Login
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleLogin} className="space-y-4">
            {/* ✅ Username default admin */}
            <div className="space-y-2">
              <Label htmlFor="username">Username</Label>
              <Input
                id="username"
                type="text"
                placeholder="admin"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="h-11"
              />
              {/* <p className="text-xs text-gray-500">
                Leave empty only for old admin/scanner password login
              </p> */}
            </div>

            {/* ✅ Password */}
            <div className="space-y-2 relative">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter password (default admin admin)"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-11 pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-3 flex items-center text-gray-500 hover:text-gray-700"
                >
                  {showPassword ? (
                    <Eye className="h-5 w-5" />
                  ) : (
                    <EyeOff className="h-5 w-5" />
                  )}
                </button>
              </div>
            </div>

            <Button
              type="submit"
              className="w-full h-11 bg-gradient-to-r from-primary to-red-700 hover:opacity-90 transition-opacity shadow-lg text-lg font-semibold"
            >
              Login
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default Login;
