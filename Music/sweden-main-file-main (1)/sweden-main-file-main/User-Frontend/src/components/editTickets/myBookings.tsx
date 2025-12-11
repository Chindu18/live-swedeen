import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { backend_url } from "@/config";


interface SeatType {
    row: number;
    seat: number;
}

interface BookingType {
    bookingId: string;
    movieName: string;
    seatNumbers: SeatType[];
    totalAmount: number;
    date: string;
    paymentStatus: "pending" | "paid" | "failed";
    movieId: string;
    poster?: string;
}

const MyBookings: React.FC = () => {

    const navigate = useNavigate();

    const [bookings, setBookings] = useState<BookingType[]>([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState<"Upcoming" | "Watched">("Upcoming");

    // --- MODAL STATE ---
    const [showModal, setShowModal] = useState(false);
    const [selectedBooking, setSelectedBooking] = useState<BookingType | null>(null);

    useEffect(() => {
        fetchBookingsWithPosters();
    }, []);

    const fetchMoviePoster = async (movieId: string) => {
        try {
            const res = await axios.get(
                `${backend_url}/movie/getsinglemovie/${movieId}`
            );
            return res.data.data.posters[0] || "https://via.placeholder.com/100x120";
        } catch (error) {
            console.log(error);
            return "https://via.placeholder.com/100x120";
        }
    };

    const fetchBookingsWithPosters = async () => {
        try {
            const email = "chinraman.v@gmail.com";
            const res = await axios.get(
                `${backend_url}/api/bookings/by-email/${email}`
            );
            const bookingsData: BookingType[] = res.data.bookings;

            const bookingsWithPosters = await Promise.all(
                bookingsData.map(async (b) => ({
                    ...b,
                    poster: await fetchMoviePoster(b.movieId),
                }))
            );

            setBookings(bookingsWithPosters);
        } finally {
            setLoading(false);
        }
    };

    const handleCardClick = (booking: BookingType) => {
        if (activeTab !== "Upcoming") return;

        const showTime = new Date(booking.date).getTime();
        const now = new Date().getTime();

        const diffHours = (showTime - now) / (1000 * 60 * 60);

        console.log("Hours remaining:", diffHours);

        // If showtime is MORE THAN 24 hrs away → allow modify
        if (diffHours >= 24) {
            setSelectedBooking(booking);
            setShowModal(true);
        } else {
            alert("You cannot modify this booking. Modification allowed only before 24 hours of showtime.");
        }
    };


    const filteredBookings =
        activeTab === "Upcoming"
            ? bookings.filter((b) => new Date(b.date) >= new Date())
            : bookings.filter((b) => new Date(b.date) < new Date());

    if (loading) {
        return (
            <div className="flex justify-center mt-20 text-xl font-semibold">
                Loading bookings...
            </div>
        );
    }

    const handleModifySnacks = () => {
        if (!selectedBooking) return;

        const email = "chinraman.v@gmail.com"; // Use actual logged in user email
        const url = `/booking/${selectedBooking.bookingId}/${email}/editsnack`;

        navigate(url);
    };


    return (
        <div className="mx-auto max-w-5xl px-4 mt-10 mb-10">
            <h2 className="text-2xl font-bold mb-6">My Bookings</h2>

            {/* TAB BUTTONS */}
            <div className="flex justify-center mb-8">
                <div className="inline-flex rounded-lg border border-gray-300 p-1">
                    <button
                        onClick={() => setActiveTab("Upcoming")}
                        className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${activeTab === "Upcoming"
                                ? "bg-gradient-to-r from-[#0072ff] to-[#00c6a7] text-white"
                                : "text-gray-600 hover:text-gray-900"
                            }`}
                    >
                        Booked
                    </button>

                    <button
                        onClick={() => setActiveTab("Watched")}
                        className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${activeTab === "Watched"
                                ? "bg-gradient-to-r from-[#0072ff] to-[#00c6a7] text-white"
                                : "text-gray-600 hover:text-gray-900"
                            }`}
                    >
                        Watched
                    </button>
                </div>
            </div>

            {/* CARDS */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredBookings.map((b) => (
                    <div
                        key={b.bookingId}
                        onClick={() => handleCardClick(b)}
                        className={`grid grid-cols-[100px_1fr] gap-4 border rounded-lg p-4 shadow-sm transition cursor-pointer 
              ${activeTab === "Upcoming" ? "hover:shadow-lg hover:border-blue-400" : ""}`}
                    >
                        <img
                            src={b.poster}
                            alt={b.movieName}
                            className="w-full h-[120px] object-cover rounded-md"
                        />

                        <div>
                            <h3 className="text-lg font-semibold">{b.movieName}</h3>

                            <p className="text-sm mt-1 text-gray-600">
                                Booking ID: <strong>{b.bookingId}</strong>
                            </p>

                            <p className="text-sm mt-1 text-gray-600">
                                Date:{" "}
                                <strong>{new Date(b.date).toLocaleString()}</strong>
                            </p>

                            <p className="text-sm mt-1 text-gray-600">
                                Seats:{" "}
                                <strong>
                                    {b.seatNumbers.map((s) => `R${s.row}-S${s.seat}`).join(", ")}
                                </strong>
                            </p>

                            <p className="text-sm mt-1 text-gray-600">
                                Amount: <strong>₹{b.totalAmount}</strong>
                            </p>

                            <span
                                className={`inline-block mt-2 px-3 py-1 text-xs rounded-full ${b.paymentStatus === "paid"
                                        ? "bg-green-500 text-white"
                                        : b.paymentStatus === "pending"
                                            ? "bg-yellow-500 text-black"
                                            : "bg-red-500 text-white"
                                    }`}
                            >
                                {b.paymentStatus.toUpperCase()}
                            </span>
                        </div>
                    </div>
                ))}
            </div>


            {/* POPUP MODAL */}
            {showModal && selectedBooking && (
                <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
                    <div className="bg-white w-full max-w-4xl p-6 rounded-xl shadow-xl relative">

                        {/* CLOSE BUTTON */}
                        <button
                            onClick={() => setShowModal(false)}
                            className="absolute top-3 right-4 text-xl font-bold text-gray-700"
                        >
                            ✖
                        </button>

                        <h3 className="text-2xl font-bold mb-4">
                            Modify Booking - {selectedBooking.movieName}
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                            {/* LEFT - Modify Tickets */}
                            <div className="border rounded-lg p-4 shadow-sm">
                                <h4 className="text-xl font-semibold mb-3">Modify Tickets</h4>

                                <p className="text-gray-600 text-sm mb-2">
                                    Seats currently booked:
                                </p>

                                <p className="font-medium mb-4">
                                    {selectedBooking.seatNumbers.map((s) => `R${s.row}-S${s.seat}`).join(", ")}
                                </p>
                                <div className="flex gap-3">
                                    <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700">
                                        Add Seats
                                    </button>
                                    <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700">
                                        Remove Seats
                                    </button> </div>
                            </div>

                            {/* RIGHT - Modify Snacks */}
                            <div className="border rounded-lg p-4 shadow-sm">
                                <h4 className="text-xl font-semibold mb-3">Modify Snacks</h4>

                                <p className="text-gray-600 text-sm mb-4">
                                    Add / Remove snacks for your movie
                                </p>

                                <button
                                    onClick={handleModifySnacks}
                                    className="bg-orange-500 text-white px-4 py-2 rounded-md hover:bg-orange-600"
                                >
                                    Modify Snacks
                                </button>

                            </div>

                        </div>

                    </div>
                </div>
            )}
        </div>
    );
};

export default MyBookings;
