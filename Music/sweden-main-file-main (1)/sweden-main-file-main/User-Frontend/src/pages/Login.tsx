// "use client";

// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";
// import { toast } from "sonner";
// import { Eye, EyeOff, Mail, Film } from "lucide-react";
// import { signInWithPopup } from "firebase/auth";
// import { auth, googleProvider } from "../firebaseConfig";
// import { backend_url } from "@/config";

// import {
//   Card,
//   CardHeader,
//   CardTitle,
//   CardDescription,
//   CardContent,
// } from "@/components/ui/card";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { Button } from "@/components/ui/button";

// const LoginRegister: React.FC = () => {
//   const navigate = useNavigate();
//   const [isRegister, setIsRegister] = useState(false);
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [fullName, setFullName] = useState("");
//   const [showPassword, setShowPassword] = useState(false);

//   const backendEmailURL = `${backend_url}/api/authemail`;
//   const backendGoogleURL = `${backend_url}/api/account/google-login`;

//   // ✅ Normal Email / Password Register & Login
//   const handleAuth = async (e: React.FormEvent) => {
//     e.preventDefault();

//     if (!email || !password) {
//       toast.error("Please fill in all fields");
//       return;
//     }

//     try {
//       let res;
//       if (isRegister) {
//         res = await axios.post(`${backendEmailURL}/email-register`, {
//           fullName: fullName || email.split("@")[0],
//           email,
//           password,
//         });
//         toast.success("Registered successfully!");
//       } else {
//         res = await axios.post(`${backendEmailURL}/email-login`, {
//           email,
//           password,
//         });
//         toast.success("Login successful!");
//       }

//       localStorage.setItem("user", JSON.stringify(res.data.user));
//       localStorage.setItem("jwt", res.data.token);
//       navigate("/", { replace: true });
//     } catch (err: any) {
//       console.error("❌ Auth error:", err);
//       toast.error(err.response?.data?.error || "Something went wrong");
//     }
//   };

//   // ✅ Google Login via Firebase
//   const handleGoogleLogin = async () => {
//     try {
//       console.log("Google login triggered");
//       const result = await signInWithPopup(auth, googleProvider);
//       const token = await result.user.getIdToken();

//       const res = await axios.post(backendGoogleURL, { token });

//       toast.success(`Welcome ${result.user.displayName}`);

//       localStorage.setItem("user", JSON.stringify(res.data.account));
//       localStorage.setItem("jwt", res.data.token);

//       navigate("/", { replace: true });
//     } catch (err: any) {
//       console.error("❌ Google login error:", err);
//       toast.error(err.response?.data?.error || "Google sign-in failed");
//     }
//   };

//   return (
//     <div className="flex items-center justify-center h-[90vh] bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white p-4">
//       <Card className="w-full max-w-md border border-gray-700 shadow-2xl bg-gray-850">
//         <CardHeader className="text-center space-y-2">
//           <div className="mx-auto p-3 bg-gradient-to-br from-primary to-red-700 rounded-2xl shadow-lg w-fit">
//             <Film className="h-10 w-10 text-primary-foreground" />
//           </div>
//           <CardTitle className="text-3xl font-bold bg-gradient-to-r from-primary to-red-700 bg-clip-text text-transparent">
//             Tamil Film Sweden
//           </CardTitle>
//           <CardDescription className="text-gray-300">
//             {isRegister ? "Create an Account" : "Login to Continue"}
//           </CardDescription>
//         </CardHeader>

//         <CardContent>
//           <form onSubmit={handleAuth} className="space-y-4">
//             {isRegister && (
//               <div>
//                 <Label>Full Name</Label>
//                 <Input
//                   type="text"
//                   placeholder="Enter your name"
//                   value={fullName}
//                   onChange={(e) => setFullName(e.target.value)}
//                   className="text-black"
//                 />
//               </div>
//             )}

//             <div>
//               <Label>Email</Label>
//               <div className="relative">
//                 <Input
//                   type="email"
//                   placeholder="Enter your email"
//                   value={email}
//                   onChange={(e) => setEmail(e.target.value)}
//                   className="text-black pr-10"
//                 />
//                 <Mail className="absolute right-3 top-3 text-gray-500 h-5 w-5" />
//               </div>
//             </div>

//             <div>
//               <Label>Password</Label>
//               <div className="relative">
//                 <Input
//                   type={showPassword ? "text" : "password"}
//                   placeholder="Enter your password"
//                   value={password}
//                   onChange={(e) => setPassword(e.target.value)}
//                   className="text-black pr-10"
//                 />
//                 <button
//                   type="button"
//                   onClick={() => setShowPassword(!showPassword)}
//                   className="absolute right-3 top-3 text-gray-500"
//                 >
//                   {showPassword ? (
//                     <EyeOff className="w-5 h-5" />
//                   ) : (
//                     <Eye className="w-5 h-5" />
//                   )}
//                 </button>
//               </div>
//             </div>

//             <Button
//               type="submit"
//               className="w-full bg-gradient-to-r from-primary to-red-700 text-white font-semibold py-2 rounded-md shadow-md hover:opacity-90 transition"
//             >
//               {isRegister ? "Register" : "Login"}
//             </Button>

//             {/* Separator */}
//             <div className="flex items-center my-4">
//               <div className="flex-1 h-px bg-gray-500"></div>
//               <span className="px-2 text-gray-400 text-sm">or</span>
//               <div className="flex-1 h-px bg-gray-500"></div>
//             </div>

//             {/* Google Login */}
//             <Button
//               type="button"
//               onClick={handleGoogleLogin}
//               className="w-full bg-white text-gray-800 hover:bg-gray-200 shadow-lg border flex items-center justify-center gap-2 font-semibold"
//             >
//               <img
//                 src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
//                 alt="Google"
//                 className="w-5 h-5"
//               />
//               Sign in with Google
//             </Button>

//             <p className="mt-4 text-center text-sm text-gray-300">
//               {isRegister ? "Already have an account?" : "Don’t have an account?"}{" "}
//               <span
//                 className="text-primary cursor-pointer font-semibold"
//                 onClick={() => setIsRegister(!isRegister)}
//               >
//                 {isRegister ? "Login" : "Register"}
//               </span>
//             </p>
//           </form>
//         </CardContent>
//       </Card>
//     </div>
//   );
// };

// export default LoginRegister;


"use client";

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "sonner";
import { Eye, EyeOff, Mail, Film } from "lucide-react";
import { signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "../firebaseConfig";
import { backend_url } from "@/config";

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

const LoginRegister: React.FC = () => {
  const navigate = useNavigate();
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const backendEmailURL = `${backend_url}/api/authemail`;
  const backendGoogleURL = `${backend_url}/api/account/google-login`;

  // ✅ Normal Email / Password Register & Login
 const handleAuth = async (e: React.FormEvent) => {
  e.preventDefault();

  if (!email || !password) {
    toast.error("Please fill in all fields");
    return;
  }

  try {
    let res;

    if (isRegister) {
      res = await axios.post(`${backendEmailURL}/email-register`, {
        fullName: fullName || email.split("@")[0],
        email,
        password,
      });
    } else {
      res = await axios.post(`${backendEmailURL}/email-login`, {
        email,
        password,
      });
    }

    // ✅ Check backend response
    if (res.data.success) {
      toast.success(`✅ ${res.data.message}`);

      localStorage.setItem("user", JSON.stringify(res.data.user));
      localStorage.setItem("jwt", res.data.token);

      window.dispatchEvent(new Event("userChange"));
      navigate("/", { replace: true });
    } else {
      toast.error(`❌ ${res.data.message}`);
    }

  } catch (err: any) {
    console.error("❌ Auth error:", err);
    toast.error(err.response?.data?.message || "Something went wrong");
  }
};



  // ✅ Google Login via Firebase
const handleGoogleLogin = async () => {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    const token = await result.user.getIdToken();

    const res = await axios.post(backendGoogleURL, { token });

    if (res.data.success) {
      toast.success(`✅ ${res.data.message}`);

      localStorage.setItem("user", JSON.stringify(res.data.account));
      localStorage.setItem("jwt", res.data.token);

      window.dispatchEvent(new Event("userChange"));
      navigate("/", { replace: true });
    } else {
    }
     toast.success(`✅ login successfull`);
  } catch (err: any) {
    console.error("❌ Google login error:", err);
    toast.error(err.response?.data?.message || "Google login failed");
  }
};




  return (
    <div className="flex items-center justify-center min-h-screen bg-[#f3f4f6] p-4">
      <Card className="w-full max-w-md border border-gray-200 shadow-xl bg-white rounded-2xl">
        <CardHeader className="text-center space-y-2 pt-8">
          <div className="mx-auto p-4 bg-gradient-to-br from-red-500 to-red-700 rounded-2xl shadow-md w-fit">
            <Film className="h-10 w-10 text-white" />
          </div>
          <CardTitle className="text-3xl font-bold text-red-600">
            Tamil Film Sweden
          </CardTitle>
          <CardDescription className="text-gray-500">
            {isRegister ? "Create an Account" : "Login to Continue"}
          </CardDescription>
        </CardHeader>

        <CardContent className="pt-4 pb-8">
          <form onSubmit={handleAuth} className="space-y-4">
            {isRegister && (
              <div>
                <Label className="text-gray-900">Full Name</Label>
                <Input
                  type="text"
                  placeholder="Enter your name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="bg-white text-gray-900 border border-gray-200 h-12 rounded-xl focus-visible:ring-red-500"
                />
              </div>
            )}

            <div>
              <Label className="text-gray-900">Email</Label>
              <div className="relative">
                <Input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-white text-gray-900 border border-gray-200 h-12 rounded-xl pr-10 focus-visible:ring-red-500"
                />
                <Mail className="absolute right-3 top-3.5 text-gray-400 h-5 w-5" />
              </div>
            </div>

            <div>
              <Label className="text-gray-900">Password</Label>
              <div className="relative">
                <Input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="bg-white text-gray-900 border border-gray-200 h-12 rounded-xl pr-10 focus-visible:ring-red-500"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3.5 text-gray-400"
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>

            <Button
              type="submit"
              className="w-full h-12 bg-gradient-to-r from-red-500 to-red-700 text-white font-semibold rounded-xl shadow-md hover:opacity-95 transition"
            >
              {isRegister ? "Register" : "Login"}
            </Button>

            {/* Separator */}
            <div className="flex items-center my-4">
              <div className="flex-1 h-px bg-gray-200"></div>
              <span className="px-2 text-gray-400 text-sm">or</span>
              <div className="flex-1 h-px bg-gray-200"></div>
            </div>

            {/* Google Login */}
            <Button
              type="button"
              onClick={handleGoogleLogin}
              className="w-full h-12 bg-white text-gray-800 hover:bg-gray-50 shadow border border-gray-200 flex items-center justify-center gap-2 font-semibold rounded-xl"
            >
              <img
                src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
                alt="Google"
                className="w-5 h-5"
              />
              Sign in with Google
            </Button>

            <p className="mt-4 text-center text-sm text-gray-600">
              {isRegister ? "Already have an account?" : "Don’t have an account?"}{" "}
              <span
                className="text-red-600 cursor-pointer font-semibold"
                onClick={() => setIsRegister(!isRegister)}
              >
                {isRegister ? "Login" : "Register"}
              </span>
            </p>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default LoginRegister;