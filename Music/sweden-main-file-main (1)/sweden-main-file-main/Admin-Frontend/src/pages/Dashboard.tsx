


// // import React, { useEffect, useState } from "react";
// // import { Users, TrendingUp, Clock, Download } from "lucide-react";
// // import { Card, CardContent } from "@/components/ui/card";
// // import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
// // import axios from "axios";
// // import { Link } from "react-router-dom";
// // import { backend_url } from "@/config";
// // import * as XLSX from "xlsx";
// // import { saveAs } from "file-saver";


// // interface Booking {
// //   bookingId: string;
// //   name: string;
// //   email: string;
// //   phone: string;
// //   seatNumbers: { row: number; seat: number }[];
// //   date: string;
// //   timing: string;
// //   paymentStatus: string;
// //   ticketType: string;
// //   collectorChangedFrom: string;
// //   totalAmount: number;
// //   collectorType?: string;
// // }

// // const Dashboard = () => {
// //   const backendurl = backend_url;

// //   // ---------------- State Variables ----------------
// //   const [allMovies, setAllMovies] = useState<any[]>([]);
// //   const [selectedMovie, setSelectedMovie] = useState<any>(null);
// //   const [allBookings, setAllBookings] = useState<Booking[]>([]);
// //   const [bookings, setBookings] = useState<Booking[]>([]);
// //   const [paymentStatus, setPaymentStatus] = useState("All");
// //   const [paymentMethod, setPaymentMethod] = useState("All");
// //   // const [searchId, setSearchId] = useState("");
// //   const [searchQuery, setSearchQuery] = useState("");

// //   const [pendingToggleIndex, setPendingToggleIndex] = useState<number | null>(null);
// //   const [showModal, setShowModal] = useState(false);
// //   const [totalSeats, setTotalSeats] = useState(0);
// //   const [paidMoney, setPaidMoney] = useState(0);
// //   const [pendingMoney, setPendingMoney] = useState(0);
// //   const [totalShow, setTotalShows] = useState(0);
// //   const [openIndex, setOpenIndex] = useState<number | null>(null);
// //   const [selectedYear, setSelectedYear] = useState("All");
// //   const [selectedShow, setSelectedShow] = useState("All");


// //   const [collectors, setCollectors] = useState<{ _id: string; name: string }[]>([]);
// //   const [selectedCollector, setSelectedCollector] = useState("All");
// //   const [selectedBookingIndex, setSelectedBookingIndex] = useState<number | null>(null);



// //   // 🆕 Function to mark booking as unpaid
// //  // ---------------- Handle Mark as Unpaid ----------------
// // const handleMarkUnpaid = async (bookingId: string, index: number) => {
// //   try {
// //     const booking = bookings[index];

// //    const res = await axios.put(`${backendurl}/dashboard/dashboard/booking/${bookingId}/s`, {
// //   paymentStatus: "pending",
// //   unPaidByID: "Admin",
// //   unPaidByName: "Online",
// //   collectorType: "Admin",
// // });


// //     if (res.data.success) {
// //       const updatedBooking = res.data.data;

// //       // Update frontend state
// //       setBookings((prev) =>
// //         prev.map((b, i) =>
// //           i === index ? { ...b, paymentStatus: "pending", collectorType: "Online" } : b
// //         )
// //       );

// //       // Adjust paid/pending counters
// //       setPendingMoney((prev) => prev + booking.totalAmount);
// //       setPaidMoney((prev) => prev - booking.totalAmount);

// //       alert(`✅ Booking ${bookingId} marked as unpaid successfully!`);
// //     } else {
// //       alert(`❌ Failed to mark booking ${bookingId} as unpaid.`);
// //     }
// //   } catch (err) {
// //     console.error("Error marking as unpaid:", err);
// //     alert("⚠️ Something went wrong while updating booking status.");
// //   }
// // };



// //   // ---------------- Utility formatters ----------------
// //   const formatTime = (timeString: string) => {
// //     if (!timeString) return "";
// //     const [hour, minute] = timeString.split(":").map(Number);
// //     const date = new Date();
// //     date.setHours(hour, minute, 0, 0);
// //     return date.toLocaleTimeString("en-US", {
// //       hour: "2-digit",
// //       minute: "2-digit",
// //       hour12: true,
// //     });
// //   };

// //   const formatDate = (dateString: string) => {
// //     if (!dateString) return "";
// //     const date = new Date(dateString);
// //     return date.toLocaleDateString("en-US", {
// //       weekday: "long",
// //       month: "long",
// //       day: "numeric",
// //       year: "numeric",
// //     });
// //   };

// //   useEffect(() => {
// //     const fetchCollectors = async () => {
// //       try {
// //         const res = await axios.get(`${backendurl}/collectors/getcollectors`);
// //         setCollectors(res.data.collectors || []);
// //       } catch (err) {
// //         console.error("Error fetching collectors:", err);
// //       }
// //     };
// //     fetchCollectors();
// //   }, []);


// //   // ---------------- Fetch all movies ----------------
// //   useEffect(() => {
// //     const fetchMovies = async () => {
// //       try {
// //         const response = await axios.get(`${backendurl}/movie/getmovie`);
// //         const data = response.data.data || [];
// //         const reversedData = [...data].reverse();
// //         setAllMovies(reversedData);
// //         if (reversedData.length > 0) setSelectedMovie(reversedData[0]);
// //       } catch (err) {
// //         console.error("Error fetching movies:", err.message);
// //       }
// //     };
// //     fetchMovies();
// //   }, []);

// //   // ---------------- Fetch dashboard data ----------------
// //   useEffect(() => {
// //     if (!selectedMovie?.title) return;

// //     const fetchData = async () => {
// //       try {
// //         const seatsResp = await axios.get(`${backendurl}/dashboard/seats`, {
// //           params: { movieName: selectedMovie.title },
// //         });
// //         setTotalSeats(seatsResp.data.totalSeats);

// //         const totalShowResp = await axios.get(`${backendurl}/dashboard/totalshow`, {
// //           params: { movieName: selectedMovie.title },
// //         });
// //         setTotalShows(totalShowResp.data.totalShows);

// //         const pendingResp = await axios.get(`${backendurl}/dashboard/pending`, {
// //           params: { movieName: selectedMovie.title, paymentStatus: "pending" },
// //         });
// //         const paidResp = await axios.get(`${backendurl}/dashboard/pending`, {
// //           params: { movieName: selectedMovie.title, paymentStatus: "paid" },
// //         });

// //         const combined = [...pendingResp.data.data, ...paidResp.data.data];
// //         setAllBookings(combined);
// //         setBookings(combined);
// //         console.log(combined)
// //         setPendingMoney(pendingResp.data.totalAmount);
// //         setPaidMoney(paidResp.data.totalAmount);
// //       } catch (error) {
// //         console.error("Error fetching dashboard data:", error);
// //       }
// //     };
// //     fetchData();
// //   }, [selectedMovie]);

// //   // ---------------- Prepare years and shows for filters ----------------
// //   const years = ["All", ...Array.from(new Set(allBookings.map(b => new Date(b.date).getFullYear())))];

// //   const shows = ["All", ...Array.from(new Set(allBookings.map(b => b.date))).sort()];


// //   // ---------------- Filtering logic ----------------
// //   useEffect(() => {
// //     let filtered = [...allBookings];

// //     if (paymentStatus !== "All")
// //       filtered = filtered.filter((b) => b.paymentStatus.toLowerCase() === paymentStatus.toLowerCase());

// //     if (paymentMethod !== "All")
// //       filtered = filtered.filter((b) =>
// //         paymentMethod.toLowerCase() === "online" ? b.ticketType?.toLowerCase() === "online" : b.ticketType?.toLowerCase() !== "online"
// //       );

// //     if (searchQuery.trim()) {
// //       const q = searchQuery.toLowerCase();
// //       filtered = filtered.filter(
// //         (b) =>
// //           b.bookingId?.toLowerCase().includes(q) ||
// //           b.name?.toLowerCase().includes(q) ||
// //           b.email?.toLowerCase().includes(q) ||
// //           b.phone?.toLowerCase().includes(q)
// //       );
// //     }

// //     if (selectedYear !== "All")
// //       filtered = filtered.filter((b) => new Date(b.date).getFullYear().toString() === selectedYear);

// //     if (selectedShow !== "All")
// //       filtered = filtered.filter((b) => b.date === selectedShow);

// //     if (selectedCollector !== "All") {
// //       if (selectedCollector === "Online") {
// //         filtered = filtered.filter((b) => b.ticketType?.toLowerCase() === "online");
// //       }
// //       if (selectedCollector === "videoSpeed") {
// //         filtered = filtered.filter((b) => b.ticketType?.toLowerCase() === "videospeed");
// //       }

// //       else {
// //         filtered = filtered.filter(
// //           (b) => b.collectorChangedFrom?.toLowerCase() === selectedCollector.toLowerCase()
// //         );
// //       }
// //     }


// //     setBookings(filtered);
// //   }, [paymentStatus, paymentMethod, searchQuery, allBookings, selectedYear, selectedShow, selectedCollector]);

// //   // ---------------- Confirm toggle ----------------
// //   const confirmToggleStatus = async () => {
// //     if (pendingToggleIndex === null) return;
// //     const booking = bookings[pendingToggleIndex];

// //     try {
// //       const res = await axios.put(`${backendurl}/dashboard/booking/${booking.bookingId}/status`, {
// //         paymentStatus: "paid",
// //         CollectorType: "online",
// //         collectorType: "Admin"
// //       });
// //       const updatedBooking = res.data.data;

// //       setBookings((prev) => {
// //         const updated = [...prev];
// //         updated[pendingToggleIndex].paymentStatus = "paid";
// //         return updated;
// //       });

// //       setPendingMoney((prev) => prev - booking.totalAmount);
// //       setPaidMoney((prev) => prev + booking.totalAmount);

// //       try {
// //         await axios.post(`${backendurl}/booking/paid`, {
// //           email: updatedBooking.email || "chinraman8@gmail.com",
// //           bookingId: updatedBooking.bookingId,
// //         });
// //       } catch (emailErr) {
// //         console.error("Email notification failed:", emailErr);
// //       }
// //     } catch (error) {
// //       console.error("Error updating booking:", error);
// //     } finally {
// //       setPendingToggleIndex(null);
// //       setShowModal(false);
// //     }
// //   };

// //   const handleDownloadExcel = () => {
// //     if (bookings.length === 0) {
// //       alert("No data to download");
// //       return;
// //     }

// //     const formattedData = bookings.map((b) => ({
// //       "Booking ID": b.bookingId,
// //       "Name": b.name,
// //       "Email": b.email,
// //       "Phone": b.phone,
// //       "Seats": b.seatNumbers.map((s) => `R${s.row}-S${s.seat}`).join(", "),
// //       "Show Date": formatDate(b.date),
// //       "Show Time": formatTime(b.timing),
// //       "Chosen Method": b.collectorChangedFrom,
// //       "Paid Method": b.collectorType || "—",
// //       "Amount (SEK)": b.totalAmount,
// //       "Status": b.paymentStatus,
// //     }));

// //     const ws = XLSX.utils.json_to_sheet(formattedData);
// //     const wb = XLSX.utils.book_new();
// //     XLSX.utils.book_append_sheet(wb, ws, "Bookings");

// //     const excelBuffer = XLSX.write(wb, { bookType: "xlsx", type: "array" });
// //     const blob = new Blob([excelBuffer], { type: "application/octet-stream" });

// //     saveAs(blob, `Bookings_${selectedMovie?.title || "AllMovies"}.xlsx`);
// //   };


// //   return (
// //     <div className="min-h-screen bg-background">
// //       <div className="container mx-auto px-4 py-8 space-y-8">
// //         <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-red-700 bg-clip-text text-transparent">
// //           Dashboard
// //         </h1>

// //         {/* ---------------- Filters ---------------- */}
// //         <div className="flex flex-col sm:flex-row gap-4 mb-6">
// //           <div className="flex-1">
// //             <label className="block text-sm font-medium text-gray-700 mb-1">Select Movie</label>
// //             <select
// //               value={selectedMovie?.title || ""}
// //               onChange={(e) =>
// //                 setSelectedMovie(allMovies.find((m) => m.title === e.target.value) || null)
// //               }
// //               className="w-full border rounded-lg px-3 py-2 bg-white focus:ring-2 focus:ring-primary outline-none"
// //             >
// //               {[...allMovies].reverse().map((m) => (
// //                 <option key={m._id} value={m.title}>{m.title}</option>
// //               ))}
// //             </select>
// //           </div>

// //           <div className="flex-1">
// //             <label className="block text-sm font-medium text-gray-700 mb-1">Select Year</label>
// //             <select
// //               value={selectedYear}
// //               onChange={(e) => setSelectedYear(e.target.value)}
// //               className="w-full border rounded-lg px-3 py-2 bg-white focus:ring-2 focus:ring-primary outline-none"
// //             >
// //               {years.map((y) => (
// //                 <option key={y} value={y}>{y}</option>
// //               ))}
// //             </select>
// //           </div>

// //           <div className="flex-1">
// //             <label className="block text-sm font-medium text-gray-700 mb-1">Select Show</label>
// //             <select
// //               value={selectedShow}
// //               onChange={(e) => setSelectedShow(e.target.value)}
// //               className="w-full border rounded-lg px-3 py-2 bg-white focus:ring-2 focus:ring-primary outline-none"
// //             >
// //               {shows.map((s) => (
// //                 <option key={s} value={s}>
// //                   {s === "All" ? "All Shows" : formatDate(s)}
// //                 </option>
// //               ))}
// //             </select>

// //           </div>
// //         </div>

// //         {/* ---------------- Stats Cards ---------------- */}
// //         <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
// //           <Card>
// //             <CardContent className="p-6 flex justify-between items-center">
// //               <div>
// //                 <p className="text-sm text-muted-foreground">Total Members</p>
// //                 <p className="text-3xl font-bold mt-2">{totalSeats}</p>
// //               </div>
// //               <Users className="h-6 w-6 text-blue-600" />
// //             </CardContent>
// //           </Card>

// //           <Card>
// //             <CardContent className="p-6 flex justify-between items-center">
// //               <div>
// //                 <p className="text-sm text-muted-foreground">Collected</p>
// //                 <p className="text-3xl font-bold mt-2 flex items-center gap-1">SEK {paidMoney}</p>
// //               </div>
// //               <TrendingUp className="h-6 w-6 text-green-600" />
// //             </CardContent>
// //           </Card>

// //           <Card>
// //             <CardContent className="p-6 flex justify-between items-center">
// //               <div>
// //                 <p className="text-sm text-muted-foreground">Total Shows</p>
// //                 <p className="text-3xl font-bold mt-2">{totalShow}</p>
// //               </div>
// //               <Clock className="h-6 w-6 text-indigo-600" />
// //             </CardContent>
// //           </Card>

// //           <Card>
// //             <CardContent className="p-6 flex justify-between items-center">
// //               <div>
// //                 <p className="text-sm text-muted-foreground">Pending</p>
// //                 <p className="text-3xl font-bold mt-2 flex items-center gap-1">SEK {pendingMoney}</p>
// //               </div>
// //               <Clock className="h-6 w-6 text-orange-600" />
// //             </CardContent>
// //           </Card>

// //           <Link to="/collectors">
// //             <Card>
// //               <CardContent className="p-6 flex justify-between items-center">
// //                 <div>
// //                   <p className="text-sm text-muted-foreground">Collectors</p>
// //                   <p className="text-3xl font-bold mt-2">Show more</p>
// //                 </div>
// //                 <TrendingUp className="h-6 w-6 text-purple-600" />
// //               </CardContent>
// //             </Card>
// //           </Link>
// //         </div>

// //         <Card className="shadow-lg">
// //           <CardContent className="p-6">

// //             <div className="flex justify-between items-center mb-4">
// //               <h2 className="text-2xl font-bold bg-gradient-to-r from-primary to-red-700 bg-clip-text text-transparent">
// //                 Bookings
// //               </h2>
// //               <button
// //                 onClick={handleDownloadExcel}
// //                 className="flex items-center gap-2 px-3 py-2 text-sm bg-green-600 hover:bg-green-700 text-white rounded-lg transition"
// //               >
// //                 <Download size={16} />
// //                 Download Excel
// //               </button>
// //             </div>

// //             {/* Filters */}
// //             <div className="flex flex-col sm:flex-row gap-4 mb-6">
// //               <div className="flex-1">
// //                 <label className="block text-sm font-bold text-gray-700 mb-1">
// //                   SEARCH BOOKING <span className="text-gray-500">(ID / Name / E-Mail / Phone)</span>
// //                 </label>
// //                 <input
// //                   type="text"
// //                   placeholder="Enter booking ID..."
// //                   value={searchQuery}
// //                   onChange={(e) => setSearchQuery(e.target.value)}
// //                   className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary outline-none"
// //                 />
// //               </div>

// //               <div className="flex-1">
// //                 <label className="block text-sm font-medium text-gray-700 mb-1">
// //                   Payment Status
// //                 </label>
// //                 <select
// //                   value={paymentStatus}
// //                   onChange={(e) => setPaymentStatus(e.target.value)}
// //                   className="w-full border rounded-lg px-3 py-2 bg-white"
// //                 >
// //                   <option value="All">All</option>
// //                   <option value="pending">Pending</option>
// //                   <option value="paid">Paid</option>
// //                 </select>
// //               </div>

// //               <div className="flex-1">
// //                 <label className="block text-sm font-medium text-gray-700 mb-1">
// //                   Collector
// //                 </label>
// //                 <select
// //                   value={selectedCollector}
// //                   onChange={(e) => setSelectedCollector(e.target.value)}
// //                   className="w-full border rounded-lg px-3 py-2 bg-white"
// //                 >
// //                   <option value="All">All</option>
// //                   <option value="Online">Online</option>
// //                   <option value="videoSpeed">videoSpeed</option> {/* NEW OPTION */}
// //                   {collectors.map((c) => (
// //                     <option key={c._id} value={c.name}>{c.name}</option>
// //                   ))}
// //                 </select>

// //               </div>

// //             </div>

// //             {/* Table */}
// //             {/* Table */}
// //             <div className="overflow-x-auto">
// //               <Table className="hidden lg:table">
// //                 {/* ✅ Desktop View */}
// //                 <TableHeader>
// //                   <TableRow>
// //                     <TableHead>Booking ID</TableHead>
// //                     <TableHead>Name</TableHead>
// //                     <TableHead>Email</TableHead>
// //                     <TableHead>Mobile Number</TableHead>
// //                     <TableHead>Seats</TableHead>
// //                     <TableHead>Show</TableHead>
// //                     <TableHead>Chosen Method</TableHead>
// //                     <TableHead>Paid Method</TableHead>
// //                     <TableHead className="text-right">Amount</TableHead>
// //                     <TableHead className="text-center">Status</TableHead>
// //                   </TableRow>
// //                 </TableHeader>
// //                 <TableBody>
// //                   {bookings.map((b, i) => (
// //                     <TableRow key={b.bookingId}>
// //                       <TableCell>{b.bookingId}</TableCell>
// //                       <TableCell>{b.name}</TableCell>
// //                       <TableCell>{b.email}</TableCell>
// //                       <TableCell>{b.phone}</TableCell>
// //                       <TableCell>
// //                         {b.seatNumbers.map((s: any) => `R${s.row}-S${s.seat}`).join(", ")}
// //                       </TableCell>
// //                       <TableCell>
// //                         {formatDate(b.date)} <br />
// //                         <span className="text-sm text-muted-foreground">
// //                           {formatTime(b.timing)}
// //                         </span>
// //                       </TableCell>
// //                       <TableCell>{b.collectorChangedFrom}</TableCell>
// //                       <TableCell>{b.collectorType}</TableCell>
// //                       <TableCell className="text-right font-semibold">
// //                         SEK {b.totalAmount}
// //                       </TableCell>
// //                       <TableCell className="text-center space-y-2">
// //                         {/* Existing Paid/Pending Button */}
// //                         <button
// //                           onClick={() => {
// //                             if (b.paymentStatus.toLowerCase() === "pending") {
// //                               setPendingToggleIndex(i);
// //                               setShowModal(true);
// //                             }
// //                           }}
// //                           disabled={b.paymentStatus.toLowerCase() === "paid"}
// //                           className={`px-3 py-1 rounded text-white ${b.paymentStatus.toLowerCase() === "paid"
// //                               ? "bg-green-500"
// //                               : "bg-orange-500"
// //                             }`}
// //                         >
// //                           {b.paymentStatus}
// //                         </button>

// //                         {/* 🆕 Unpaid Button — visible only when status = paid */}
// //                         {b.paymentStatus.toLowerCase() === "paid" && (
// //                           <button
// //                             onClick={() => handleMarkUnpaid(b.bookingId, i)}
// //                             className="px-3 py-1 text-xs rounded bg-red-600 text-white hover:bg-red-700 transition"
// //                           >
// //                            Unpaid
// //                           </button>
// //                         )}
// //                       </TableCell>

// //                     </TableRow>
// //                   ))}
// //                 </TableBody>
// //               </Table>

// //               {/* ✅ Mobile & Tablet View */}
// //               <div className="block lg:hidden space-y-4">
// //                 {bookings.map((b, i) => {
// //                   const isOpen = openIndex === i;
// //                   return (
// //                     <div
// //                       key={b.bookingId}
// //                       className="border rounded-lg p-4 shadow-sm bg-white"
// //                     >
// //                       <div className="flex justify-between items-center">
// //                         <div>
// //                           <p className="font-semibold">{b.bookingId}</p>
// //                           <p className="text-sm text-gray-600">
// //                             Payment: {b.ticketType}
// //                           </p>
// //                         </div>
// //                         <button
// //                           onClick={() => setOpenIndex(isOpen ? null : i)}
// //                           className="text-blue-600 text-sm font-medium"
// //                         >
// //                           {isOpen ? "Hide Details" : "Show Details"}
// //                         </button>
// //                       </div>

// //                       {isOpen && (
// //                         <div className="mt-3 text-sm space-y-1">
// //                           <p><strong>Name:</strong> {b.name}</p>
// //                           <p><strong>Email:</strong> {b.email}</p>
// //                           <p><strong>Seats:</strong> {b.seatNumbers.map((s: any) => `R${s.row}-S${s.seat}`).join(", ")}</p>
// //                           <p>
// //                             <strong>Show:</strong> {formatDate(b.date)} at {formatTime(b.timing)}
// //                           </p>
// //                           <p><strong>Chosen Method:</strong> {b.collectorChangedFrom}</p>
// //                           <p><strong>Amount:</strong> SEK {b.totalAmount}</p>
// //                           <p>
// //                             <strong>Status:</strong>{" "}
// //                            <TableCell className="text-center space-x-3">
// //                         {/* Existing Paid/Pending Button */}
// //                         <button
// //                           onClick={() => {
// //                             if (b.paymentStatus.toLowerCase() === "pending") {
// //                               setPendingToggleIndex(i);
// //                               setShowModal(true);
// //                             }
// //                           }}
// //                           disabled={b.paymentStatus.toLowerCase() === "paid"}
// //                           className={`px-3 py-1 rounded text-white ${b.paymentStatus.toLowerCase() === "paid"
// //                               ? "bg-green-500"
// //                               : "bg-orange-500"
// //                             }`}
// //                         >
// //                           {b.paymentStatus}
// //                         </button>

// //                         {/* 🆕 Unpaid Button — visible only when status = paid */}
// //                         {b.paymentStatus.toLowerCase() === "paid" && (
// //                           <button
// //                             onClick={() => handleMarkUnpaid(b.bookingId, i)}
// //                             className="px-3 py-1 text-xs rounded bg-red-600 text-white hover:bg-red-700 transition"
// //                           >
// //                            Unpaid
// //                           </button>
// //                         )}
// //                       </TableCell>
// //                           </p>
// //                         </div>
// //                       )}
// //                     </div>
// //                   );
// //                 })}
// //               </div>
// //             </div>


// //           </CardContent>
// //         </Card>

// //         {/* Confirm Modal */}
// //         {showModal && pendingToggleIndex !== null && (
// //           <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
// //             <div className="bg-white p-6 rounded-lg shadow-lg text-center">
// //               <p className="mb-4">
// //                 Are you sure you want to change this booking to Paid?
// //               </p>
// //               <div className="flex justify-center gap-4">
// //                 <button
// //                   onClick={confirmToggleStatus}
// //                   className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
// //                 >
// //                   Yes
// //                 </button>
// //                 <button
// //                   onClick={() => setShowModal(false)}
// //                   className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
// //                 >
// //                   No
// //                 </button>
// //               </div>
// //             </div>
// //           </div>
// //         )}
// //       </div>
// //     </div>

// //   );
// // };

// // export default Dashboard;



// // Dashboard.tsx - Updated with Total Bookings column
// import React, { useEffect, useState } from "react";
// import { Users, TrendingUp, Clock, Download, Ticket, User, Users as ExtraUsers, Calendar, BookOpen, Hash, Calculator } from "lucide-react";
// import { Card, CardContent } from "@/components/ui/card";
// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
// import axios from "axios";
// import { Link } from "react-router-dom";
// import { backend_url } from "@/config";
// import * as XLSX from "xlsx";
// import { saveAs } from "file-saver";

// interface Booking {
//   bookingId: string;
//   name: string;
//   email: string;
//   phone: string;
//   seatNumbers: { row: number; seat: number }[];
//   date: string;
//   timing: string;
//   paymentStatus: string;
//   ticketType: string;
//   collectorChangedFrom: string;
//   totalAmount: number;
//   collectorType?: string;
//   adult?: number;
//   kids?: number;
//   extra?: number;
//   totalSeatsSelected?: number;
// }

// interface BookingStats {
//   totalBookings: number;
//   totalSeats: number;
//   totalAdultTickets: number;
//   totalKidsTickets: number;
//   totalExtraTickets: number;
//   totalAmount: number;
//   totalPaidAmount: number;
//   totalPendingAmount: number;
// }

// const Dashboard = () => {
//   const backendurl = backend_url;

//   // State Variables
//   const [allMovies, setAllMovies] = useState<any[]>([]);
//   const [selectedMovie, setSelectedMovie] = useState<any>(null);
//   const [allBookings, setAllBookings] = useState<Booking[]>([]);
//   const [bookings, setBookings] = useState<Booking[]>([]);
//   const [paymentStatus, setPaymentStatus] = useState("All");
//   const [searchQuery, setSearchQuery] = useState("");
//   const [pendingToggleIndex, setPendingToggleIndex] = useState<number | null>(null);
//   const [showModal, setShowModal] = useState(false);
//   const [totalSeats, setTotalSeats] = useState(0);
//   const [paidMoney, setPaidMoney] = useState(0);
//   const [pendingMoney, setPendingMoney] = useState(0);
//   const [totalShow, setTotalShows] = useState(0);
//   const [openIndex, setOpenIndex] = useState<number | null>(null);
//   const [selectedYear, setSelectedYear] = useState("All");
//   const [selectedShow, setSelectedShow] = useState("All");
//   const [collectors, setCollectors] = useState<{ _id: string; name: string }[]>([]);
//   const [selectedCollector, setSelectedCollector] = useState("All");
  
//   // New state for statistics
//   const [stats, setStats] = useState<BookingStats>({
//     totalBookings: 0,
//     totalSeats: 0,
//     totalAdultTickets: 0,
//     totalKidsTickets: 0,
//     totalExtraTickets: 0,
//     totalAmount: 0,
//     totalPaidAmount: 0,
//     totalPendingAmount: 0
//   });

//   // Utility formatters
//   const formatTime = (timeString: string) => {
//     if (!timeString) return "";
//     const [hour, minute] = timeString.split(":").map(Number);
//     const date = new Date();
//     date.setHours(hour, minute, 0, 0);
//     return date.toLocaleTimeString("en-US", {
//       hour: "2-digit",
//       minute: "2-digit",
//       hour12: true,
//     });
//   };

//   const formatDate = (dateString: string) => {
//     if (!dateString) return "";
//     const date = new Date(dateString);
//     return date.toLocaleDateString("en-US", {
//       weekday: "short",
//       month: "short",
//       day: "numeric",
//       year: "numeric",
//     });
//   };

//   // Fetch collectors
//   useEffect(() => {
//     const fetchCollectors = async () => {
//       try {
//         const res = await axios.get(`${backendurl}/collectors/getcollectors`);
//         setCollectors(res.data.collectors || []);
//       } catch (err) {
//         console.error("Error fetching collectors:", err);
//       }
//     };
//     fetchCollectors();
//   }, []);

//   // Fetch all movies
//   useEffect(() => {
//     const fetchMovies = async () => {
//       try {
//         const response = await axios.get(`${backendurl}/movie/getmovie`);
//         const data = response.data.data || [];
//         const reversedData = [...data].reverse();
//         setAllMovies(reversedData);
//         if (reversedData.length > 0) setSelectedMovie(reversedData[0]);
//       } catch (err: any) {
//         console.error("Error fetching movies:", err.message);
//       }
//     };
//     fetchMovies();
//   }, []);

//   // Fetch dashboard data when movie is selected
//   useEffect(() => {
//     if (!selectedMovie?.title) return;

//     const fetchData = async () => {
//       try {
//         // Fetch statistics
//         const statsResp = await axios.get(`${backendurl}/dashboard/stats`, {
//           params: { movieName: selectedMovie.title },
//         });

//         if (statsResp.data.success) {
//           setStats(statsResp.data.data);
//           setTotalSeats(statsResp.data.data.totalSeats);
//           setPaidMoney(statsResp.data.data.totalPaidAmount);
//           setPendingMoney(statsResp.data.data.totalPendingAmount);
//         }

//         // Fetch total shows
//         const totalShowResp = await axios.get(`${backendurl}/dashboard/totalshow`, {
//           params: { movieName: selectedMovie.title },
//         });
//         setTotalShows(totalShowResp.data.totalShows);

//         // Fetch all bookings for the selected movie
//         const pendingResp = await axios.get(`${backendurl}/dashboard/pending`, {
//           params: { movieName: selectedMovie.title, paymentStatus: "pending" },
//         });
//         const paidResp = await axios.get(`${backendurl}/dashboard/pending`, {
//           params: { movieName: selectedMovie.title, paymentStatus: "paid" },
//         });

//         const combined = [...(pendingResp.data.data || []), ...(paidResp.data.data || [])];
//         setAllBookings(combined);
//         setBookings(combined);

//       } catch (error) {
//         console.error("Error fetching dashboard data:", error);
//       }
//     };
//     fetchData();
//   }, [selectedMovie]);

//   // Prepare years and shows for filters
//   const years = ["All", ...Array.from(new Set(allBookings.map(b => new Date(b.date).getFullYear()).filter(y => !isNaN(y))))];
//   const shows = ["All", ...Array.from(new Set(allBookings.map(b => b.date).filter(d => d))).sort()];

//   // Filtering logic
//   useEffect(() => {
//     let filtered = [...allBookings];

//     if (paymentStatus !== "All")
//       filtered = filtered.filter((b) => b.paymentStatus?.toLowerCase() === paymentStatus.toLowerCase());

//     if (searchQuery.trim()) {
//       const q = searchQuery.toLowerCase();
//       filtered = filtered.filter(
//         (b) =>
//           b.bookingId?.toLowerCase().includes(q) ||
//           b.name?.toLowerCase().includes(q) ||
//           b.email?.toLowerCase().includes(q) ||
//           b.phone?.toLowerCase().includes(q)
//       );
//     }

//     if (selectedYear !== "All" && selectedYear !== "All")
//       filtered = filtered.filter((b) => new Date(b.date).getFullYear().toString() === selectedYear);

//     if (selectedShow !== "All")
//       filtered = filtered.filter((b) => b.date === selectedShow);

//     if (selectedCollector !== "All") {
//       if (selectedCollector === "Online") {
//         filtered = filtered.filter((b) => b.ticketType?.toLowerCase() === "online");
//       } else if (selectedCollector === "videoSpeed") {
//         filtered = filtered.filter((b) => b.ticketType?.toLowerCase() === "videospeed");
//       } else {
//         filtered = filtered.filter(
//           (b) => b.collectorChangedFrom?.toLowerCase() === selectedCollector.toLowerCase()
//         );
//       }
//     }

//     setBookings(filtered);
//   }, [paymentStatus, searchQuery, allBookings, selectedYear, selectedShow, selectedCollector]);

//   // Handle mark as unpaid
//   const handleMarkUnpaid = async (bookingId: string, index: number) => {
//     try {
//       console.log("Marking booking as unpaid:", bookingId);
//       const booking = bookings[index];

//       const res = await axios.put(`${backendurl}/dashboard/booking/${bookingId}/update`, {
//         paymentStatus: "pending",
//         unPaidByID: "Admin",
//         unPaidByName: "Online",
//         collectorType: "Admin",
//       });

//       if (res.data.success) {
//         // Update local state
//         setBookings(prev =>
//           prev.map((b, i) =>
//             i === index ? { ...b, paymentStatus: "pending", collectorType: "Admin" } : b
//           )
//         );

//         // Update stats
//         setPendingMoney(prev => prev + booking.totalAmount);
//         setPaidMoney(prev => prev - booking.totalAmount);

//         alert(`✅ Booking ${bookingId} marked as unpaid successfully!`);
//       } else {
//         alert(`❌ Failed to mark booking ${bookingId} as unpaid.`);
//       }
//     } catch (err: any) {
//       console.error("Error marking as unpaid:", err);
//       alert(`⚠️ Error: ${err.response?.data?.message || err.message}`);
//     }
//   };

//   // Handle mark as paid
//   const confirmToggleStatus = async () => {
//     if (pendingToggleIndex === null) return;
//     const booking = bookings[pendingToggleIndex];

//     try {
//       const res = await axios.put(`${backendurl}/dashboard/booking/${booking.bookingId}/payment-status`, {
//         paymentStatus: "paid",
//         collectorType: "Admin"
//       });

//       if (res.data.success) {
//         // Update local state
//         setBookings(prev => {
//           const updated = [...prev];
//           updated[pendingToggleIndex].paymentStatus = "paid";
//           return updated;
//         });

//         // Update stats
//         setPendingMoney(prev => prev - booking.totalAmount);
//         setPaidMoney(prev => prev + booking.totalAmount);

//         alert(`✅ Booking ${booking.bookingId} marked as paid successfully!`);
//       }
//     } catch (error: any) {
//       console.error("Error updating booking:", error);
//       alert(`❌ Error: ${error.response?.data?.message || error.message}`);
//     } finally {
//       setPendingToggleIndex(null);
//       setShowModal(false);
//     }
//   };

//   // Download Excel
//   const handleDownloadExcel = () => {
//     if (bookings.length === 0) {
//       alert("No data to download");
//       return;
//     }

//     const formattedData = bookings.map((b, index) => ({
//       "S.No": index + 1,
//       "Booking ID": b.bookingId,
//       "Name": b.name,
//       "Email": b.email,
//       "Phone": b.phone || "N/A",
//       "Seats": b.seatNumbers?.map((s) => `R${s.row}-S${s.seat}`).join(", ") || "N/A",
//       "Total Seats": b.totalSeatsSelected || b.seatNumbers?.length || 0,
//       "Show Date": formatDate(b.date),
//       "Show Time": formatTime(b.timing),
//       "Chosen Method": b.collectorChangedFrom || "N/A",
//       "Paid Method": b.collectorType || "N/A",
//       "Adult Tickets": b.adult || 0,
//       "Extra Tickets": b.extra || 0,
//       "Amount (SEK)": b.totalAmount,
//       "Status": b.paymentStatus,
//     }));

//     const ws = XLSX.utils.json_to_sheet(formattedData);
//     const wb = XLSX.utils.book_new();
//     XLSX.utils.book_append_sheet(wb, ws, "Bookings");

//     const excelBuffer = XLSX.write(wb, { bookType: "xlsx", type: "array" });
//     const blob = new Blob([excelBuffer], { type: "application/octet-stream" });

//     saveAs(blob, `Bookings_${selectedMovie?.title || "AllMovies"}_${new Date().toISOString().split('T')[0]}.xlsx`);
//   };

//   return (
//     <div className="min-h-screen bg-background">
//       <div className="container mx-auto px-4 py-8 space-y-8">
//         <div className="flex justify-between items-center">
//           <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-red-700 bg-clip-text text-transparent">
//             Dashboard
//           </h1>
//           <div className="text-lg font-semibold bg-blue-50 px-4 py-2 rounded-lg">
//             Total Bookings: <span className="text-blue-700">{stats.totalBookings}</span>
//           </div>
//         </div>

//         {/* Filters */}
//         <div className="flex flex-col sm:flex-row gap-4 mb-6">
//           <div className="flex-1">
//             <label className="block text-sm font-medium text-gray-700 mb-1">Select Movie</label>
//             <select
//               value={selectedMovie?.title || ""}
//               onChange={(e) =>
//                 setSelectedMovie(allMovies.find((m) => m.title === e.target.value) || null)
//               }
//               className="w-full border rounded-lg px-3 py-2 bg-white focus:ring-2 focus:ring-primary outline-none"
//             >
//               {[...allMovies].reverse().map((m) => (
//                 <option key={m._id} value={m.title}>{m.title}</option>
//               ))}
//             </select>
//           </div>

//           <div className="flex-1">
//             <label className="block text-sm font-medium text-gray-700 mb-1">Select Year</label>
//             <select
//               value={selectedYear}
//               onChange={(e) => setSelectedYear(e.target.value)}
//               className="w-full border rounded-lg px-3 py-2 bg-white focus:ring-2 focus:ring-primary outline-none"
//             >
//               {years.map((y) => (
//                 <option key={y} value={y}>{y}</option>
//               ))}
//             </select>
//           </div>

//           <div className="flex-1">
//             <label className="block text-sm font-medium text-gray-700 mb-1">Select Show Date</label>
//             <select
//               value={selectedShow}
//               onChange={(e) => setSelectedShow(e.target.value)}
//               className="w-full border rounded-lg px-3 py-2 bg-white focus:ring-2 focus:ring-primary outline-none"
//             >
//               {shows.map((s) => (
//                 <option key={s} value={s}>
//                   {s === "All" ? "All Shows" : formatDate(s)}
//                 </option>
//               ))}
//             </select>
//           </div>
//         </div>

//         {/* Stats Cards */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
//           {/* Total Bookings - Highlighted */}
//           <Card className="border-2 border-blue-300 shadow-lg">
//             <CardContent className="p-6 flex justify-between items-center">
//               <div>
//                 <p className="text-sm text-muted-foreground">Total Bookings</p>
//                 <p className="text-3xl font-bold mt-2 text-blue-700">{stats.totalBookings}</p>
//                 <p className="text-xs text-gray-500 mt-1">Showing: {bookings.length}</p>
//               </div>
//               <BookOpen className="h-8 w-8 text-blue-600" />
//             </CardContent>
//           </Card>

//           {/* Total Members */}
//           <Card>
//             <CardContent className="p-6 flex justify-between items-center">
//               <div>
//                 <p className="text-sm text-muted-foreground">Total Members</p>
//                 <p className="text-3xl font-bold mt-2">{stats.totalSeats}</p>
//               </div>
//               <Users className="h-6 w-6 text-blue-600" />
//             </CardContent>
//           </Card>

//           {/* Adult Tickets */}
//           <Card>
//             <CardContent className="p-6 flex justify-between items-center">
//               <div>
//                 <p className="text-sm text-muted-foreground">Adult Tickets</p>
//                 <p className="text-3xl font-bold mt-2">{stats.totalAdultTickets}</p>
//               </div>
//               <User className="h-6 w-6 text-pink-600" />
//             </CardContent>
//           </Card>

//           {/* Extra Tickets */}
//           <Card>
//             <CardContent className="p-6 flex justify-between items-center">
//               <div>
//                 <p className="text-sm text-muted-foreground">Extra Tickets</p>
//                 <p className="text-3xl font-bold mt-2">{stats.totalExtraTickets}</p>
//               </div>
//               <ExtraUsers className="h-6 w-6 text-amber-600" />
//             </CardContent>
//           </Card>

//           {/* Collected */}
//           <Card>
//             <CardContent className="p-6 flex justify-between items-center">
//               <div>
//                 <p className="text-sm text-muted-foreground">Collected</p>
//                 <p className="text-3xl font-bold mt-2">SEK {stats.totalPaidAmount.toFixed(2)}</p>
//               </div>
//               <TrendingUp className="h-6 w-6 text-green-600" />
//             </CardContent>
//           </Card>

//           {/* Total Shows */}
//           <Card>
//             <CardContent className="p-6 flex justify-between items-center">
//               <div>
//                 <p className="text-sm text-muted-foreground">Total Shows</p>
//                 <p className="text-3xl font-bold mt-2">{totalShow}</p>
//               </div>
//               <Clock className="h-6 w-6 text-indigo-600" />
//             </CardContent>
//           </Card>

//           {/* Pending */}
//           <Card>
//             <CardContent className="p-6 flex justify-between items-center">
//               <div>
//                 <p className="text-sm text-muted-foreground">Pending</p>
//                 <p className="text-3xl font-bold mt-2">SEK {stats.totalPendingAmount.toFixed(2)}</p>
//               </div>
//               <Clock className="h-6 w-6 text-orange-600" />
//             </CardContent>
//           </Card>

//           {/* Collectors */}
//           <Link to="/collectors" className="col-span-1">
//             <Card>
//               <CardContent className="p-6 flex justify-between items-center">
//                 <div>
//                   <p className="text-sm text-muted-foreground">Collectors</p>
//                   <p className="text-3xl font-bold mt-2">{collectors.length}</p>
//                 </div>
//                 <TrendingUp className="h-6 w-6 text-purple-600" />
//               </CardContent>
//             </Card>
//           </Link>
//         </div>

//         {/* Bookings Table Section */}
//         <Card className="shadow-lg">
//           <CardContent className="p-6">
//             <div className="flex justify-between items-center mb-4">
//               <div>
//                 <h2 className="text-2xl font-bold bg-gradient-to-r from-primary to-red-700 bg-clip-text text-transparent">
//                   Bookings List
//                 </h2>
//                 <p className="text-sm text-gray-600 mt-1">
//                   Showing <span className="font-semibold">{bookings.length}</span> of <span className="font-semibold">{stats.totalBookings}</span> bookings
//                 </p>
//               </div>
//               <div className="flex items-center gap-4">
//                 <div className="text-sm bg-gray-100 px-3 py-1 rounded-md">
//                   <Hash className="inline-block w-4 h-4 mr-1" />
//                   Total: {bookings.length}
//                 </div>
//                 <button
//                   onClick={handleDownloadExcel}
//                   className="flex items-center gap-2 px-4 py-2 text-sm bg-green-600 hover:bg-green-700 text-white rounded-lg transition"
//                 >
//                   <Download size={16} />
//                   Download Excel
//                 </button>
//               </div>
//             </div>

//             {/* Filters */}
//             <div className="flex flex-col sm:flex-row gap-4 mb-6">
//               <div className="flex-1">
//                 <label className="block text-sm font-bold text-gray-700 mb-1">
//                   SEARCH BOOKING
//                 </label>
//                 <input
//                   type="text"
//                   placeholder="Search by ID, Name, Email, or Phone..."
//                   value={searchQuery}
//                   onChange={(e) => setSearchQuery(e.target.value)}
//                   className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary outline-none"
//                 />
//               </div>

//               <div className="flex-1">
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   Payment Status
//                 </label>
//                 <select
//                   value={paymentStatus}
//                   onChange={(e) => setPaymentStatus(e.target.value)}
//                   className="w-full border rounded-lg px-3 py-2 bg-white"
//                 >
//                   <option value="All">All</option>
//                   <option value="pending">Pending</option>
//                   <option value="paid">Paid</option>
//                 </select>
//               </div>

//               <div className="flex-1">
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   Collector
//                 </label>
//                 <select
//                   value={selectedCollector}
//                   onChange={(e) => setSelectedCollector(e.target.value)}
//                   className="w-full border rounded-lg px-3 py-2 bg-white"
//                 >
//                   <option value="All">All</option>
//                   <option value="Online">Online</option>
//                   <option value="videoSpeed">Video Speed</option>
//                   {collectors.map((c) => (
//                     <option key={c._id} value={c.name}>{c.name}</option>
//                   ))}
//                 </select>
//               </div>
//             </div>

//             {/* Table */}
//             <div className="overflow-x-auto">
//               {bookings.length === 0 ? (
//                 <div className="text-center py-8 text-gray-500">
//                   <BookOpen className="h-12 w-12 mx-auto text-gray-300 mb-4" />
//                   <p className="text-lg">No bookings found for the selected filters.</p>
//                   <p className="text-sm mt-2">Total bookings: {stats.totalBookings}</p>
//                 </div>
//               ) : (
//                 <>
//                   {/* Desktop View */}
//                   <div className="mb-4 p-3 bg-blue-50 rounded-lg flex justify-between items-center">
//                     <div>
//                       <span className="font-semibold">Bookings Count:</span>
//                       <span className="ml-2 bg-blue-100 text-blue-800 px-3 py-1 rounded-full">
//                         {bookings.length} bookings
//                       </span>
//                     </div>
//                     <div className="text-sm text-gray-600">
//                       Serial numbers: 1 to {bookings.length}
//                     </div>
//                   </div>
                  
//                   <Table className="hidden lg:table">
//                     <TableHeader>
//                       <TableRow className="bg-gray-50">
//                         <TableHead className="font-bold">S.No</TableHead>
//                         <TableHead className="font-bold">Booking ID</TableHead>
//                         <TableHead className="font-bold">Name</TableHead>
//                         <TableHead className="font-bold">Email</TableHead>
//                         <TableHead className="font-bold">Phone</TableHead>
//                         <TableHead className="font-bold">Seats</TableHead>
//                         {/* <TableHead className="font-bold">Total Seats</TableHead> */}
//                         <TableHead className="font-bold">Show</TableHead>
//                         <TableHead className="font-bold">Total Bookings</TableHead> {/* NEW COLUMN */}
//                         <TableHead className="font-bold">Chosen Method</TableHead>
//                         <TableHead className="font-bold">Paid Method</TableHead>
//                         <TableHead className="font-bold">Adult</TableHead>
//                         <TableHead className="font-bold">Extra</TableHead>
//                         <TableHead className="font-bold text-right">Amount</TableHead>
//                         <TableHead className="font-bold text-center">Status</TableHead>
//                       </TableRow>
//                     </TableHeader>
//                     <TableBody>
//                       {bookings.map((b, i) => (
//                         <TableRow key={b.bookingId} className="hover:bg-gray-50">
//                           <TableCell className="font-bold text-gray-700">
//                             <div className="flex items-center">
//                               <Hash className="h-4 w-4 mr-1 text-gray-400" />
//                               {i + 1}
//                             </div>
//                           </TableCell>
//                           <TableCell className="font-medium">{b.bookingId}</TableCell>
//                           <TableCell>{b.name}</TableCell>
//                           <TableCell>{b.email}</TableCell>
//                           <TableCell>{b.phone || "N/A"}</TableCell>
//                           <TableCell>
//                             {b.seatNumbers?.map((s: any) => `R${s.row}-S${s.seat}`).join(", ") || "N/A"}
//                           </TableCell>
//                           {/* <TableCell className="font-semibold">
//                             {b.totalSeatsSelected || b.seatNumbers?.length || 0}
//                           </TableCell> */}
//                           <TableCell>
//                             <div>{formatDate(b.date)}</div>
//                             <div className="text-sm text-muted-foreground">
//                               {formatTime(b.timing)}
//                             </div>
//                           </TableCell>
//                           {/* NEW: Total Bookings Column */}
//                           <TableCell className="text-center">
//                             <div className="inline-flex items-center bg-blue-50 text-blue-700 px-3 py-1 rounded-full">
//                               <Calculator className="h-4 w-4 mr-1" />
//                               <span className="font-bold">{b.totalSeatsSelected || b.seatNumbers?.length || 0}</span>
//                             </div>
//                           </TableCell>
//                           <TableCell>{b.collectorChangedFrom || "N/A"}</TableCell>
//                           <TableCell>{b.collectorType || "N/A"}</TableCell>
//                           <TableCell>{b.adult || 0}</TableCell>
//                           <TableCell>{b.kids || 0}</TableCell>
//                           <TableCell className="text-right font-semibold">
//                             SEK {b.totalAmount}
//                           </TableCell>
//                           <TableCell className="text-center space-y-2">
//                             {/* Status Button */}
//                             <button
//                               onClick={() => {
//                                 if (b.paymentStatus?.toLowerCase() === "pending") {
//                                   setPendingToggleIndex(i);
//                                   setShowModal(true);
//                                 }
//                               }}
//                               disabled={b.paymentStatus?.toLowerCase() === "paid"}
//                               className={`px-3 py-1 rounded text-white ${
//                                 b.paymentStatus?.toLowerCase() === "paid"
//                                   ? "bg-green-500 cursor-default"
//                                   : "bg-orange-500 hover:bg-orange-600"
//                               }`}
//                             >
//                               {b.paymentStatus}
//                             </button>

//                             {/* Unpaid Button for paid bookings */}
//                             {b.paymentStatus?.toLowerCase() === "paid" && (
//                               <button
//                                 onClick={() => handleMarkUnpaid(b.bookingId, i)}
//                                 className="px-3 py-1 text-xs rounded bg-red-600 text-white hover:bg-red-700 transition"
//                               >
//                                 Mark Unpaid
//                               </button>
//                             )}
//                           </TableCell>
//                         </TableRow>
//                       ))}
//                     </TableBody>
//                   </Table>

//                   {/* Mobile View */}
//                   <div className="block lg:hidden">
//                     <div className="mb-4 p-3 bg-blue-50 rounded-lg">
//                       <div className="flex justify-between items-center">
//                         <div>
//                           <span className="font-semibold">Total Bookings:</span>
//                           <span className="ml-2 bg-blue-100 text-blue-800 px-3 py-1 rounded-full">
//                             {stats.totalBookings}
//                           </span>
//                         </div>
//                         <div className="text-sm">
//                           Showing: {bookings.length}
//                         </div>
//                       </div>
//                     </div>
                    
//                     <div className="space-y-4">
//                       {bookings.map((b, i) => {
//                         const isOpen = openIndex === i;
//                         return (
//                           <div key={b.bookingId} className="border rounded-lg p-4 shadow-sm bg-white">
//                             <div className="flex justify-between items-center">
//                               <div>
//                                 <div className="flex items-center">
//                                   <Hash className="h-4 w-4 mr-1 text-gray-400" />
//                                   <p className="font-semibold">#{i + 1} - {b.bookingId}</p>
//                                 </div>
//                                 <p className="text-sm text-gray-600">{b.name}</p>
//                               </div>
//                               <div className="flex flex-col items-end">
//                                 <span className={`px-2 py-1 rounded text-xs ${
//                                   b.paymentStatus?.toLowerCase() === "paid" 
//                                     ? "bg-green-100 text-green-800" 
//                                     : "bg-orange-100 text-orange-800"
//                                 }`}>
//                                   {b.paymentStatus}
//                                 </span>
//                                 <button
//                                   onClick={() => setOpenIndex(isOpen ? null : i)}
//                                   className="text-blue-600 text-sm font-medium mt-1"
//                                 >
//                                   {isOpen ? "Hide" : "Details"}
//                                 </button>
//                               </div>
//                             </div>

//                             {/* Mobile View: Show Total Bookings in main card */}
//                             <div className="mt-2 flex items-center justify-between bg-blue-50 p-2 rounded">
//                               <div className="flex items-center">
//                                 <Calculator className="h-4 w-4 mr-2 text-blue-600" />
//                                 <span className="text-sm font-semibold">Total Bookings:</span>
//                               </div>
//                               <span className="font-bold text-blue-700">{stats.totalBookings}</span>
//                             </div>

//                             {isOpen && (
//                               <div className="mt-3 text-sm space-y-2 pt-3 border-t">
//                                 <div className="grid grid-cols-2 gap-2">
//                                   <div>
//                                     <p className="text-gray-600">Email</p>
//                                     <p className="font-medium">{b.email}</p>
//                                   </div>
//                                   <div>
//                                     <p className="text-gray-600">Phone</p>
//                                     <p className="font-medium">{b.phone || "N/A"}</p>
//                                   </div>
//                                   <div>
//                                     <p className="text-gray-600">Show</p>
//                                     <p className="font-medium">{formatDate(b.date)}</p>
//                                     <p className="text-xs text-gray-500">{formatTime(b.timing)}</p>
//                                   </div>
//                                   <div>
//                                     <p className="text-gray-600">Total Seats</p>
//                                     <p className="font-medium">{b.totalSeatsSelected || b.seatNumbers?.length || 0}</p>
//                                   </div>
//                                 </div>
                                
//                                 <div>
//                                   <p className="text-gray-600">Seats</p>
//                                   <p className="font-medium">
//                                     {b.seatNumbers?.map((s: any) => `R${s.row}-S${s.seat}`).join(", ") || "N/A"}
//                                   </p>
//                                 </div>
                                
//                                 <div className="grid grid-cols-2 gap-2">
//                                   <div>
//                                     <p className="text-gray-600">Adult</p>
//                                     <p className="font-medium">{b.adult || 0}</p>
//                                   </div>
//                                   <div>
//                                     <p className="text-gray-600">Extra</p>
//                                     <p className="font-medium">{b.extra || 0}</p>
//                                   </div>
//                                 </div>

//                                 <div className="grid grid-cols-2 gap-2">
//                                   <div>
//                                     <p className="text-gray-600">Amount</p>
//                                     <p className="font-medium">SEK {b.totalAmount}</p>
//                                   </div>
//                                   <div>
//                                     <p className="text-gray-600">Chosen Method</p>
//                                     <p className="font-medium">{b.collectorChangedFrom || "N/A"}</p>
//                                   </div>
//                                 </div>

//                                 <div className="flex gap-2 pt-2">
//                                   {b.paymentStatus?.toLowerCase() === "pending" && (
//                                     <button
//                                       onClick={() => {
//                                         setPendingToggleIndex(i);
//                                         setShowModal(true);
//                                       }}
//                                       className="flex-1 px-3 py-2 bg-orange-500 text-white rounded hover:bg-orange-600"
//                                     >
//                                       Mark as Paid
//                                     </button>
//                                   )}
//                                   {b.paymentStatus?.toLowerCase() === "paid" && (
//                                     <button
//                                       onClick={() => handleMarkUnpaid(b.bookingId, i)}
//                                       className="flex-1 px-3 py-2 bg-red-600 text-white rounded hover:bg-red-700"
//                                     >
//                                       Mark Unpaid
//                                     </button>
//                                   )}
//                                 </div>
//                               </div>
//                             )}
//                           </div>
//                         );
//                       })}
//                     </div>
//                   </div>
//                 </>
//               )}
//             </div>
//           </CardContent>
//         </Card>

//         {/* Confirmation Modal */}
//         {showModal && pendingToggleIndex !== null && (
//           <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
//             <div className="bg-white p-6 rounded-lg shadow-lg max-w-sm w-full mx-4">
//               <h3 className="text-lg font-bold mb-4">Confirm Payment</h3>
//               <p className="mb-6">
//                 Are you sure you want to mark booking <strong>{bookings[pendingToggleIndex]?.bookingId}</strong> as paid?
//               </p>
//               <div className="flex justify-end gap-4">
//                 <button
//                   onClick={() => setShowModal(false)}
//                   className="px-4 py-2 border border-gray-300 rounded hover:bg-gray-50"
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   onClick={confirmToggleStatus}
//                   className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
//                 >
//                   Confirm
//                 </button>
//               </div>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Dashboard;




// Dashboard.tsx - FULL UPDATED (with Comment column)
import React, { useEffect, useState } from "react";
import {
  Users,
  TrendingUp,
  Clock,
  Download,
  BookOpen,
  Hash,
  Calculator,
  User,
  Users as ExtraUsers,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import axios from "axios";
import { Link } from "react-router-dom";
import { backend_url } from "@/config";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

interface Booking {
  bookingId: string;
  name: string;
  email: string;
  phone: string;
  seatNumbers: { row: number; seat: number }[];
  date: string;
  timing: string;
  paymentStatus: string;
  ticketType: string;
  collectorChangedFrom: string;
  totalAmount: number;
  collectorType?: string;
  adult?: number;
  kids?: number;
  extra?: number;
  totalSeatsSelected?: number;

  // ✅ NEW COMMENT FIELD
  paymentComment?: string;
}

interface BookingStats {
  totalBookings: number;
  totalSeats: number;
  totalAdultTickets: number;
  totalKidsTickets: number;
  totalExtraTickets: number;
  totalAmount: number;
  totalPaidAmount: number;
  totalPendingAmount: number;
}

const Dashboard = () => {
  const backendurl = backend_url;

  // State Variables
  const [allMovies, setAllMovies] = useState<any[]>([]);
  const [selectedMovie, setSelectedMovie] = useState<any>(null);
  const [allBookings, setAllBookings] = useState<Booking[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [paymentStatus, setPaymentStatus] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const [pendingToggleIndex, setPendingToggleIndex] =
    useState<number | null>(null);
  const [showModal, setShowModal] = useState(false);

  const [paidMoney, setPaidMoney] = useState(0);
  const [pendingMoney, setPendingMoney] = useState(0);

  const [totalShow, setTotalShows] = useState(0);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const [selectedYear, setSelectedYear] = useState("All");
  const [selectedShow, setSelectedShow] = useState("All");

  const [collectors, setCollectors] = useState<
    { _id: string; name: string }[]
  >([]);
  const [selectedCollector, setSelectedCollector] = useState("All");

  // Stats
  const [stats, setStats] = useState<BookingStats>({
    totalBookings: 0,
    totalSeats: 0,
    totalAdultTickets: 0,
    totalKidsTickets: 0,
    totalExtraTickets: 0,
    totalAmount: 0,
    totalPaidAmount: 0,
    totalPendingAmount: 0,
  });

  // Utility formatters
  const formatTime = (timeString: string) => {
    if (!timeString) return "";
    const [hour, minute] = timeString.split(":").map(Number);
    const date = new Date();
    date.setHours(hour, minute, 0, 0);
    return date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  // Fetch collectors
  useEffect(() => {
    const fetchCollectors = async () => {
      try {
        const res = await axios.get(`${backendurl}/collectors/getcollectors`);
        setCollectors(res.data.collectors || []);
      } catch (err) {
        console.error("Error fetching collectors:", err);
      }
    };
    fetchCollectors();
  }, [backendurl]);

  // Fetch all movies
  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const response = await axios.get(`${backendurl}/movie/getmovie`);
        const data = response.data.data || [];
        const reversedData = [...data].reverse();
        setAllMovies(reversedData);
        if (reversedData.length > 0) setSelectedMovie(reversedData[0]);
      } catch (err: any) {
        console.error("Error fetching movies:", err.message);
      }
    };
    fetchMovies();
  }, [backendurl]);

  // Fetch dashboard data when movie changes
  useEffect(() => {
    if (!selectedMovie?.title) return;

    const fetchData = async () => {
      try {
        // Stats
        const statsResp = await axios.get(`${backendurl}/dashboard/stats`, {
          params: { movieName: selectedMovie.title },
        });

        if (statsResp.data.success) {
          setStats(statsResp.data.data);
          setPaidMoney(statsResp.data.data.totalPaidAmount);
          setPendingMoney(statsResp.data.data.totalPendingAmount);
        }

        // Total shows
        const totalShowResp = await axios.get(
          `${backendurl}/dashboard/totalshow`,
          {
            params: { movieName: selectedMovie.title },
          }
        );
        setTotalShows(totalShowResp.data.totalShows);

        // Bookings
        const pendingResp = await axios.get(`${backendurl}/dashboard/pending`, {
          params: { movieName: selectedMovie.title, paymentStatus: "pending" },
        });

        const paidResp = await axios.get(`${backendurl}/dashboard/pending`, {
          params: { movieName: selectedMovie.title, paymentStatus: "paid" },
        });

        const combined = [
          ...(pendingResp.data.data || []),
          ...(paidResp.data.data || []),
        ];

        setAllBookings(combined);
        setBookings(combined);
      } catch (error) {
        console.error("Error fetching dashboard data:", error);
      }
    };

    fetchData();
  }, [selectedMovie, backendurl]);

  // Prepare years + shows
  const years = [
    "All",
    ...Array.from(
      new Set(
        allBookings
          .map((b) => new Date(b.date).getFullYear())
          .filter((y) => !isNaN(y))
      )
    ),
  ];

  const shows = [
    "All",
    ...Array.from(
      new Set(allBookings.map((b) => b.date).filter((d) => d))
    ).sort(),
  ];

  // Filtering logic
  useEffect(() => {
    let filtered = [...allBookings];

    if (paymentStatus !== "All") {
      filtered = filtered.filter(
        (b) =>
          b.paymentStatus?.toLowerCase() === paymentStatus.toLowerCase()
      );
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (b) =>
          b.bookingId?.toLowerCase().includes(q) ||
          b.name?.toLowerCase().includes(q) ||
          b.email?.toLowerCase().includes(q) ||
          b.phone?.toLowerCase().includes(q)
      );
    }

    if (selectedYear !== "All") {
      filtered = filtered.filter(
        (b) => new Date(b.date).getFullYear().toString() === selectedYear
      );
    }

    if (selectedShow !== "All") {
      filtered = filtered.filter((b) => b.date === selectedShow);
    }

    if (selectedCollector !== "All") {
      if (selectedCollector === "Online") {
        filtered = filtered.filter(
          (b) => b.ticketType?.toLowerCase() === "online"
        );
      } else if (selectedCollector === "videoSpeed") {
        filtered = filtered.filter(
          (b) => b.ticketType?.toLowerCase() === "videospeed"
        );
      } else {
        filtered = filtered.filter(
          (b) =>
            b.collectorChangedFrom?.toLowerCase() ===
            selectedCollector.toLowerCase()
        );
      }
    }

    setBookings(filtered);
  }, [
    paymentStatus,
    searchQuery,
    allBookings,
    selectedYear,
    selectedShow,
    selectedCollector,
  ]);

  // Mark unpaid
  const handleMarkUnpaid = async (bookingId: string, index: number) => {
    try {
      const booking = bookings[index];

      const res = await axios.put(
        `${backendurl}/dashboard/booking/${bookingId}/update`,
        {
          paymentStatus: "pending",
          unPaidByID: "Admin",
          unPaidByName: "Online",
          collectorType: "Admin",
        }
      );

      if (res.data.success) {
        setBookings((prev) =>
          prev.map((b, i) =>
            i === index
              ? { ...b, paymentStatus: "pending", collectorType: "Admin" }
              : b
          )
        );

        setPendingMoney((prev) => prev + booking.totalAmount);
        setPaidMoney((prev) => prev - booking.totalAmount);
      }
    } catch (err) {
      console.error("Error marking unpaid:", err);
    }
  };

  // Mark paid (admin confirm modal)
  const confirmToggleStatus = async () => {
    if (pendingToggleIndex === null) return;
    const booking = bookings[pendingToggleIndex];

    try {
      const res = await axios.put(
        `${backendurl}/dashboard/booking/${booking.bookingId}/payment-status`,
        {
          paymentStatus: "paid",
          collectorType: "Admin",
        }
      );

      if (res.data.success) {
        setBookings((prev) => {
          const updated = [...prev];
          updated[pendingToggleIndex].paymentStatus = "paid";
          return updated;
        });

        setPendingMoney((prev) => prev - booking.totalAmount);
        setPaidMoney((prev) => prev + booking.totalAmount);
      }
    } catch (err) {
      console.error("Error marking paid:", err);
    } finally {
      setPendingToggleIndex(null);
      setShowModal(false);
    }
  };

  // Download Excel
  const handleDownloadExcel = () => {
    if (bookings.length === 0) {
      alert("No data to download");
      return;
    }

    const formattedData = bookings.map((b, index) => ({
      "S.No": index + 1,
      "Booking ID": b.bookingId,
      Name: b.name,
      Email: b.email,
      Phone: b.phone || "N/A",
      Seats:
        b.seatNumbers?.map((s) => `R${s.row}-S${s.seat}`).join(", ") || "N/A",
      "Total Seats": b.totalSeatsSelected || b.seatNumbers?.length || 0,
      "Show Date": formatDate(b.date),
      "Show Time": formatTime(b.timing),
      "Chosen Method": b.collectorChangedFrom || "N/A",
      "Paid Method": b.collectorType || "N/A",
      Adult: b.adult || 0,
      Extra: b.kids || 0,
      "Amount (SEK)": b.totalAmount,
      Status: b.paymentStatus,
      Comment: b.paymentComment || "—", // ✅ NEW
    }));

    const ws = XLSX.utils.json_to_sheet(formattedData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Bookings");

    const excelBuffer = XLSX.write(wb, { bookType: "xlsx", type: "array" });
    const blob = new Blob([excelBuffer], {
      type: "application/octet-stream",
    });

    saveAs(
      blob,
      `Bookings_${selectedMovie?.title || "AllMovies"}_${
        new Date().toISOString().split("T")[0]
      }.xlsx`
    );
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 space-y-8">
        {/* Header */}
        <div className="flex justify-between items-center">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-red-700 bg-clip-text text-transparent">
            Dashboard
          </h1>
          <div className="text-lg font-semibold bg-blue-50 px-4 py-2 rounded-lg">
            Total Bookings:{" "}
            <span className="text-blue-700">{stats.totalBookings}</span>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Select Movie
            </label>
            <select
              value={selectedMovie?.title || ""}
              onChange={(e) =>
                setSelectedMovie(
                  allMovies.find((m) => m.title === e.target.value) || null
                )
              }
              className="w-full border rounded-lg px-3 py-2 bg-white focus:ring-2 focus:ring-primary outline-none"
            >
              {[...allMovies].reverse().map((m) => (
                <option key={m._id} value={m.title}>
                  {m.title}
                </option>
              ))}
            </select>
          </div>

          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Select Year
            </label>
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="w-full border rounded-lg px-3 py-2 bg-white focus:ring-2 focus:ring-primary outline-none"
            >
              {years.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </div>

          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Select Show Date
            </label>
            <select
              value={selectedShow}
              onChange={(e) => setSelectedShow(e.target.value)}
              className="w-full border rounded-lg px-3 py-2 bg-white focus:ring-2 focus:ring-primary outline-none"
            >
              {shows.map((s) => (
                <option key={s} value={s}>
                  {s === "All" ? "All Shows" : formatDate(s)}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="border-2 border-blue-300 shadow-lg">
            <CardContent className="p-6 flex justify-between items-center">
              <div>
                <p className="text-sm text-muted-foreground">Total Bookings</p>
                <p className="text-3xl font-bold mt-2 text-blue-700">
                  {stats.totalBookings}
                </p>
              </div>
              <BookOpen className="h-8 w-8 text-blue-600" />
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 flex justify-between items-center">
              <div>
                <p className="text-sm text-muted-foreground">Total Members</p>
                <p className="text-3xl font-bold mt-2">{stats.totalSeats}</p>
              </div>
              <Users className="h-6 w-6 text-blue-600" />
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 flex justify-between items-center">
              <div>
                <p className="text-sm text-muted-foreground">Adult Tickets</p>
                <p className="text-3xl font-bold mt-2">
                  {stats.totalAdultTickets}
                </p>
              </div>
              <User className="h-6 w-6 text-pink-600" />
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 flex justify-between items-center">
              <div>
                <p className="text-sm text-muted-foreground">Extra Tickets</p>
                <p className="text-3xl font-bold mt-2">
                  {stats.totalExtraTickets}
                </p>
              </div>
              <ExtraUsers className="h-6 w-6 text-amber-600" />
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 flex justify-between items-center">
              <div>
                <p className="text-sm text-muted-foreground">Collected</p>
                <p className="text-3xl font-bold mt-2">
                  SEK {stats.totalPaidAmount.toFixed(2)}
                </p>
              </div>
              <TrendingUp className="h-6 w-6 text-green-600" />
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 flex justify-between items-center">
              <div>
                <p className="text-sm text-muted-foreground">Total Shows</p>
                <p className="text-3xl font-bold mt-2">{totalShow}</p>
              </div>
              <Clock className="h-6 w-6 text-indigo-600" />
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 flex justify-between items-center">
              <div>
                <p className="text-sm text-muted-foreground">Pending</p>
                <p className="text-3xl font-bold mt-2">
                  SEK {stats.totalPendingAmount.toFixed(2)}
                </p>
              </div>
              <Clock className="h-6 w-6 text-orange-600" />
            </CardContent>
          </Card>

          <Link to="/collectors" className="col-span-1">
            <Card>
              <CardContent className="p-6 flex justify-between items-center">
                <div>
                  <p className="text-sm text-muted-foreground">Collectors</p>
                  <p className="text-3xl font-bold mt-2">
                    {collectors.length}
                  </p>
                </div>
                <TrendingUp className="h-6 w-6 text-purple-600" />
              </CardContent>
            </Card>
          </Link>
        </div>

        {/* Bookings Table */}
        <Card className="shadow-lg">
          <CardContent className="p-6">
            {/* Top row */}
            <div className="flex justify-between items-center mb-4">
              <div>
                <h2 className="text-2xl font-bold bg-gradient-to-r from-primary to-red-700 bg-clip-text text-transparent">
                  Bookings List
                </h2>
                <p className="text-sm text-gray-600 mt-1">
                  Showing{" "}
                  <span className="font-semibold">{bookings.length}</span> of{" "}
                  <span className="font-semibold">{stats.totalBookings}</span>{" "}
                  bookings
                </p>
              </div>

              <button
                onClick={handleDownloadExcel}
                className="flex items-center gap-2 px-4 py-2 text-sm bg-green-600 hover:bg-green-700 text-white rounded-lg transition"
              >
                <Download size={16} />
                Download Excel
              </button>
            </div>

            {/* Search + filters */}
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <div className="flex-1">
                <label className="block text-sm font-bold text-gray-700 mb-1">
                  SEARCH BOOKING
                </label>
                <input
                  type="text"
                  placeholder="Search by ID, Name, Email, or Phone..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary outline-none"
                />
              </div>

              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Payment Status
                </label>
                <select
                  value={paymentStatus}
                  onChange={(e) => setPaymentStatus(e.target.value)}
                  className="w-full border rounded-lg px-3 py-2 bg-white"
                >
                  <option value="All">All</option>
                  <option value="pending">Pending</option>
                  <option value="paid">Paid</option>
                </select>
              </div>

              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Collector
                </label>
                <select
                  value={selectedCollector}
                  onChange={(e) => setSelectedCollector(e.target.value)}
                  className="w-full border rounded-lg px-3 py-2 bg-white"
                >
                  <option value="All">All</option>
                  <option value="Online">Online</option>
                  <option value="videoSpeed">Video Speed</option>
                  {collectors.map((c) => (
                    <option key={c._id} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              {bookings.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  <BookOpen className="h-12 w-12 mx-auto text-gray-300 mb-4" />
                  <p className="text-lg">
                    No bookings found for the selected filters.
                  </p>
                </div>
              ) : (
                <>
                  {/* Desktop */}
                  <Table className="hidden lg:table">
                    <TableHeader>
                      <TableRow className="bg-gray-50">
                        <TableHead className="font-bold">S.No</TableHead>
                        <TableHead className="font-bold">Booking ID</TableHead>
                        <TableHead className="font-bold">Name</TableHead>
                        <TableHead className="font-bold">Email</TableHead>
                        <TableHead className="font-bold">Phone</TableHead>
                        <TableHead className="font-bold">Seats</TableHead>
                        <TableHead className="font-bold">Show</TableHead>
                        <TableHead className="font-bold">Total Seats</TableHead>
                        <TableHead className="font-bold">
                          Chosen Method
                        </TableHead>
                        <TableHead className="font-bold">Paid Method</TableHead>
                        <TableHead className="font-bold">Adult</TableHead>
                        <TableHead className="font-bold">Extra</TableHead>
                        <TableHead className="font-bold text-right">
                          Amount
                        </TableHead>

                        {/* ✅ NEW COMMENT COLUMN */}
                        <TableHead className="font-bold">Comment</TableHead>

                        <TableHead className="font-bold text-center">
                          Status
                        </TableHead>
                      </TableRow>
                    </TableHeader>

                    <TableBody>
                      {bookings.map((b, i) => (
                        <TableRow
                          key={b.bookingId}
                          className="hover:bg-gray-50"
                        >
                          <TableCell className="font-bold text-gray-700">
                            <div className="flex items-center">
                              <Hash className="h-4 w-4 mr-1 text-gray-400" />
                              {i + 1}
                            </div>
                          </TableCell>

                          <TableCell className="font-medium">
                            {b.bookingId}
                          </TableCell>

                          <TableCell>{b.name}</TableCell>
                          <TableCell>{b.email}</TableCell>
                          <TableCell>{b.phone || "N/A"}</TableCell>

                          <TableCell>
                            {b.seatNumbers
                              ?.map((s: any) => `R${s.row}-S${s.seat}`)
                              .join(", ") || "N/A"}
                          </TableCell>

                          <TableCell>
                            <div>{formatDate(b.date)}</div>
                            <div className="text-sm text-muted-foreground">
                              {formatTime(b.timing)}
                            </div>
                          </TableCell>

                          <TableCell className="text-center">
                            <div className="inline-flex items-center bg-blue-50 text-blue-700 px-3 py-1 rounded-full">
                              <Calculator className="h-4 w-4 mr-1" />
                              <span className="font-bold">
                                {b.totalSeatsSelected ||
                                  b.seatNumbers?.length ||
                                  0}
                              </span>
                            </div>
                          </TableCell>

                          <TableCell>
                            {b.collectorChangedFrom || "N/A"}
                          </TableCell>
                          <TableCell>{b.collectorType || "N/A"}</TableCell>
                          <TableCell>{b.adult || 0}</TableCell>
                          <TableCell>{b.kids || 0}</TableCell>

                          <TableCell className="text-right font-semibold">
                            SEK {b.totalAmount}
                          </TableCell>

                          {/* ✅ COMMENT CELL */}
                          <TableCell className="max-w-[220px] truncate">
                            {b.paymentComment?.trim() ? (
                              <span title={b.paymentComment}>
                                {b.paymentComment}
                              </span>
                            ) : (
                              "—"
                            )}
                          </TableCell>

                          <TableCell className="text-center space-y-2">
                            <button
                              onClick={() => {
                                if (
                                  b.paymentStatus?.toLowerCase() ===
                                  "pending"
                                ) {
                                  setPendingToggleIndex(i);
                                  setShowModal(true);
                                }
                              }}
                              disabled={
                                b.paymentStatus?.toLowerCase() === "paid"
                              }
                              className={`px-3 py-1 rounded text-white ${
                                b.paymentStatus?.toLowerCase() === "paid"
                                  ? "bg-green-500 cursor-default"
                                  : "bg-orange-500 hover:bg-orange-600"
                              }`}
                            >
                              {b.paymentStatus}
                            </button>

                            {b.paymentStatus?.toLowerCase() === "paid" && (
                              <button
                                onClick={() =>
                                  handleMarkUnpaid(b.bookingId, i)
                                }
                                className="px-3 py-1 text-xs rounded bg-red-600 text-white hover:bg-red-700 transition"
                              >
                                Mark Unpaid
                              </button>
                            )}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>

                  {/* Mobile */}
                  <div className="block lg:hidden space-y-4">
                    {bookings.map((b, i) => {
                      const isOpen = openIndex === i;
                      return (
                        <div
                          key={b.bookingId}
                          className="border rounded-lg p-4 shadow-sm bg-white"
                        >
                          <div className="flex justify-between items-center">
                            <div>
                              <div className="flex items-center">
                                <Hash className="h-4 w-4 mr-1 text-gray-400" />
                                <p className="font-semibold">
                                  #{i + 1} - {b.bookingId}
                                </p>
                              </div>
                              <p className="text-sm text-gray-600">{b.name}</p>
                            </div>
                            <div className="flex flex-col items-end">
                              <span
                                className={`px-2 py-1 rounded text-xs ${
                                  b.paymentStatus?.toLowerCase() === "paid"
                                    ? "bg-green-100 text-green-800"
                                    : "bg-orange-100 text-orange-800"
                                }`}
                              >
                                {b.paymentStatus}
                              </span>
                              <button
                                onClick={() =>
                                  setOpenIndex(isOpen ? null : i)
                                }
                                className="text-blue-600 text-sm font-medium mt-1"
                              >
                                {isOpen ? "Hide" : "Details"}
                              </button>
                            </div>
                          </div>

                          {isOpen && (
                            <div className="mt-3 text-sm space-y-2 pt-3 border-t">
                              <p>
                                <strong>Email:</strong> {b.email}
                              </p>
                              <p>
                                <strong>Phone:</strong> {b.phone || "N/A"}
                              </p>
                              <p>
                                <strong>Show:</strong>{" "}
                                {formatDate(b.date)} @{" "}
                                {formatTime(b.timing)}
                              </p>
                              <p>
                                <strong>Seats:</strong>{" "}
                                {b.seatNumbers
                                  ?.map(
                                    (s: any) => `R${s.row}-S${s.seat}`
                                  )
                                  .join(", ") || "N/A"}
                              </p>
                              <p>
                                <strong>Total Seats:</strong>{" "}
                                {b.totalSeatsSelected ||
                                  b.seatNumbers?.length ||
                                  0}
                              </p>
                              <p>
                                <strong>Chosen Method:</strong>{" "}
                                {b.collectorChangedFrom || "N/A"}
                              </p>
                              <p>
                                <strong>Paid Method:</strong>{" "}
                                {b.collectorType || "N/A"}
                              </p>
                              <p>
                                <strong>Amount:</strong> SEK {b.totalAmount}
                              </p>

                              {/* ✅ COMMENT MOBILE */}
                              <p>
                                <strong>Comment:</strong>{" "}
                                {b.paymentComment?.trim()
                                  ? b.paymentComment
                                  : "—"}
                              </p>

                              <div className="flex gap-2 pt-2">
                                {b.paymentStatus?.toLowerCase() ===
                                  "pending" && (
                                  <button
                                    onClick={() => {
                                      setPendingToggleIndex(i);
                                      setShowModal(true);
                                    }}
                                    className="flex-1 px-3 py-2 bg-orange-500 text-white rounded hover:bg-orange-600"
                                  >
                                    Mark as Paid
                                  </button>
                                )}

                                {b.paymentStatus?.toLowerCase() === "paid" && (
                                  <button
                                    onClick={() =>
                                      handleMarkUnpaid(b.bookingId, i)
                                    }
                                    className="flex-1 px-3 py-2 bg-red-600 text-white rounded hover:bg-red-700"
                                  >
                                    Mark Unpaid
                                  </button>
                                )}
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Confirm Modal */}
        {showModal && pendingToggleIndex !== null && (
          <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
            <div className="bg-white p-6 rounded-lg shadow-lg max-w-sm w-full mx-4">
              <h3 className="text-lg font-bold mb-4">Confirm Payment</h3>
              <p className="mb-6">
                Are you sure you want to mark booking{" "}
                <strong>
                  {bookings[pendingToggleIndex]?.bookingId}
                </strong>{" "}
                as paid?
              </p>
              <div className="flex justify-end gap-4">
                <button
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 border border-gray-300 rounded hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  onClick={confirmToggleStatus}
                  className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
                >
                  Confirm
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
