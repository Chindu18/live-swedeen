// "use client";

// import { BrowserRouter, Routes, Route, Navigate, Outlet } from "react-router-dom";
// import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
// import { TooltipProvider } from "@/components/ui/tooltip";
// import { Toaster } from "@/components/ui/toaster";
// import { Toaster as Sonner } from "@/components/ui/sonner";

// import Navbar from "@/components/Navbar";

// import Login from "./pages/Login";
// import Dashboard from "./pages/Dashboard";
// import Movies from "./pages/Movies";
// import Revenue from "./pages/Revenue";
// import Scanner from "./pages/Scanner";
// import Contact from "./pages/Contact";
// import SnacksPicker from "./components/Snacks/SnacksPicker";
// import SnackRevenew from "./components/Snacks/SnackRevenew";
// import SnacksCollector from "./components/addcollectors/SnacksCollector";
// import CampaignToggle from "./components/campaignmail/CampaignToggle";
// import Snacksdistrubute from "./components/Snacks/Snacksdistrubute";
// import Manage from "./pages/Manage";

// import ProtectedRoute from "./components/ProtectedRoute";
// import PermissionRoute from "./components/PermissionRoute";
// import PasswordSection from "./pages/PasswordSection";
// import Collector from "./pages/Collector";

// const queryClient = new QueryClient();

// // Layout for protected pages (Navbar + children routes)
// const ProtectedLayout = () => (
//   <div>
//     <Navbar />
//     <div className="p-4">
//       <Outlet />
//     </div>
//   </div>
// );

// const App = () => {
//   return (
//     <QueryClientProvider client={queryClient}>
//       <TooltipProvider>
//         <Toaster />
//         <Sonner />

//         <BrowserRouter>
//           <Routes>
//             {/* Public */}
//             <Route path="/" element={<Login />} />

//             {/* All protected routes live here */}
//             <Route
//               element={
//                 <ProtectedRoute allowedRoles={["admin", "agency", "scanner"]}>
//                   <ProtectedLayout />
//                 </ProtectedRoute>
//               }
//             >
//               {/* Everyone logged-in can see dashboard */}
//               <Route path="/dashboard" element={<Dashboard />} />

//               {/* Permission-based pages (admin always allowed inside PermissionRoute) */}
//               <Route
//                 path="/movies"
//                 element={
//                   <PermissionRoute allow={["movie"]}>
//                     <Movies />
//                   </PermissionRoute>
//                 }
//               />

//               <Route
//                 path="/revenue"
//                 element={
//                   <PermissionRoute allow={["revenue"]}>
//                     <Revenue />
//                   </PermissionRoute>
//                 }
//               />

//               <Route
//                 path="/scanner"
//                 element={
//                   <PermissionRoute allow={["scanner"]}>
//                     <Scanner />
//                   </PermissionRoute>
//                 }
//               />

//               {/* Admin-only pages */}
//               <Route
//                 path="/snacks"
//                 element={
//                   <ProtectedRoute allowedRoles={["admin"]}>
//                     <SnacksPicker />
//                   </ProtectedRoute>
//                 }
//               />

//               <Route
//                 path="/snacksrevenue"
//                 element={
//                   <ProtectedRoute allowedRoles={["admin"]}>
//                     <SnackRevenew />
//                   </ProtectedRoute>
//                 }
//               />
//               <Route
//                 path="/collectors"
//                 element={
//                   <ProtectedRoute allowedRoles={["admin"]}>
//                     <Collector/>
//                   </ProtectedRoute>
//                 }
//               />

//               <Route
//                 path="/snackscollectorrevenue"
//                 element={
//                   <ProtectedRoute allowedRoles={["admin"]}>
//                     <SnacksCollector />
//                   </ProtectedRoute>
//                 }
//               />

//               <Route
//                 path="/advertisement"
//                 element={
//                   <ProtectedRoute allowedRoles={["admin"]}>
//                     <Contact />
//                   </ProtectedRoute>
//                 }
//               />

//               <Route
//                 path="/campaign"
//                 element={
//                   <ProtectedRoute allowedRoles={["admin"]}>
//                     <CampaignToggle />
//                   </ProtectedRoute>
//                 }
//               />

//               <Route
//                 path="/snack-distribute"
//                 element={
//                   <ProtectedRoute allowedRoles={["admin"]}>
//                     <Snacksdistrubute />
//                   </ProtectedRoute>
//                 }
//               />

//               {/* Manage only admin */}
//               <Route
//                 path="/manage"
//                 element={
//                   <ProtectedRoute allowedRoles={["admin"]}>
//                     <Manage />
//                   </ProtectedRoute>
//                 }
//               />
//             </Route>
//             <Route
//   path="/password"
//   element={
//     <ProtectedRoute allowedRoles={["admin", "agency", "scanner"]}>
//       <PasswordSection/>
//     </ProtectedRoute>
//   }
// />

//             {/* Fallback */}
//             <Route path="*" element={<Navigate to="/" replace />} />
//           </Routes>
//         </BrowserRouter>
//       </TooltipProvider>
//     </QueryClientProvider>
//   );
// };

// export default App;



"use client";

import { BrowserRouter, Routes, Route, Navigate, Outlet } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Suspense, lazy } from "react";

import Navbar from "@/components/Navbar";
import Login from "./pages/Login";

// Lazy load all page components
const Dashboard = lazy(() => import("./pages/Dashboard"));
const Movies = lazy(() => import("./pages/Movies"));
const Revenue = lazy(() => import("./pages/Revenue"));
const Scanner = lazy(() => import("./pages/Scanner"));
const Contact = lazy(() => import("./pages/Contact"));
const SnacksPicker = lazy(() => import("./components/Snacks/SnacksPicker"));
const SnackRevenew = lazy(() => import("./components/Snacks/SnackRevenew"));
const SnacksCollector = lazy(() => import("./components/addcollectors/SnacksCollector"));
const CampaignToggle = lazy(() => import("./components/campaignmail/CampaignToggle"));
const Snacksdistrubute = lazy(() => import("./components/Snacks/Snacksdistrubute"));
const Manage = lazy(() => import("./pages/Manage"));
const PasswordSection = lazy(() => import("./pages/PasswordSection"));
const Collector = lazy(() => import("./pages/Collector"));

const ProtectedRoute = lazy(() => import("./components/ProtectedRoute"));
const PermissionRoute = lazy(() => import("./components/PermissionRoute"));

const queryClient = new QueryClient();

// Loading fallback component
const LoadingFallback = () => (
  <div className="min-h-screen flex items-center justify-center">
    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
  </div>
);

// Layout for protected pages (Navbar + children routes)
const ProtectedLayout = () => (
  <div>
    <Navbar />
    <div className="p-4">
      <Suspense fallback={<LoadingFallback />}>
        <Outlet />
      </Suspense>
    </div>
  </div>
);

// Main App component
const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        
        <BrowserRouter>
          <Suspense fallback={<LoadingFallback />}>
            <Routes>
              {/* Public - Login doesn't need suspense since it's not lazy loaded */}
              <Route path="/" element={<Login />} />

              {/* All protected routes live here */}
              <Route
                element={
                  <ProtectedRoute allowedRoles={["admin", "agency", "scanner"]}>
                    <ProtectedLayout />
                  </ProtectedRoute>
                }
              >
                {/* Everyone logged-in can see dashboard */}
                <Route 
                  path="/dashboard" 
                  element={
                    <Suspense fallback={<LoadingFallback />}>
                      <Dashboard />
                    </Suspense>
                  } 
                />

                {/* Permission-based pages (admin always allowed inside PermissionRoute) */}
                <Route
                  path="/movies"
                  element={
                    <Suspense fallback={<LoadingFallback />}>
                      <PermissionRoute allow={["movie"]}>
                        <Movies />
                      </PermissionRoute>
                    </Suspense>
                  }
                />

                <Route
                  path="/revenue"
                  element={
                    <Suspense fallback={<LoadingFallback />}>
                      <PermissionRoute allow={["revenue"]}>
                        <Revenue />
                      </PermissionRoute>
                    </Suspense>
                  }
                />

                <Route
                  path="/scanner"
                  element={
                    <Suspense fallback={<LoadingFallback />}>
                      <PermissionRoute allow={["scanner"]}>
                        <Scanner />
                      </PermissionRoute>
                    </Suspense>
                  }
                />

                {/* Admin-only pages */}
                <Route
                  path="/snacks"
                  element={
                    <Suspense fallback={<LoadingFallback />}>
                      <ProtectedRoute allowedRoles={["admin"]}>
                        <SnacksPicker />
                      </ProtectedRoute>
                    </Suspense>
                  }
                />

                <Route
                  path="/snacksrevenue"
                  element={
                    <Suspense fallback={<LoadingFallback />}>
                      <ProtectedRoute allowedRoles={["admin"]}>
                        <SnackRevenew />
                      </ProtectedRoute>
                    </Suspense>
                  }
                />
                
                <Route
                  path="/collectors"
                  element={
                    <Suspense fallback={<LoadingFallback />}>
                      <ProtectedRoute allowedRoles={["admin"]}>
                        <Collector />
                      </ProtectedRoute>
                    </Suspense>
                  }
                />

                <Route
                  path="/snackscollectorrevenue"
                  element={
                    <Suspense fallback={<LoadingFallback />}>
                      <ProtectedRoute allowedRoles={["admin"]}>
                        <SnacksCollector />
                      </ProtectedRoute>
                    </Suspense>
                  }
                />

                <Route
                  path="/advertisement"
                  element={
                    <Suspense fallback={<LoadingFallback />}>
                      <ProtectedRoute allowedRoles={["admin"]}>
                        <Contact />
                      </ProtectedRoute>
                    </Suspense>
                  }
                />

                <Route
                  path="/campaign"
                  element={
                    <Suspense fallback={<LoadingFallback />}>
                      <ProtectedRoute allowedRoles={["admin"]}>
                        <CampaignToggle />
                      </ProtectedRoute>
                    </Suspense>
                  }
                />

                <Route
                  path="/snack-distribute"
                  element={
                    <Suspense fallback={<LoadingFallback />}>
                      <ProtectedRoute allowedRoles={["admin"]}>
                        <Snacksdistrubute />
                      </ProtectedRoute>
                    </Suspense>
                  }
                />

                {/* Manage only admin */}
                <Route
                  path="/manage"
                  element={
                    <Suspense fallback={<LoadingFallback />}>
                      <ProtectedRoute allowedRoles={["admin"]}>
                        <Manage />
                      </ProtectedRoute>
                    </Suspense>
                  }
                />
              </Route>
              
              <Route
                path="/password"
                element={
                  <Suspense fallback={<LoadingFallback />}>
                    <ProtectedRoute allowedRoles={["admin", "agency", "scanner"]}>
                      <PasswordSection />
                    </ProtectedRoute>
                  </Suspense>
                }
              />

              {/* Fallback */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;