// "use client";

// import { useState, useEffect } from "react";
// import { X, ArrowLeft, Users, TrendingUp, Clock, BookOpen } from "lucide-react";
// import { Card, CardContent } from "@/components/ui/card";
// import axios from "axios";
// import { backend_url } from "@/config";

// /** ------------ types ------------ */
// type RevBlock = { paid: number; pending: number; total: number };
// type RevenueMovieBlock = {
//   collectors: Record<string, RevBlock>;
//   totals: { paid: number; pending: number; total: number };
// };

// const Revenue = () => {
//   const backendurl = backend_url;

//   const [movies, setMovies] = useState<any[]>([]);
//   const [revenueData, setRevenueData] = useState<Record<string, RevenueMovieBlock>>({});
//   const [overallCollectors, setOverallCollectors] = useState<Record<string, RevBlock>>({});
//   const [statsData, setStatsData] = useState<Record<string, any>>({});
//   const [totalShowsData, setTotalShowsData] = useState<Record<string, number>>({});

//   const [modalMovie, setModalMovie] = useState<any>(null);
//   const [flipped, setFlipped] = useState<Record<string, boolean>>({});
//   const [selectedCollector, setSelectedCollector] = useState("all");
//   const [collectorList, setCollectorList] = useState<string[]>([]);

//   /** ------------ utils ------------ */
//   const formatTime = (timeString: string) => {
//     const [hour, minute] = (timeString || "").split(":");
//     const date = new Date();
//     date.setHours(Number(hour), Number(minute));
//     return date.toLocaleTimeString(undefined, {
//       hour: "numeric",
//       minute: "2-digit",
//     });
//   };

//   const formatDate = (dateString: string) => {
//     const options: Intl.DateTimeFormatOptions = {
//       weekday: "short",
//       day: "numeric",
//       month: "short",
//     };
//     return new Date(dateString).toLocaleDateString(undefined, options);
//   };

//   const getPosterSrc = (poster: any) =>
//     poster instanceof File ? URL.createObjectURL(poster) : poster;

//   const toggleFlip = (id: string) =>
//     setFlipped((f) => ({ ...f, [id]: !f[id] }));

//   const currency = (n: number) =>
//     new Intl.NumberFormat(undefined, {
//       style: "currency",
//       currency: "SEK",
//       maximumFractionDigits: 0,
//     }).format(n || 0);

//   /** ------------ normalize key ------------ */
//   // admin + online = "online"
//   // videospeed variants = "videoSpeed"
//   const normalizeCollectorKey = (name: string) => {
//     const n = (name || "").trim();
//     const lower = n.toLowerCase();

//     if (!n) return "unknown";
//     if (lower === "admin" || lower === "online") return "online";
//     if (lower === "videospeed" || lower === "video speed") return "videoSpeed";
//     return n;
//   };

//   /** ------------ collector resolver based on status ------------ */
//   // ✅ pending => ticketType
//   // ✅ paid => collectorType
//   const getCollectorFromBooking = (b: any, status: "paid" | "pending") => {
//     if (status === "pending") {
//       const t = (b.ticketType || "").toLowerCase();
//       if (t === "online") return "online";
//       if (t === "videospeed" || t === "video speed") return "videoSpeed";
//       return normalizeCollectorKey(b.collectorChangedFrom || t || "unknown");
//     }

//     const p = (b.collectorType || "").trim();
//     if (!p) return "unknown";
//     return normalizeCollectorKey(p);
//   };

//   /** ------------ build revenue from bookings ------------ */
//   const buildRevenueFromBookings = (pending: any[], paid: any[]) => {
//     const collectors: Record<string, RevBlock> = {};

//     // PAID -> collectorType
//     for (const b of paid) {
//       const key = getCollectorFromBooking(b, "paid");
//       if (!collectors[key]) collectors[key] = { paid: 0, pending: 0, total: 0 };

//       const amt = b.totalAmount || 0;
//       collectors[key].paid += amt;
//       collectors[key].total += amt;
//     }

//     // PENDING -> ticketType
//     for (const b of pending) {
//       const key = getCollectorFromBooking(b, "pending");
//       if (!collectors[key]) collectors[key] = { paid: 0, pending: 0, total: 0 };

//       const amt = b.totalAmount || 0;
//       collectors[key].pending += amt;
//       collectors[key].total += amt;
//     }

//     let totalPaid = 0;
//     let totalPending = 0;
//     Object.values(collectors).forEach((c) => {
//       totalPaid += c.paid;
//       totalPending += c.pending;
//     });

//     return {
//       collectors,
//       totals: {
//         paid: totalPaid,
//         pending: totalPending,
//         total: totalPaid + totalPending,
//       },
//     };
//   };

//   /** ------------ dashboard APIs ------------ */
//   const fetchStatsForMovie = async (movieTitle: string) => {
//     try {
//       const res = await axios.get(`${backendurl}/dashboard/stats`, {
//         params: { movieName: movieTitle },
//       });
//       return res.data?.data || null;
//     } catch (err) {
//       console.warn("[fetchStatsForMovie] error", movieTitle, err);
//       return null;
//     }
//   };

//   const fetchTotalShowsForMovie = async (movieTitle: string) => {
//     try {
//       const res = await axios.get(`${backendurl}/dashboard/totalshow`, {
//         params: { movieName: movieTitle },
//       });
//       return res.data?.totalShows || 0;
//     } catch (err) {
//       console.warn("[fetchTotalShowsForMovie] error", movieTitle, err);
//       return 0;
//     }
//   };

//   const fetchBookingsByStatus = async (
//     movieTitle: string,
//     paymentStatus: "paid" | "pending"
//   ) => {
//     try {
//       const res = await axios.get(`${backendurl}/dashboard/pending`, {
//         params: { movieName: movieTitle, paymentStatus },
//       });
//       return res.data?.data || [];
//     } catch (err) {
//       console.warn("[fetchBookingsByStatus] error", movieTitle, paymentStatus, err);
//       return [];
//     }
//   };

//   /** ------------ dynamic collectors list (buttons) ------------ */
//   const fetchCollectorNamesForButtons = async () => {
//     try {
//       const res = await axios.get(`${backendurl}/collectors/getcollectors`);
//       const collectorsData = res.data?.collectors || [];

//       const names = collectorsData
//         .map((c: any) => normalizeCollectorKey(c.name))
//         .filter(Boolean);

//       const uniqueNames = Array.from(new Set(names));

//       const dynamicOthers = uniqueNames.filter((n) => {
//         const lower = n.toLowerCase();
//         return (
//           lower !== "online" &&
//           lower !== "admin" &&
//           lower !== "videospeed" &&
//           lower !== "video speed" &&
//           lower !== "unknown"
//         );
//       });

//       setCollectorList(dynamicOthers);
//       return dynamicOthers;
//     } catch (err) {
//       console.warn("[fetchCollectorNamesForButtons] error", err);
//       setCollectorList([]);
//       return [];
//     }
//   };

//   /** ------------ main fetch ------------ */
//   const fetchMoviesRevenueAndStats = async () => {
//     try {
//       // 1) Movies
//       const moviesRes = await axios.get(`${backendurl}/movie/getmovie`);
//       const moviesData = Array.isArray(moviesRes.data?.data)
//         ? moviesRes.data.data
//         : [];
//       setMovies(moviesData);

//       // 2) Dynamic buttons list
//       const dynamicCollectorNames = await fetchCollectorNamesForButtons();

//       // 3) Revenue per movie from bookings
//       const normalizedRevenue: Record<string, RevenueMovieBlock> = {};
//       const overall: Record<string, RevBlock> = {};

//       await Promise.all(
//         moviesData.map(async (movie: any) => {
//           const title = movie.title;

//           const [pendingBookings, paidBookings] = await Promise.all([
//             fetchBookingsByStatus(title, "pending"),
//             fetchBookingsByStatus(title, "paid"),
//           ]);

//           const block = buildRevenueFromBookings(pendingBookings, paidBookings);
//           normalizedRevenue[title] = block;

//           // merge into overall totals
//           Object.entries(block.collectors).forEach(([k, v]) => {
//             if (!overall[k]) overall[k] = { paid: 0, pending: 0, total: 0 };
//             overall[k].paid += v.paid;
//             overall[k].pending += v.pending;
//             overall[k].total += v.total;
//           });
//         })
//       );

//       // 4) Seed overall collectors so buttons exist even with 0 values
//       if (!overall.online) overall.online = { paid: 0, pending: 0, total: 0 };
//       if (!overall.videoSpeed)
//         overall.videoSpeed = { paid: 0, pending: 0, total: 0 };

//       dynamicCollectorNames.forEach((n) => {
//         if (!overall[n]) overall[n] = { paid: 0, pending: 0, total: 0 };
//       });

//       setRevenueData(normalizedRevenue);
//       setOverallCollectors(overall);

//       // 5) Stats + shows per movie
//       const statsMap: Record<string, any> = {};
//       const showsMap: Record<string, number> = {};

//       await Promise.all(
//         moviesData.map(async (movie: any) => {
//           const [stats, totalShows] = await Promise.all([
//             fetchStatsForMovie(movie.title),
//             fetchTotalShowsForMovie(movie.title),
//           ]);

//           if (stats) statsMap[movie.title] = stats;
//           showsMap[movie.title] = totalShows;
//         })
//       );

//       setStatsData(statsMap);
//       setTotalShowsData(showsMap);
//     } catch (err) {
//       console.error("Error fetching movies/revenue/stats:", err);
//     }
//   };

//   useEffect(() => {
//     fetchMoviesRevenueAndStats();
//   }, []);

//   /** ------------ revenue helpers + filter ------------ */
//   const getRevenueByCollector = (movieTitle: string) => {
//     const movieBlock = revenueData[movieTitle];
//     const collectors = movieBlock?.collectors || {};

//     if (selectedCollector === "all") return collectors;

//     return {
//       [selectedCollector]: collectors[selectedCollector] || {
//         paid: 0,
//         pending: 0,
//         total: 0,
//       },
//     };
//   };

//   const calculateTotals = (movieTitle: string) => {
//     const movieBlock = revenueData[movieTitle];
//     const collectors = getRevenueByCollector(movieTitle);

//     let totalPaid = 0;
//     let totalPending = 0;

//     Object.values(collectors).forEach((r: any) => {
//       totalPaid += r.paid || 0;
//       totalPending += r.pending || 0;
//     });

//     const total =
//       selectedCollector === "all" && movieBlock?.totals
//         ? movieBlock.totals.total
//         : totalPaid + totalPending;

//     return { totalPaid, totalPending, total };
//   };

//   const RatioBar = ({ paid = 0, pending = 0 }: any) => {
//     const total = Math.max(paid + pending, 1);
//     const paidPct = Math.round((paid / total) * 100);

//     return (
//       <div className="w-full overflow-hidden rounded-full border border-slate-200 bg-slate-100">
//         <div className="h-2 bg-emerald-500" style={{ width: `${paidPct}%` }} />
//       </div>
//     );
//   };

//   return (
//     <div className="min-h-screen bg-background p-8">
//       {/* Collector Filter */}
//       <div className="mb-8">
//         <h2 className="mb-4 text-2xl font-bold">Revenue Dashboard</h2>

//         <div className="flex flex-wrap gap-2">
//           {/* ALL */}
//           <button
//             className={`rounded-full px-4 py-2 font-medium transition-colors ${
//               selectedCollector === "all"
//                 ? "bg-blue-600 text-white"
//                 : "bg-gray-100 text-gray-700 hover:bg-gray-200"
//             }`}
//             onClick={() => setSelectedCollector("all")}
//           >
//             All Collectors
//           </button>

//           {/* DEFAULT Online */}
//           <button
//             className={`rounded-full px-4 py-2 font-medium transition-colors ${
//               selectedCollector === "online"
//                 ? "bg-green-600 text-white"
//                 : "bg-gray-100 text-gray-700 hover:bg-gray-200"
//             }`}
//             onClick={() => setSelectedCollector("online")}
//           >
//             Online
//           </button>

//           {/* DEFAULT VideoSpeed */}
//           <button
//             className={`rounded-full px-4 py-2 font-medium transition-colors ${
//               selectedCollector === "videoSpeed"
//                 ? "bg-purple-600 text-white"
//                 : "bg-gray-100 text-gray-700 hover:bg-gray-200"
//             }`}
//             onClick={() => setSelectedCollector("videoSpeed")}
//           >
//             Video Speed
//           </button>

//           {/* DYNAMIC others */}
//           {collectorList.map((c) => (
//             <button
//               key={c}
//               className={`rounded-full px-4 py-2 font-medium transition-colors ${
//                 selectedCollector === c
//                   ? "bg-amber-600 text-white"
//                   : "bg-gray-100 text-gray-700 hover:bg-gray-200"
//               }`}
//               onClick={() => setSelectedCollector(c)}
//             >
//               {c}
//             </button>
//           ))}
//         </div>
//       </div>

//       {/* Movie Cards */}
//       <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
//         {movies.length > 0 ? (
//           [...movies].reverse().map((movie: any) => {
//             const collectors = getRevenueByCollector(movie.title);
//             const { totalPaid, totalPending, total } =
//               calculateTotals(movie.title);
//             const isFlipped = !!flipped[movie._id];

//             const stats = statsData[movie.title] || {};
//             const showsCount = totalShowsData[movie.title] || 0;

//             return (
//               <div key={movie._id} className="[perspective:1000px]">
//                 <div
//                   className={`relative h-full min-h-[380px] w-full transition-transform duration-500 [transform-style:preserve-3d] ${
//                     isFlipped ? "[transform:rotateY(180deg)]" : ""
//                   }`}
//                 >
//                   {/* FRONT */}
//                   <Card
//                     className="absolute inset-0 [backface-visibility:hidden] overflow-hidden cursor-pointer"
//                     onClick={() => toggleFlip(movie._id)}
//                   >
//                     <img
//                       src={getPosterSrc(movie.posters?.[0] || "/placeholder.png")}
//                       alt={movie.title}
//                       className="h-64 w-full object-cover"
//                     />
//                     <CardContent className="flex flex-col gap-2 p-4">
//                       <span className="text-lg font-extrabold leading-tight">
//                         {movie.title}
//                       </span>

//                       <div className="flex items-center justify-between text-sm">
//                         <span className="text-slate-600">
//                           Tap to view revenue
//                         </span>
//                         <span className="text-xs font-semibold text-blue-600">
//                           {selectedCollector === "all"
//                             ? "All Collectors"
//                             : selectedCollector}
//                         </span>
//                       </div>

//                       <div className="mt-2 text-sm flex justify-between">
//                         <span>Total Revenue</span>
//                         <span className="font-bold">{currency(total)}</span>
//                       </div>

//                       <div className="mt-2 grid grid-cols-2 gap-2 text-xs text-slate-700">
//                         <div className="rounded-md bg-slate-50 p-2">
//                           Bookings: <b>{stats.totalBookings || 0}</b>
//                         </div>
//                         <div className="rounded-md bg-slate-50 p-2">
//                           Seats: <b>{stats.totalSeats || 0}</b>
//                         </div>
//                       </div>
//                     </CardContent>
//                   </Card>

//                   {/* BACK */}
//                   <Card className="absolute inset-0 rotate-y-180 [transform:rotateY(180deg)] [backface-visibility:hidden] overflow-hidden">
//                     <CardContent className="flex h-full flex-col p-5">
//                       <button
//                         type="button"
//                         onClick={() => toggleFlip(movie._id)}
//                         className="mb-4 flex w-fit items-center gap-2 rounded-full border border-slate-300 px-4 py-2 font-semibold text-slate-700 transition hover:bg-slate-50"
//                       >
//                         <ArrowLeft size={16} />
//                         Back to Movie
//                       </button>

//                       {/* STATS */}
//                       <div className="mb-4 grid grid-cols-2 gap-2 text-sm">
//                         <div className="rounded-lg border bg-slate-50 p-3 flex gap-2 items-center">
//                           <BookOpen className="h-4 w-4 text-blue-600" />
//                           <div>
//                             <div className="text-xs text-slate-500">
//                               Bookings
//                             </div>
//                             <div className="font-bold">
//                               {stats.totalBookings || 0}
//                             </div>
//                           </div>
//                         </div>
//                         <div className="rounded-lg border bg-slate-50 p-3 flex gap-2 items-center">
//                           <Users className="h-4 w-4 text-indigo-600" />
//                           <div>
//                             <div className="text-xs text-slate-500">Seats</div>
//                             <div className="font-bold">
//                               {stats.totalSeats || 0}
//                             </div>
//                           </div>
//                         </div>
//                         <div className="rounded-lg border bg-slate-50 p-3 flex gap-2 items-center">
//                           <TrendingUp className="h-4 w-4 text-green-600" />
//                           <div>
//                             <div className="text-xs text-slate-500">Paid</div>
//                             <div className="font-bold">
//                               {currency(stats.totalPaidAmount || 0)}
//                             </div>
//                           </div>
//                         </div>
//                         <div className="rounded-lg border bg-slate-50 p-3 flex gap-2 items-center">
//                           <Clock className="h-4 w-4 text-orange-600" />
//                           <div>
//                             <div className="text-xs text-slate-500">
//                               Pending
//                             </div>
//                             <div className="font-bold">
//                               {currency(stats.totalPendingAmount || 0)}
//                             </div>
//                           </div>
//                         </div>
//                         <div className="rounded-lg border bg-slate-50 p-3 col-span-2 flex gap-2 items-center">
//                           <Clock className="h-4 w-4 text-purple-600" />
//                           <div>
//                             <div className="text-xs text-slate-500">
//                               Total Shows
//                             </div>
//                             <div className="font-bold">{showsCount}</div>
//                           </div>
//                         </div>
//                       </div>

//                       {/* REVENUE DETAILS */}
//                       <div className="flex-1">
//                         <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
//                           Revenue Details
//                         </div>
//                         <div className="mb-4 text-xl font-extrabold leading-tight">
//                           {movie.title}
//                         </div>

//                         <div className="mb-6 space-y-4">
//                           {Object.entries(collectors).map(
//                             ([collector, revenue]: any) => {
//                               if (
//                                 (revenue.paid || 0) === 0 &&
//                                 (revenue.pending || 0) === 0
//                               )
//                                 return null;

//                               return (
//                                 <div
//                                   key={collector}
//                                   className="rounded-lg border p-3"
//                                 >
//                                   <div className="mb-2 flex items-center justify-between">
//                                     <span className="font-semibold capitalize">
//                                       {collector === "videoSpeed"
//                                         ? "Video Speed"
//                                         : collector}
//                                     </span>
//                                     <span className="text-sm font-bold">
//                                       {currency(revenue.total)}
//                                     </span>
//                                   </div>

//                                   <div className="grid grid-cols-2 gap-2 text-sm">
//                                     <div className="rounded-lg bg-emerald-50 p-2 text-emerald-800">
//                                       <div className="text-xs">Paid</div>
//                                       <div className="font-bold">
//                                         {currency(revenue.paid)}
//                                       </div>
//                                     </div>
//                                     <div className="rounded-lg bg-amber-50 p-2 text-amber-800">
//                                       <div className="text-xs">Pending</div>
//                                       <div className="font-bold">
//                                         {currency(revenue.pending)}
//                                       </div>
//                                     </div>
//                                   </div>

//                                   <div className="mt-2">
//                                     <RatioBar
//                                       paid={revenue.paid || 0}
//                                       pending={revenue.pending || 0}
//                                     />
//                                   </div>
//                                 </div>
//                               );
//                             }
//                           )}
//                         </div>

//                         {/* Totals */}
//                         <div className="rounded-xl border bg-slate-50 p-4">
//                           <div className="text-sm font-semibold mb-2">
//                             Total Summary
//                           </div>
//                           <div className="grid grid-cols-2 gap-3">
//                             <div className="rounded-lg bg-emerald-100 p-3 text-emerald-900">
//                               <div className="text-xs font-semibold uppercase">
//                                 Total Paid
//                               </div>
//                               <div className="text-lg font-bold">
//                                 {currency(totalPaid)}
//                               </div>
//                             </div>
//                             <div className="rounded-lg bg-amber-100 p-3 text-amber-900">
//                               <div className="text-xs font-semibold uppercase">
//                                 Total Pending
//                               </div>
//                               <div className="text-lg font-bold">
//                                 {currency(totalPending)}
//                               </div>
//                             </div>
//                           </div>
//                           <div className="mt-3 text-sm flex justify-between">
//                             <span>Total Revenue</span>
//                             <span className="font-bold">
//                               {currency(total)}
//                             </span>
//                           </div>
//                         </div>
//                       </div>

//                       {/* Details Button */}
//                       <div className="mt-6 border-t pt-4">
//                         <button
//                           type="button"
//                           onClick={() => setModalMovie(movie)}
//                           className="w-full rounded-full bg-blue-600 px-4 py-3 font-semibold text-white transition hover:bg-blue-700"
//                         >
//                           View Full Movie Details
//                         </button>
//                       </div>
//                     </CardContent>
//                   </Card>
//                 </div>
//               </div>
//             );
//           })
//         ) : (
//           <p className="col-span-full mt-10 text-center text-gray-500">
//             No movies available
//           </p>
//         )}
//       </div>

//       {/* Modal */}
//       {modalMovie && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
//           <div className="relative max-h-[90vh] w-3/4 max-w-xl overflow-auto rounded-lg bg-white p-6 shadow-lg">
//             <button
//               className="absolute right-3 top-3 hover:text-red-500"
//               onClick={() => setModalMovie(null)}
//             >
//               <X />
//             </button>

//             <h2 className="mb-4 text-2xl font-bold">{modalMovie.title}</h2>
//             <p className="mb-2">
//               <strong>Cast:</strong>{" "}
//               {Object.values(modalMovie.cast || {})
//                 .filter(Boolean)
//                 .join(", ")}
//             </p>
//             <p className="mb-2">
//               <strong>Crew:</strong>{" "}
//               {Object.values(modalMovie.crew || {})
//                 .filter(Boolean)
//                 .join(", ")}
//             </p>

//             <p className="mb-2 font-semibold">Shows:</p>
//             <ul className="list-disc space-y-1 pl-5">
//               {(modalMovie.shows || []).map((show: any, idx: number) => (
//                 <li key={idx}>
//                   {formatDate(show.date)} - {formatTime(show.time)} —{" "}
//                   <span className="text-sm text-gray-700">
//                     Online: {show.prices?.online?.adult}/
//                     {show.prices?.online?.kids}, VideoSpeed:{" "}
//                     {show.prices?.videoSpeed?.adult}/
//                     {show.prices?.videoSpeed?.kids}
//                   </span>
//                 </li>
//               ))}
//             </ul>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Revenue;


"use client";

import { useState, useEffect, useMemo } from "react";
import { X, ArrowLeft, Users, TrendingUp, Clock, BookOpen } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import axios from "axios";
import { backend_url } from "@/config";

/** ------------ types ------------ */
type RevBlock = { paid: number; pending: number; total: number };
type RevenueMovieBlock = {
  collectors: Record<string, RevBlock>;
  totals: { paid: number; pending: number; total: number };
};

type BookingMap = Record<string, { paid: any[]; pending: any[] }>;

/** ------------ component ------------ */
const Revenue = () => {
  const backendurl = backend_url;

  const [movies, setMovies] = useState<any[]>([]);
  const [revenueData, setRevenueData] =
    useState<Record<string, RevenueMovieBlock>>({});
  const [overallCollectors, setOverallCollectors] =
    useState<Record<string, RevBlock>>({});
  const [totalShowsData, setTotalShowsData] =
    useState<Record<string, number>>({});

  // ✅ store bookings for dynamic filter stats
  const [bookingsByMovie, setBookingsByMovie] = useState<BookingMap>({});

  const [modalMovie, setModalMovie] = useState<any>(null);
  const [flipped, setFlipped] = useState<Record<string, boolean>>({});
  const [selectedCollector, setSelectedCollector] = useState("all");
  const [collectorList, setCollectorList] = useState<string[]>([]);

  /** ------------ utils ------------ */
  const formatTime = (timeString: string) => {
    const [hour, minute] = (timeString || "").split(":");
    const date = new Date();
    date.setHours(Number(hour), Number(minute));
    return date.toLocaleTimeString(undefined, {
      hour: "numeric",
      minute: "2-digit",
    });
  };

  const formatDate = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = {
      weekday: "short",
      day: "numeric",
      month: "short",
    };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  const getPosterSrc = (poster: any) =>
    poster instanceof File ? URL.createObjectURL(poster) : poster;

  const toggleFlip = (id: string) =>
    setFlipped((f) => ({ ...f, [id]: !f[id] }));

  const currency = (n: number) =>
    new Intl.NumberFormat(undefined, {
      style: "currency",
      currency: "SEK",
      maximumFractionDigits: 0,
    }).format(n || 0);

  /** ------------ normalize key ------------ */
  const normalizeCollectorKey = (name: string) => {
    const n = (name || "").trim();
    const lower = n.toLowerCase();

    if (!n) return "unknown";
    if (lower === "admin" || lower === "online") return "online";
    if (lower === "videospeed" || lower === "video speed") return "videoSpeed";
    return n;
  };

  /** ------------ collector resolver based on status ------------ */
  const getCollectorFromBooking = (b: any, status: "paid" | "pending") => {
    if (status === "pending") {
      const t = (b.ticketType || "").toLowerCase();
      if (t === "online") return "online";
      if (t === "videospeed" || t === "video speed") return "videoSpeed";
      return normalizeCollectorKey(b.collectorChangedFrom || t || "unknown");
    }

    const p = (b.collectorType || "").trim();
    if (!p) return "unknown";
    return normalizeCollectorKey(p);
  };

  /** ------------ seats extractor (✅ fixed for your schema) ------------ */
  const getSeatsFromBooking = (b: any) => {
    if (typeof b.totalSeatsSelected === "number") return b.totalSeatsSelected;
    if (Array.isArray(b.seatNumbers)) return b.seatNumbers.length;
    if (Array.isArray(b.seatDetails)) return b.seatDetails.length;
    return 0;
  };

  /** ------------ build revenue from bookings ------------ */
  const buildRevenueFromBookings = (pending: any[], paid: any[]) => {
    const collectors: Record<string, RevBlock> = {};

    // PAID -> collectorType
    for (const b of paid) {
      const key = getCollectorFromBooking(b, "paid");
      if (!collectors[key]) collectors[key] = { paid: 0, pending: 0, total: 0 };

      const amt = b.totalAmount || 0;
      collectors[key].paid += amt;
      collectors[key].total += amt;
    }

    // PENDING -> ticketType
    for (const b of pending) {
      const key = getCollectorFromBooking(b, "pending");
      if (!collectors[key]) collectors[key] = { paid: 0, pending: 0, total: 0 };

      const amt = b.totalAmount || 0;
      collectors[key].pending += amt;
      collectors[key].total += amt;
    }

    let totalPaid = 0;
    let totalPending = 0;
    Object.values(collectors).forEach((c) => {
      totalPaid += c.paid;
      totalPending += c.pending;
    });

    return {
      collectors,
      totals: {
        paid: totalPaid,
        pending: totalPending,
        total: totalPaid + totalPending,
      },
    };
  };

  /** ------------ dashboard APIs ------------ */
  const fetchTotalShowsForMovie = async (movieTitle: string) => {
    try {
      const res = await axios.get(`${backendurl}/dashboard/totalshow`, {
        params: { movieName: movieTitle },
      });
      return res.data?.totalShows || 0;
    } catch {
      return 0;
    }
  };

  const fetchBookingsByStatus = async (
    movieTitle: string,
    paymentStatus: "paid" | "pending"
  ) => {
    try {
      const res = await axios.get(`${backendurl}/dashboard/pending`, {
        params: { movieName: movieTitle, paymentStatus },
      });
      return res.data?.data || [];
    } catch {
      return [];
    }
  };

  /** ------------ dynamic collectors list (buttons) ------------ */
  const fetchCollectorNamesForButtons = async () => {
    try {
      const res = await axios.get(`${backendurl}/collectors/getcollectors`);
      const collectorsData = res.data?.collectors || [];

      const names = collectorsData
        .map((c: any) => normalizeCollectorKey(c.name))
        .filter(Boolean);

      const uniqueNames = Array.from(new Set(names));

      const dynamicOthers = uniqueNames.filter((n) => {
        const lower = n.toLowerCase();
        return (
          lower !== "online" &&
          lower !== "admin" &&
          lower !== "videospeed" &&
          lower !== "video speed" &&
          lower !== "unknown"
        );
      });

      setCollectorList(dynamicOthers);
      return dynamicOthers;
    } catch {
      setCollectorList([]);
      return [];
    }
  };

  /** ------------ main fetch ------------ */
  const fetchMoviesRevenueAndStats = async () => {
    try {
      const moviesRes = await axios.get(`${backendurl}/movie/getmovie`);
      const moviesData = Array.isArray(moviesRes.data?.data)
        ? moviesRes.data.data
        : [];
      setMovies(moviesData);

      const dynamicCollectorNames = await fetchCollectorNamesForButtons();

      const normalizedRevenue: Record<string, RevenueMovieBlock> = {};
      const overall: Record<string, RevBlock> = {};
      const bookingsMap: BookingMap = {};

      await Promise.all(
        moviesData.map(async (movie: any) => {
          const title = movie.title;

          const [pendingBookings, paidBookings] = await Promise.all([
            fetchBookingsByStatus(title, "pending"),
            fetchBookingsByStatus(title, "paid"),
          ]);

          bookingsMap[title] = {
            paid: paidBookings,
            pending: pendingBookings,
          };

          const block = buildRevenueFromBookings(pendingBookings, paidBookings);
          normalizedRevenue[title] = block;

          Object.entries(block.collectors).forEach(([k, v]) => {
            if (!overall[k]) overall[k] = { paid: 0, pending: 0, total: 0 };
            overall[k].paid += v.paid;
            overall[k].pending += v.pending;
            overall[k].total += v.total;
          });
        })
      );

      if (!overall.online) overall.online = { paid: 0, pending: 0, total: 0 };
      if (!overall.videoSpeed)
        overall.videoSpeed = { paid: 0, pending: 0, total: 0 };

      dynamicCollectorNames.forEach((n) => {
        if (!overall[n]) overall[n] = { paid: 0, pending: 0, total: 0 };
      });

      setRevenueData(normalizedRevenue);
      setOverallCollectors(overall);
      setBookingsByMovie(bookingsMap);

      const showsMap: Record<string, number> = {};
      await Promise.all(
        moviesData.map(async (movie: any) => {
          showsMap[movie.title] = await fetchTotalShowsForMovie(movie.title);
        })
      );
      setTotalShowsData(showsMap);
    } catch (err) {
      console.error("Error fetching movies/revenue/stats:", err);
    }
  };

  useEffect(() => {
    fetchMoviesRevenueAndStats();
  }, []);

  /** ------------ revenue helpers + filter ------------ */
  const getRevenueByCollector = (movieTitle: string) => {
    const movieBlock = revenueData[movieTitle];
    const collectors = movieBlock?.collectors || {};

    if (selectedCollector === "all") return collectors;

    return {
      [selectedCollector]: collectors[selectedCollector] || {
        paid: 0,
        pending: 0,
        total: 0,
      },
    };
  };

  // ✅ always dynamic totals based on selectedCollector
  const calculateTotals = (movieTitle: string) => {
    const collectors = getRevenueByCollector(movieTitle);

    let totalPaid = 0;
    let totalPending = 0;

    Object.values(collectors).forEach((r: any) => {
      totalPaid += r.paid || 0;
      totalPending += r.pending || 0;
    });

    return { totalPaid, totalPending, total: totalPaid + totalPending };
  };

  /** ------------ dynamic stats by filter ------------ */
  const getFilteredStats = (movieTitle: string) => {
    const buckets = bookingsByMovie[movieTitle] || { paid: [], pending: [] };

    const matchCollector = (b: any, status: "paid" | "pending") => {
      const key = getCollectorFromBooking(b, status);
      if (selectedCollector === "all") return true;
      return key === selectedCollector;
    };

    const paidFiltered = buckets.paid.filter((b) =>
      matchCollector(b, "paid")
    );
    const pendingFiltered = buckets.pending.filter((b) =>
      matchCollector(b, "pending")
    );

    const totalBookings = paidFiltered.length + pendingFiltered.length;
    const totalSeats =
      paidFiltered.reduce((s, b) => s + getSeatsFromBooking(b), 0) +
      pendingFiltered.reduce((s, b) => s + getSeatsFromBooking(b), 0);

    const totalPaidAmount = paidFiltered.reduce(
      (s, b) => s + (b.totalAmount || 0),
      0
    );
    const totalPendingAmount = pendingFiltered.reduce(
      (s, b) => s + (b.totalAmount || 0),
      0
    );

    return {
      totalBookings,
      totalSeats,
      totalPaidAmount,
      totalPendingAmount,
    };
  };

  const RatioBar = ({ paid = 0, pending = 0 }: any) => {
    const total = Math.max(paid + pending, 1);
    const paidPct = Math.round((paid / total) * 100);

    return (
      <div className="w-full overflow-hidden rounded-full border border-slate-200 bg-slate-100">
        <div className="h-2 bg-emerald-500" style={{ width: `${paidPct}%` }} />
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-background p-8">
      {/* Collector Filter (Top Global Buttons) */}
      <div className="mb-8">
        <h2 className="mb-4 text-2xl font-bold">Revenue Dashboard</h2>

        <div className="flex flex-wrap gap-2">
          <button
            className={`rounded-full px-4 py-2 font-medium transition-colors ${
              selectedCollector === "all"
                ? "bg-blue-600 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
            onClick={() => setSelectedCollector("all")}
          >
            All 
          </button>

          <button
            className={`rounded-full px-4 py-2 font-medium transition-colors ${
              selectedCollector === "online"
                ? "bg-green-600 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
            onClick={() => setSelectedCollector("online")}
          >
            Online
          </button>

          <button
            className={`rounded-full px-4 py-2 font-medium transition-colors ${
              selectedCollector === "videoSpeed"
                ? "bg-purple-600 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
            onClick={() => setSelectedCollector("videoSpeed")}
          >
            Video Speed
          </button>

          {collectorList.map((c) => (
            <button
              key={c}
              className={`rounded-full px-4 py-2 font-medium transition-colors ${
                selectedCollector === c
                  ? "bg-amber-600 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
              onClick={() => setSelectedCollector(c)}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Movie Cards */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {movies.length > 0 ? (
          [...movies].reverse().map((movie: any) => {
            const collectors = getRevenueByCollector(movie.title);
            const { totalPaid, totalPending, total } =
              calculateTotals(movie.title);

            const stats = getFilteredStats(movie.title);
            const showsCount = totalShowsData[movie.title] || 0;
            const isFlipped = !!flipped[movie._id];

            return (
              <div key={movie._id} className="[perspective:1000px]">
                <div
                  className={`relative h-full min-h-[380px] w-full transition-transform duration-500 [transform-style:preserve-3d] ${
                    isFlipped ? "[transform:rotateY(180deg)]" : ""
                  }`}
                >
                  {/* FRONT */}
                  <Card
                    className="absolute inset-0 [backface-visibility:hidden] overflow-hidden cursor-pointer"
                    onClick={() => toggleFlip(movie._id)}
                  >
                    <img
                      src={getPosterSrc(movie.posters?.[0] || "/placeholder.png")}
                      alt={movie.title}
                      className="h-64 w-full object-cover"
                    />
                    <CardContent className="flex flex-col gap-2 p-4">
                      <span className="text-lg font-extrabold leading-tight">
                        {movie.title}
                      </span>

                      <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-600">Tap to view revenue</span>
                        <span className="text-xs font-semibold text-blue-600">
                          {selectedCollector === "all"
                            ? "All Collectors"
                            : selectedCollector}
                        </span>
                      </div>

                      <div className="mt-2 text-sm flex justify-between">
                        <span>Total Revenue</span>
                        <span className="font-bold">{currency(total)}</span>
                      </div>

                      <div className="mt-2 grid grid-cols-2 gap-2 text-xs text-slate-700">
                        <div className="rounded-md bg-slate-50 p-2">
                          Bookings: <b>{stats.totalBookings || 0}</b>
                        </div>
                        <div className="rounded-md bg-slate-50 p-2">
                          Seats: <b>{stats.totalSeats || 0}</b>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* BACK */}
                  <Card className="absolute inset-0 rotate-y-180 [transform:rotateY(180deg)] [backface-visibility:hidden] overflow-hidden">
                    <CardContent className="flex h-full flex-col p-5">
                      <button
                        type="button"
                        onClick={() => toggleFlip(movie._id)}
                        className="mb-4 flex w-fit items-center gap-2 rounded-full border border-slate-300 px-4 py-2 font-semibold text-slate-700 transition hover:bg-slate-50"
                      >
                        <ArrowLeft size={16} />
                        Back to Movie
                      </button>

                      {/* STATS (filtered!) */}
                      <div className="mb-4 grid grid-cols-2 gap-2 text-sm">
                        <div className="rounded-lg border bg-slate-50 p-3 flex gap-2 items-center">
                          <BookOpen className="h-4 w-4 text-blue-600" />
                          <div>
                            <div className="text-xs text-slate-500">Bookings</div>
                            <div className="font-bold">{stats.totalBookings || 0}</div>
                          </div>
                        </div>
                        <div className="rounded-lg border bg-slate-50 p-3 flex gap-2 items-center">
                          <Users className="h-4 w-4 text-indigo-600" />
                          <div>
                            <div className="text-xs text-slate-500">Seats</div>
                            <div className="font-bold">{stats.totalSeats || 0}</div>
                          </div>
                        </div>
                        <div className="rounded-lg border bg-slate-50 p-3 flex gap-2 items-center">
                          <TrendingUp className="h-4 w-4 text-green-600" />
                          <div>
                            <div className="text-xs text-slate-500">Paid</div>
                            <div className="font-bold">{currency(stats.totalPaidAmount || 0)}</div>
                          </div>
                        </div>
                        <div className="rounded-lg border bg-slate-50 p-3 flex gap-2 items-center">
                          <Clock className="h-4 w-4 text-orange-600" />
                          <div>
                            <div className="text-xs text-slate-500">Pending</div>
                            <div className="font-bold">{currency(stats.totalPendingAmount || 0)}</div>
                          </div>
                        </div>
                        <div className="rounded-lg border bg-slate-50 p-3 col-span-2 flex gap-2 items-center">
                          <Clock className="h-4 w-4 text-purple-600" />
                          <div>
                            <div className="text-xs text-slate-500">Total Shows</div>
                            <div className="font-bold">{showsCount}</div>
                          </div>
                        </div>
                      </div>

                      {/* Backside Collector Filter (global) */}
                      <div className="mb-4">
                        <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
                          Filter Collector
                        </label>

                        <select
                          value={selectedCollector}
                          onChange={(e) => setSelectedCollector(e.target.value)}
                          className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                          <option value="all">All Collectors</option>
                          <option value="online">Online</option>
                          <option value="videoSpeed">Video Speed</option>
                          {collectorList.map((c) => (
                            <option key={c} value={c}>
                              {c}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* REVENUE DETAILS */}
                      <div className="flex-1">
                        <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
                          Revenue Details
                        </div>
                        <div className="mb-4 text-xl font-extrabold leading-tight">
                          {movie.title}
                        </div>

                        <div className="mb-6 space-y-4">
                          {Object.entries(collectors).map(
                            ([collector, revenue]: any) => {
                              if (
                                (revenue.paid || 0) === 0 &&
                                (revenue.pending || 0) === 0
                              )
                                return null;

                              return (
                                <div key={collector} className="rounded-lg border p-3">
                                  <div className="mb-2 flex items-center justify-between">
                                    <span className="font-semibold capitalize">
                                      {collector === "videoSpeed"
                                        ? "Video Speed"
                                        : collector}
                                    </span>
                                    <span className="text-sm font-bold">
                                      {currency(revenue.total)}
                                    </span>
                                  </div>

                                  <div className="grid grid-cols-2 gap-2 text-sm">
                                    <div className="rounded-lg bg-emerald-50 p-2 text-emerald-800">
                                      <div className="text-xs">Paid</div>
                                      <div className="font-bold">
                                        {currency(revenue.paid)}
                                      </div>
                                    </div>
                                    <div className="rounded-lg bg-amber-50 p-2 text-amber-800">
                                      <div className="text-xs">Pending</div>
                                      <div className="font-bold">
                                        {currency(revenue.pending)}
                                      </div>
                                    </div>
                                  </div>

                                  <div className="mt-2">
                                    <RatioBar
                                      paid={revenue.paid || 0}
                                      pending={revenue.pending || 0}
                                    />
                                  </div>
                                </div>
                              );
                            }
                          )}
                        </div>

                        {/* Totals */}
                        <div className="rounded-xl border bg-slate-50 p-4">
                          <div className="text-sm font-semibold mb-2">
                            Total Summary
                          </div>
                          <div className="grid grid-cols-2 gap-3">
                            <div className="rounded-lg bg-emerald-100 p-3 text-emerald-900">
                              <div className="text-xs font-semibold uppercase">
                                Total Paid
                              </div>
                              <div className="text-lg font-bold">
                                {currency(totalPaid)}
                              </div>
                            </div>
                            <div className="rounded-lg bg-amber-100 p-3 text-amber-900">
                              <div className="text-xs font-semibold uppercase">
                                Total Pending
                              </div>
                              <div className="text-lg font-bold">
                                {currency(totalPending)}
                              </div>
                            </div>
                          </div>
                          <div className="mt-3 text-sm flex justify-between">
                            <span>Total Revenue</span>
                            <span className="font-bold">{currency(total)}</span>
                          </div>
                        </div>
                      </div>

                      {/* Details Button */}
                      <div className="mt-6 border-t pt-4">
                        <button
                          type="button"
                          onClick={() => setModalMovie(movie)}
                          className="w-full rounded-full bg-blue-600 px-4 py-3 font-semibold text-white transition hover:bg-blue-700"
                        >
                          View Full Movie Details
                        </button>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            );
          })
        ) : (
          <p className="col-span-full mt-10 text-center text-gray-500">
            No movies available
          </p>
        )}
      </div>

      {/* Modal */}
      {modalMovie && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="relative max-h-[90vh] w-3/4 max-w-xl overflow-auto rounded-lg bg-white p-6 shadow-lg">
            <button
              className="absolute right-3 top-3 hover:text-red-500"
              onClick={() => setModalMovie(null)}
            >
              <X />
            </button>

            <h2 className="mb-4 text-2xl font-bold">{modalMovie.title}</h2>
            <p className="mb-2">
              <strong>Cast:</strong>{" "}
              {Object.values(modalMovie.cast || {})
                .filter(Boolean)
                .join(", ")}
            </p>
            <p className="mb-2">
              <strong>Crew:</strong>{" "}
              {Object.values(modalMovie.crew || {})
                .filter(Boolean)
                .join(", ")}
            </p>

            <p className="mb-2 font-semibold">Shows:</p>
            <ul className="list-disc space-y-1 pl-5">
              {(modalMovie.shows || []).map((show: any, idx: number) => (
                <li key={idx}>
                  {formatDate(show.date)} - {formatTime(show.time)} —{" "}
                  <span className="text-sm text-gray-700">
                    Online: {show.prices?.online?.adult}/
                    {show.prices?.online?.kids}, VideoSpeed:{" "}
                    {show.prices?.videoSpeed?.adult}/
                    {show.prices?.videoSpeed?.kids}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

export default Revenue;
