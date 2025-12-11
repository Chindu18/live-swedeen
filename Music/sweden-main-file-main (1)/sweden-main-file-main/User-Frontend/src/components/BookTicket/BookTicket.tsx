"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "@/hooks/use-toast";
import { Ticket, CreditCard, Film, FileText, MapPin, Building } from "lucide-react";
import { useParams } from "react-router-dom";
import BookingQR from "./BookingQR";
import TicketForm from "./TicketForm";
import OTPVerification from "./OTPVerification";
import SeatLayout from "./SeatLayout";
import { Movie, Show, BookingData } from "./types";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import { useNavigate } from "react-router-dom";
import { backend_url } from "../../config";

const backendurl = backend_url;

// Theater data - you can fetch this from backend or keep static
const THEATERS = [
  {
    id: 1,
    name: "ThumbaScreen",
    address: "Utbildningsvagen 2A, 147 40 Tumba, Sweden",
    description: "Main cinema hall with Dolby Atmos sound system",
  },
  // {
  //   id: 2,
  //   name: "CityCenter Cinema",
  //   address: "Storgatan 45, 111 29 Stockholm, Sweden",
  //   description: "Downtown location with IMAX screen",
  // },
  // {
  //   id: 3,
  //   name: "Nordic Film House",
  //   address: "Filmvägen 12, 171 41 Solna, Sweden",
  //   description: "Premium luxury seating and dining",
  // },
  // {
  //   id: 4,
  //   name: "Harbor View Theater",
  //   address: "Hamngatan 8, 211 22 Malmö, Sweden",
  //   description: "Waterfront location with panoramic views",
  // },
];

const formatTime = (timeString: string) => {
  const [hour, minute] = timeString.split(":");
  const date = new Date();
  date.setHours(Number(hour) || 0, Number(minute) || 0);
  return date.toLocaleTimeString(undefined, {
    hour: "numeric",
    minute: "2-digit",
  });
};

const formatDate = (dateString: string) => {
  const options = {
    weekday: "short",
    day: "numeric",
    month: "short",
  } as const;
  return new Date(dateString).toLocaleDateString(undefined, options);
};

const BookTicket: React.FC = () => {
  const { id } = useParams();
  const [ids, setids] = useState(id);
  console.log("movie id:", ids);

  // -------------------- State --------------------
  const [movie, setMovie] = useState<Movie>({
    title: "",
    cast: { hero: "", heroine: "", villain: "", supportArtists: [] },
    crew: {
      director: "",
      producer: "",
      musicDirector: "",
      cinematographer: "",
    },
    photos: [],
    shows: [],
    bookingOpenDays: 3,
  });

  const [selectedShowId, setSelectedShowId] = useState<number | null>(null);
  const [selectedSeats, setSelectedSeats] = useState<
    { seat: number; row: number }[]
  >([]);
  const [bookedSeats, setBookedSeats] = useState<number[]>([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [adult, setAdult] = useState(0);
  const [kids, setKids] = useState(0);
  const [ticketType, setTicketType] = useState<string>("");
  const [bookingData, setBookingData] = useState<any | null>(null);
  const [showQRModal, setShowQRModal] = useState(false);
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [Phone, setPhone] = useState("");
  const [selectedTheater, setSelectedTheater] = useState(THEATERS[0]); // Default to ThumbaScreen
  
  // OTP
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);

  // Terms and Conditions
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [showTermsDialog, setShowTermsDialog] = useState(false);

  // QR
  const [qr, setQr] = useState("");

  // Payment dialog (red/black/white)
  const [paymentDialogOpen, setPaymentDialogOpen] = useState(false);
  const [paymentDialog, setPaymentDialog] = useState<{
    title: string;
    message: string;
  }>({
    title: "",
    message: "",
  });

  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "null");

  const handleOrderSnack = () => {
    navigate(
      `/booking/${bookingData.bookingId}/${bookingData.email}/ordersnack`
    );
  };

   const getShowDateString = (show: any) => {
    // handles string OR Mongo {$date}
    if (typeof show.date === "string") return show.date;
    if (show.date?.$date) return show.date.$date;
    return "";
  };
  // -------------------- Fetch Movie --------------------
  const fetchMovie = async () => {
    try {
      if (!id) return;
      const response = await axios.get(
        `${backendurl}/movie/getsinglemovie/${id}`
      );
      setMovie(response.data.data);
    } catch (error) {
      console.error("Movie fetch error:", error);
    }
  };

  useEffect(() => {
    fetchMovie();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // -------------------- Fetch Booked Seats --------------------
  useEffect(() => {
    if (!selectedDate || !selectedTime || !selectedTheater) return;
    axios
      .get(`${backendurl}/api/bookedSeats`, {
        params: {
          date: selectedDate,
          timing: selectedTime,
          theaterId: selectedTheater.id
        },
      })
      .then((res) => setBookedSeats(res.data.data || []))
      .catch((err) => console.log(err));
  }, [selectedDate, selectedTime, selectedTheater]);

  useEffect(() => {
    setAdult(0);
    setKids(0);
    setSelectedSeats([]);
  }, [ticketType]);

  const selectedShow = movie.shows?.find((s: any) => {
    const dateStr = getShowDateString(s);
    return dateStr === selectedDate && s.time === selectedTime;
  });


  // -------------------- Ticket Price --------------------
  const getTicketPrice = (type: string) => {
    if (!selectedShow) return { adult: 0, kids: 0 };
    if (type === "online")
      return selectedShow.prices?.online ?? { adult: 0, kids: 0 };
    if (type === "video")
      return selectedShow.prices?.videoSpeed ?? { adult: 0, kids: 0 };

    const collector = selectedShow.collectors?.find(
      (c) => c.collectorName === type
    );
    if (collector) return { adult: collector.adult, kids: collector.kids };

    return { adult: 0, kids: 0 };
  };

  const ticketPrice = getTicketPrice(ticketType);
  const totalSeatsSelected = adult + kids;
  const calculateTotal = () =>
    adult * ticketPrice.adult + kids * ticketPrice.kids;

  // -------------------- Seat Selection --------------------
  const handleSeatClick = (seatNumber: number, rowNumber: number) => {
    if (bookedSeats.includes(seatNumber)) {
      toast({
        title: "Seat Unavailable",
        description: "This seat is already booked.",
        variant: "destructive",
      });
      return;
    }

    const alreadySelected = selectedSeats.some((s) => s.seat === seatNumber);

    if (alreadySelected) {
      setSelectedSeats(selectedSeats.filter((s) => s.seat !== seatNumber));
    } else {
      if (selectedSeats.length >= totalSeatsSelected) {
        toast({
          title: "Maximum Seats Selected",
          description: `You can only select ${totalSeatsSelected} seat(s).`,
          variant: "destructive",
        });
        return;
      }
      setSelectedSeats([...selectedSeats, { seat: seatNumber, row: rowNumber }]);
    }
  };

  // -------------------- Booking --------------------
  const handleBooking = async () => {
    // Check if terms are accepted
    if (!termsAccepted) {
      toast({
        title: "Terms Not Accepted",
        description: "Please accept the terms and conditions to proceed.",
        variant: "destructive",
      });
      return;
    }

    if ((selectedShow as any)?.isCancelled) {
      toast({
        title: "Show Cancelled",
        description: "This show is cancelled and cannot be booked.",
        variant: "destructive",
      });
      return;
    }


    if (
      !name ||
      !email ||
      selectedSeats.length !== totalSeatsSelected ||
      !ticketType ||
      !selectedShow ||
      !Phone ||
      !selectedTheater
    ) {
      toast({
        title: "Missing Info",
        description: "Please fill all fields and select seats.",
        variant: "destructive",
      });
      return;
    }

    // ✅ Auto-convert "video" → "video speed"
    const finalTicketType =
      ticketType.toLowerCase() === "video" ? "video speed" : ticketType;

    const booking: BookingData & any = {
      name,
      email,
      phone: Phone,
      date: selectedShow.date,
      timing: selectedShow.time,
      movieName: movie.title,
      seatNumbers: selectedSeats,
      paymentStatus: "pending",
      adult,
      kids,
      totalSeatsSelected,
      ticketType: finalTicketType, // ✅ use updated type
      seatLayoutSets,
      totalAmount: calculateTotal(),
      movieId: ids,
      theater: selectedTheater.name,
      theaterAddress: selectedTheater.address,
      theaterId: selectedTheater.id,
    };

    try {
      const res = await axios.post(`${backendurl}/api/addBooking`, booking);
      if (res.data.success) {
        setBookedSeats([...bookedSeats]);
        const qrValue = res.data.qrCode;
        setQr(String(qrValue));
        setBookingData({
          qrCode: res.data.qrCode,
          bookingId: res.data.bookingId,
          email: booking.email,
          data: res.data.data,
          theater: selectedTheater.name,
          theaterAddress: selectedTheater.address,
        });

        setShowQRModal(true);
        toast({
          title: "Booking Successful!",
          description: `Your ticket has been booked at ${selectedTheater.name}.`,
        });

        // Reset form
        setAdult(0);
        setKids(0);
        setTicketType("");
        setPhone("");
      }
    } catch (err: any) {
      toast({
        title: "Booking Failed",
        description: err.response?.data?.message || "Something went wrong",
        variant: "destructive",
      });
    }
  };

  // -------------------- OTP --------------------
  const sendOtp = async () => {
    // Check if terms are accepted before sending OTP
    if (!termsAccepted) {
      toast({
        title: "Terms Not Accepted",
        description: "Please accept the terms and conditions to proceed.",
        variant: "destructive",
      });
      return;
    }

    if (!email) {
      toast({
        title: "Enter Email",
        description: "Please enter your email first.",
        variant: "destructive",
      });
      return;
    }
    try {
      await axios.post(`${backendurl}/otp/send-otp`, { email });
      setOtpSent(true);
      toast({ title: "OTP Sent", description: "Check your email." });
    } catch {
      toast({
        title: "Failed to send OTP",
        description: "Try again.",
        variant: "destructive",
      });
    }
  };

 

  const verifyOtp = async () => {
    // Check if terms are accepted before verifying OTP
    if (!termsAccepted) {
      toast({
        title: "Terms Not Accepted",
        description: "Please accept the terms and conditions to proceed.",
        variant: "destructive",
      });
      return;
    }

    try {
      const res = await axios.post(`${backendurl}/otp/verify-otp`, {
        email,
        otp,
      });
      if (res.data.success) {
        setOtpVerified(true);
        toast({
          title: "OTP Verified",
          description: "You can now book your tickets.",
        });
      } else {
        toast({
          title: "Invalid OTP",
          description: res.data.message,
          variant: "destructive",
        });
      }
    } catch {
      toast({
        title: "Verification Failed",
        description: "Try again.",
        variant: "destructive",
      });
    }
  };

  // -------------------- Seat Layout --------------------
  const seatLayoutSets = [
    [19, 19, 21, 21, 21, 21, 21, 21],
    [19, 19, 19, 19, 19, 19, 19, 19, 19],
    [7],
  ];

  const futureShows = (movie.shows || []).filter((show: Show) => {
    try {
      const dateStr = getShowDateString(show);
      const [hours, minutes] = show.time.includes(":")
        ? show.time.split(":").map(Number)
        : [0, 0];

      const showDateTime = new Date(dateStr);
      showDateTime.setHours(hours, minutes, 0, 0);

      return showDateTime >= new Date(); // keep future shows only
    } catch {
      return false;
    }
  });


  // -------------------- Helpers: open payment dialog --------------------
  const openPaymentDialog = (mode: string) => {
    if (mode === "online") {
      setPaymentDialog({
        title: "Online Payment Selected",
        message:
          "Thank you for selecting online mode. Let's follow up with bank details...",
      });
    } else {
      setPaymentDialog({
        title: "Payment Mode Selected",
        message: `Thank you for selecting ${mode}. Please make this payment within 24 hours.`,
      });
    }
    setPaymentDialogOpen(true);
  };

  // -------------------- Theater Selection Card --------------------
  const TheaterSelectionCard = () => (
    <Card className="border-2 border-border shadow-xl">
      <CardHeader className="bg-gradient-to-r from-[#0072ff] to-[#00c6a7] text-white">
        <CardTitle className="text-2xl flex items-center gap-3">
          <Building className="w-6 h-6" /> Select Theater & Location
        </CardTitle>
      </CardHeader>
      <CardContent className="p-6 space-y-4">
        <div className="space-y-3">
          {THEATERS.map((theater) => (
            <div
              key={theater.id}
              className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${selectedTheater.id === theater.id
                ? "border-[#00c6a7] bg-blue-50"
                : "border-border hover:border-[#00c6a7]"
                }`}
              onClick={() => setSelectedTheater(theater)}
            >
              <div className="flex items-start gap-3">
                <div className={`p-2 rounded-full ${selectedTheater.id === theater.id ? 'bg-[#00c6a7] text-white' : 'bg-gray-100'}`}>
                  <Building className="w-4 h-4" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-lg">{theater.name}</h3>
                    {selectedTheater.id === theater.id && (
                      <span className="bg-[#00c6a7] text-white text-xs px-2 py-1 rounded-full">
                        Selected
                      </span>
                    )}
                  </div>
                  <div className="flex items-start gap-2 mt-2">
                    <MapPin className="w-4 h-4 text-gray-500 mt-0.5" />
                    <p className="text-sm text-gray-600">{theater.address}</p>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">{theater.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Selected Theater Info */}
        {selectedTheater && (
          <div className="mt-4 p-4 bg-gradient-to-r from-blue-50 to-green-50 rounded-lg border border-blue-200">
            <h4 className="font-bold text-lg mb-2 flex items-center gap-2">
              <Building className="w-5 h-5 text-[#0072ff]" />
              Selected: {selectedTheater.name}
            </h4>
            <div className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-gray-500 mt-0.5" />
              <p className="text-sm">{selectedTheater.address}</p>
            </div>
            <p className="text-xs text-gray-600 mt-2">{selectedTheater.description}</p>
          </div>
        )}
      </CardContent>
    </Card>
  );

  // -------------------- UI --------------------
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-background py-12">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-12">
          <h1 className="text-6xl font-bold text-foreground mb-4">
            Book Your Tickets for{" "}
            <span className="text-[#0078f8] decoration-wavy">
              {movie.title}
            </span>
          </h1>
          <div className="w-32 h-1 bg-gradient-to-r from-[#0072ff] to-[#00c6a7] text-white mx-auto rounded-full"></div>
          <p className="text-muted-foreground mt-4">
            Select your theater, seats and complete your booking
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Left Column: Theater, Booking Form, Payment */}
          <div className="lg:col-span-2 space-y-6">
            {/* Theater Selection */}
            <TheaterSelectionCard />

            {/* Booking Form */}
            <Card className="border-2 border-border shadow-xl">
              <CardHeader className="bg-gradient-to-r from-[#0072ff] to-[#00c6a7] text-white">
                <CardTitle className="text-3xl flex items-center gap-3">
                  <Ticket className="w-8 h-8" /> Booking Details
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-6">
                <TicketForm
                  name={name}
                  email={email}
                  phone={Phone}
                  setName={setName}
                  setEmail={setEmail}
                  setPhone={setPhone}
                />
                <div>
                  <Label className="flex items-center gap-2 text-lg">
                    <Film className="w-5 h-5 text-[#00c7a9]" />
                    Shows at {selectedTheater.name}
                    <span className="text-sm text-gray-400">
                      (select the show)
                    </span>
                  </Label>

                  <div>
                    {futureShows.map((show, index) => {
                      const isCancelled = (show as any).isCancelled;  // backend flag
                      const dateStr = getShowDateString(show);

                      return (
                        <button
                          key={index}
                          disabled={isCancelled}
                          onClick={() => {
                            if (isCancelled) return; // safety
                            setSelectedShowId(index);
                            setSelectedDate(dateStr);
                            setSelectedTime(show.time);
                          }}
                          className={`
        m-2 px-6 py-3 rounded-lg border transition-all relative
        ${isCancelled
                              ? "bg-red-100 text-red-700 border-red-400 cursor-not-allowed opacity-70"
                              : selectedShowId === index
                                ? "bg-[#00c7a9] text-white"
                                : "border-border hover:border-[#00c7a9]"
                            }
      `}
                          title={isCancelled ? "This show has been cancelled" : ""}
                        >
                          <p className="font-semibold">{show.time}</p>
                          <p className="text-sm">{formatDate(dateStr)}</p>

                          {isCancelled && (
                            <span className="absolute -top-2 -right-2 bg-red-600 text-white text-[10px] px-2 py-0.5 rounded-full font-bold">
                              Cancelled
                            </span>
                          )}
                        </button>
                      );
                    })}

                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Payment Method */}
            <Card className="border-2 border-border shadow-xl">
              <CardHeader className="bg-gradient-to-r from-[#0072ff] to-[#00c6a7] text-white">
                <CardTitle className="text-3xl flex items-center gap-3">
                  <CreditCard className="w-8 h-8 tracking-widest" /> Payment
                  Method
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                {selectedShow && (
                  <div className="flex flex-wrap gap-4">
                    <button
                      onClick={() => {
                        setTicketType("online");
                        openPaymentDialog("online");
                      }}
                      className={`px-6 py-3 rounded-lg font-semibold border-2 ${ticketType === "online"
                        ? "bg-[#00c7a9] text-white"
                        : "hover:border-[#00c7a9]"
                        }`}
                    >
                      Online Payment
                    </button>
                    <button
                      onClick={() => {
                        setTicketType("video");
                        openPaymentDialog("video");
                      }}
                      className={`px-6 py-3 rounded-lg font-semibold border-2 ${ticketType === "video"
                        ? "bg-[#00c7a9] text-white"
                        : "hover:border-[#00c7a9]"
                        }`}
                    >
                      Video Speed
                    </button>
                    {selectedShow.collectors?.map((c) => (
                      <button
                        key={c._id}
                        onClick={() => {
                          setTicketType(c.collectorName);
                          openPaymentDialog(c.collectorName);
                        }}
                        className={`px-6 py-3 rounded-lg font-semibold border-2 ${ticketType === c.collectorName
                          ? "bg-[#00c7a9] text-white"
                          : "hover:border-[#00c7a9]"
                          }`}
                      >
                        {c.collectorName}
                      </button>
                    ))}
                  </div>
                )}

                {ticketType && (
                  <div className="space-y-4 border-2 border-border p-4 rounded-lg">
                    <div className="flex justify-between items-center">
                      <Label>Adult (SEK{ticketPrice.adult})</Label>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setAdult(Math.max(adult - 1, 0))}
                          className="px-3 py-1 bg-gray-200 rounded"
                        >
                          -
                        </button>
                        <span>{adult}</span>
                        <button
                          onClick={() => setAdult(adult + 1)}
                          className="px-3 py-1 bg-gray-200 rounded"
                        >
                          +
                        </button>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <Label>Extras (SEK{ticketPrice.kids})</Label>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setKids(Math.max(kids - 1, 0))}
                          className="px-3 py-1 bg-gray-200 rounded"
                        >
                          -
                        </button>
                        <span>{kids}</span>
                        <button
                          onClick={() => setKids(kids + 1)}
                          className="px-3 py-1 bg-gray-200 rounded"
                        >
                          +
                        </button>
                      </div>
                    </div>
                    <div className="flex justify-between items-center mt-4">
                      <span className="font-bold">Total Amount:</span>
                      <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#0072ff] to-[#00c6a7]">
                        SEK {calculateTotal()}
                      </span>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Terms and Conditions Checkbox Card */}
            <Card className="border-2 border-border shadow-xl">
              <CardHeader className="bg-gradient-to-r from-[#0072ff] to-[#00c6a7] text-white">
                <CardTitle className="text-2xl flex items-center gap-3">
                  <FileText className="w-6 h-6" /> Terms & Conditions
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <input
                      type="checkbox"
                      id="terms"
                      checked={termsAccepted}
                      onChange={(e) => setTermsAccepted(e.target.checked)}
                      className="mt-1 h-5 w-5 rounded border-gray-300 text-[#00c6a7] focus:ring-[#00c6a7]"
                    />
                    <div className="space-y-1">
                      <label
                        htmlFor="terms"
                        className="text-sm font-semibold cursor-pointer"
                      >
                        I accept the Terms and Conditions
                      </label>
                      <p className="text-xs text-muted-foreground">
                        By checking this box, you agree to our terms of service
                        and privacy policy.
                      </p>
                      <button
                        type="button"
                        onClick={() => setShowTermsDialog(true)}
                        className="text-sm text-[#00c6a7] hover:underline font-medium"
                      >
                        View full terms and conditions
                      </button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* OTP & Booking (DESKTOP ONLY) */}
            <div className="hidden lg:block border-2 border-border rounded-lg p-6">
              <OTPVerification
                email={email}
                otp={otp}
                setOtp={setOtp}
                otpSent={otpSent}
                otpVerified={otpVerified}
                termsAccepted={termsAccepted}
                sendOtp={sendOtp}
                verifyOtp={verifyOtp}
              />
             {user ? (
  <Button
    onClick={handleBooking}
    className="w-full bg-gradient-to-r from-[#0072ff] to-[#00c6a7] text-white font-bold text-2xl py-6 rounded-xl mt-4"
    disabled={!otpVerified || !termsAccepted}
  >
    Book Now at {selectedTheater.name}
  </Button>
) : (
  <Button
    onClick={() => toast({ title: "Login Required", description: "Please log in to book tickets.", variant: "destructive" })}
    className="w-full bg-gray-400 text-white font-bold text-2xl py-6 rounded-xl mt-4 cursor-not-allowed"
  >
    Login to Book
  </Button>
)}

            </div>
          </div>

          {/* Right Column: Seat Layout */}
          <div className="lg:col-span-3">
            <Card className="border-2 border-border shadow-2xl">
              <CardHeader className="bg-gradient-to-r from-cinema-black to-secondary text-white">
                <CardTitle className="text-2xl text-center sm:text-left">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <span>Select Your Seats</span>
                    <div className="text-sm font-normal bg-white/10 px-3 py-1 rounded-full">
                      Theater: {selectedTheater.name}
                    </div>
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="mb-8">
                  <div className="bg-gradient-to-r from-transparent via-[#0078f7] to-transparent h-1 rounded-full mb-3"></div>
                  <p className="text-center font-bold">THIS IS THE SCREEN</p>
                  <p className="text-center text-sm text-gray-500 mt-1">
                    {selectedTheater.name} • {selectedTheater.address}
                  </p>
                </div>
                <SeatLayout
                  seatLayoutSets={[
                    [19],
                    [19],
                    [21],
                    [21],
                    [21],
                    [21],
                    [21],
                    [21],

                    [19],
                    [19],
                    [19],
                    [19],
                    [19],
                    [19],
                    [19],
                    [19],
                    [19],
                    [7],
                  ]}
                  bookedSeats={bookedSeats}
                  selectedSeats={selectedSeats}
                  onSeatClick={handleSeatClick}
                />
              </CardContent>
            </Card>

            {/* Terms & OTP & Booking (MOBILE/TAB ONLY) */}
            <div className="block lg:hidden border-2 border-border rounded-lg p-6 mt-6">
              {/* Terms Checkbox for Mobile */}
              <div className="mb-6 p-4 border border-border rounded-lg bg-card">
                <div className="flex items-start space-x-3">
                  <input
                    type="checkbox"
                    id="terms-mobile"
                    checked={termsAccepted}
                    onChange={(e) => setTermsAccepted(e.target.checked)}
                    className="mt-1 h-5 w-5 rounded border-gray-300 text-[#00c6a7] focus:ring-[#00c6a7]"
                  />
                  <div className="space-y-1">
                    <label
                      htmlFor="terms-mobile"
                      className="text-sm font-semibold cursor-pointer"
                    >
                      I accept the Terms and Conditions
                    </label>
                    <p className="text-xs text-muted-foreground">
                      By checking this box, you agree to our terms of service
                      and privacy policy.
                    </p>
                    <button
                      type="button"
                      onClick={() => setShowTermsDialog(true)}
                      className="text-sm text-[#00c6a7] hover:underline font-medium"
                    >
                      View full terms
                    </button>
                  </div>
                </div>
              </div>

              {/* OTP Verification for Mobile */}
              <OTPVerification
                email={email}
                otp={otp}
                setOtp={setOtp}
                otpSent={otpSent}
                otpVerified={otpVerified}
                termsAccepted={termsAccepted}
                sendOtp={sendOtp}
                verifyOtp={verifyOtp}
              />
              <Button
                onClick={handleBooking}
                className="w-full bg-gradient-to-r from-[#0072ff] to-[#00c6a7] text-white font-bold text-2xl py-6 rounded-xl mt-4"
                disabled={!otpVerified || !termsAccepted}
              >
                Book Now at {selectedTheater.name}
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* ✅ QR Modal - Updated to show theater info */}
      <BookingQR
        open={showQRModal}
        onClose={() => setShowQRModal(false)}
        bookingData={bookingData}
      />

      {/* ✅ Payment Mode Dialog */}
      <Dialog open={paymentDialogOpen} onOpenChange={setPaymentDialogOpen}>
        <DialogContent
          className="
            sm:max-w-md
            p-0
            rounded-2xl
            overflow-hidden
            bg-white
            border border-[#060606]/20
            shadow-2xl
          "
        >
          {/* Top bar (black) */}
          <div className="flex items-center justify-between bg-[#060606] px-5 py-3">
            <div className="inline-flex items-center gap-2">
              <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-[#E54343] px-2 text-[10px] font-extrabold uppercase tracking-wide text-white">
                {paymentDialog.title?.toLowerCase().includes("online")
                  ? "Online"
                  : "Payment"}
              </span>
              <DialogTitle className="text-white text-sm md:text-base font-extrabold tracking-wide">
                {paymentDialog.title}
              </DialogTitle>
            </div>
            <DialogClose asChild>
              <button
                className="inline-flex h-8 w-8 items-center justify-center rounded-md text-white/80 hover:text-white hover:bg-white/10 transition"
                aria-label="Close"
              >
                ×
              </button>
            </DialogClose>
          </div>

          {/* Body */}
          <div className="px-6 py-5">
            <DialogDescription
              className="
                text-[#060606]
                text-[15px]
                md:text-base
                font-semibold
                leading-relaxed
              "
            >
              {paymentDialog.message}
            </DialogDescription>
            <div className="mt-4 p-3 bg-blue-50 rounded-lg">
              <p className="text-sm text-gray-700">
                <strong>Theater:</strong> {selectedTheater.name}
              </p>
              <p className="text-xs text-gray-600 mt-1">
                {selectedTheater.address}
              </p>
            </div>
          </div>

          {/* Divider */}
          <div className="h-px bg-[#060606]/10" />

          {/* Footer */}
          <DialogFooter className="px-6 py-4 flex items-center justify-end gap-2">
            <Button
              onClick={() => setPaymentDialogOpen(false)}
              className="bg-[#060606] text-white hover:bg-black"
            >
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* ✅ Terms and Conditions Dialog */}
      <Dialog open={showTermsDialog} onOpenChange={setShowTermsDialog}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl flex items-center gap-2">
              <FileText className="w-6 h-6" />
              Terms and Conditions
            </DialogTitle>
            <DialogDescription className="text-sm text-muted-foreground">
              Please read these terms carefully before proceeding with your booking
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <p className="text-sm text-foreground font-semibold">
              By proceeding with the booking, you agree to the following terms and conditions:
            </p>

            <ol className="space-y-3 text-sm text-foreground">
              <li>1. All ticket sales are final. No refunds or exchanges will be issued.</li>
             
              <li>2. You must arrive at least 15 minutes before the showtime.</li>
             
              
              <li>3. The cinema reserves the right to refuse admission.</li>
              <li>4. Smoking, vaping, and the use of electronic cigarettes are strictly prohibited.</li>
              <li>5. Recording of the film is strictly prohibited and may result in legal action.</li>
              <li>6. Outside food and drinks are not permitted in the cinema.</li>
              <li>7. The management reserves the right to cancel or modify shows without prior notice.</li>
              <li>8. In case of cancellation, tickets will be refunded or exchanged as per cinema policy.</li>
              <li>9. You are responsible for your personal belongings.</li>
              <li>10. By providing your email and phone number, you agree to receive booking confirmations and promotional offers.</li>
              <li>11. Theater selection is final and cannot be changed after booking.</li>
              <li>12. Tickets are valid only for the selected theater location.</li>
            </ol>
          </div>

          <DialogFooter>
            <Button
              onClick={() => {
                setTermsAccepted(true);
                setShowTermsDialog(false);
              }}
              className="bg-[#00c6a7] text-white hover:bg-[#00b397]"
            >
              Accept & Close
            </Button>
            <Button
              variant="outline"
              onClick={() => setShowTermsDialog(false)}
            >
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* ✅ Show "Order Snacks" only after successful booking */}
      {bookingData?.bookingId && (
        <div className="fixed inset-0 flex items-center justify-center z-50">
          {/* Semi-transparent background overlay */}
          <div className="absolute inset-0 bg-black/40"></div>

          {/* Centered badge */}
          <div className="relative flex flex-col items-center bg-white p-8 md:p-12 rounded-3xl shadow-2xl border border-gray-200 animate-bounce max-w-sm w-full md:max-w-lg z-50">
            <div className="mb-4 p-3 bg-blue-50 rounded-lg w-full">
              <p className="text-sm font-semibold text-gray-700">
                🎬 {selectedTheater.name}
              </p>
              <p className="text-xs text-gray-600">{selectedTheater.address}</p>
            </div>
            <p className="text-gray-800 font-extrabold mb-6 text-center text-lg md:text-2xl">
              🎉 Booking Successful!
              <br />
              Ready to order some snacks?
            </p>
            <button
              onClick={handleOrderSnack}
              className="bg-gradient-to-r from-[#007bff] via-[#00c6ff] to-[#00e0a8] hover:opacity-90 text-white font-bold px-10 py-4 md:px-14 md:py-5 rounded-full shadow-lg transition-all text-base md:text-lg"
            >
              🍿 Order Snacks
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default BookTicket;