import Booking from "../Models/Booking.js";
import Movie from "../Models/Movies.js";
import multer from "multer";
import { v2 as cloudinary } from "cloudinary";
import { CloudinaryStorage } from "multer-storage-cloudinary";
import QRCode from "qrcode";
import { Resend } from "resend";
import { v4 as uuidv4 } from "uuid";
import MovieGroup from "../Models/currentMovie.js";
import Blockedseats from "../Models/blocked.js";
import auth from "../Models/users.js"
import CampaignMail from "../Models/campaignmail.js"
import CampaignStatus from "../Models/CampaignStatus.js"
import Brevo from "@getbrevo/brevo";

import { TransactionalEmailsApi, SendSmtpEmail } from "@getbrevo/brevo";


const resend = new Resend(process.env.BREVO_API_KEY);
const brevoClient = new Brevo.TransactionalEmailsApi();
brevoClient.authentications["apiKey"].apiKey = process.env.BREVO_API_KEY;

// ============= Cloudinary Configuration =============
cloudinary.config({
  cloud_name: "dpery9ryf",
  api_key: process.env.api_key,
  api_secret: process.env.api_pass,
});

// ============= Multer Storage Setup (Cloudinary) =============
const storage = new CloudinaryStorage({
  cloudinary,
  params: async (req, file) => {
    // Posters
    if (file.fieldname === "photos") {
      return {
        folder: "movies/posters",
        allowed_formats: ["jpg", "jpeg", "png", "webp"],
      };
    }

    // Cast images: castImages[actor], castImages[actress]...
    const castMatch = file.fieldname.match(/^castImages\[(.+)\]$/);
    if (castMatch) {
      const role = castMatch[1]; // actor / actress / villan / supporting
      return {
        folder: `movies/cast/${role}`,
        allowed_formats: ["jpg", "jpeg", "png", "webp"],
      };
    }

    // Crew images: crewImages[director], crewImages[producer]...
    const crewMatch = file.fieldname.match(/^crewImages\[(.+)\]$/);
    if (crewMatch) {
      const role = crewMatch[1]; // director / producer / musicDirector / cinematographer
      return {
        folder: `movies/crew/${role}`,
        allowed_formats: ["jpg", "jpeg", "png", "webp"],
      };
    }

    // fallback
    return {
      folder: "movies/others",
      allowed_formats: ["jpg", "jpeg", "png", "webp"],
    };
  },
});

// ✅ IMPORTANT: use .any() so multer accepts all fieldnames
export const uploadMovieFiles = multer({ storage }).any();





export const addBooking = async (req, res) => {
  try {
    let {
      name,
      email,
      date,
      timing,
      seatNumbers,
      movieName,
      kids,
      adult,
      totalAmount,
      paymentStatus,
      phone,
      totalSeatsSelected,
      ticketType,
      seatLayoutSets,
      movieId
    } = req.body;

    // 🧩 Step 1: Validate required fields
    if (
      !name ||
      !email ||
      !date ||
      !timing ||
      !seatNumbers ||
      !movieName ||
      !phone ||
      !totalAmount ||
      !ticketType ||
      !seatLayoutSets
    ) {
      return res.status(400).json({
        success: false,
        message: "❌ All fields are required. Please fill every detail properly.",
      });
    }

    // 🧩 Step 2: Validate seat layout format
    if (!Array.isArray(seatLayoutSets)) {
      return res.status(400).json({
        success: false,
        message: "❌ Seat layout format invalid.",
      });
    }

    // 🧩 Step 3: Normalize ticketType ("video speed" → "videoSpeed")
    const normalizedType = ticketType.toLowerCase().replace(/\s+/g, "");
    if (normalizedType === "videospeed" || normalizedType === "video") {
      ticketType = "videoSpeed";
    } else {
      ticketType = ticketType.trim();
    }

    // 🧩 Step 4: Fetch existing bookings
    const existingBookings = await Booking.find({ date, timing });
    const bookedSeats = existingBookings.flatMap((b) => b.seatNumbers);

    // 🧩 Step 5: Get blocked seats
    const blockedDocs = await Blockedseats.find();
    const blockedSeats = blockedDocs.flatMap((doc) => doc.blockedseats);
    const unavailableSeats = [...bookedSeats, ...blockedSeats];

    // 🧩 Step 6: Normalize selected seats
    const selectedSeatNumbers = seatNumbers.map((s) =>
      typeof s === "object" ? s.seat : s
    );

    const overlap = selectedSeatNumbers.some((seat) =>
      unavailableSeats.includes(seat)
    );

    if (overlap) {
      return res.status(400).json({
        success: false,
        message:
          "❌ Booking failed — Some of your selected seats were just booked!",
      });
    }

    // 🧩 Step 7: Generate booking ID
    const bookingId = "BKG-" + uuidv4().split("-")[0].toUpperCase();

    // Helper functions
    function formatDate(date) {
      const d = new Date(date);
      return d.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      });
    }

    function formatTime(time) {
      const [hour, minute] = time.split(":");
      const date = new Date();
      date.setHours(parseInt(hour), parseInt(minute));
      return date.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      });
    }


    // 🧩 Step 8: Map seat details
    let seatCounter = 1;
    const seatDetails = [];
    seatLayoutSets.forEach((row, rowIndex) => {
      const totalSeatsInRow = row[0];
      for (let i = 0; i < totalSeatsInRow; i++) {
        if (selectedSeatNumbers.includes(seatCounter)) {
          seatDetails.push({ row: rowIndex + 1, seat: seatCounter });
        }
        seatCounter++;
      }
    });

    // 🧩 Step 9: Format seats for email
    const formattedSeats = seatNumbers
      .map((s) => `R${s.row}-S${s.seat}`)
      .join(", ");

    // 🧩 Step 10: Generate QR Code
    const qrPayload = {
      bookingId,
      name,
      movieName,
      date,
      timing,
      seatDetails,
      totalAmount,
      paymentStatus,
      ticketType,

    };
    const qrDataUrl = await QRCode.toDataURL(JSON.stringify(qrPayload));
    const base64QR = qrDataUrl.split(",")[1];
    const collectorChangedFrom = ticketType;
    // 🧩 Step 11: Save booking
    const booking = new Booking({
      bookingId,
      name,
      email,
      phone,
      date,
      timing,
      movieName,
      seatNumbers,
      seatDetails,
      kids,
      adult,
      totalAmount,
      totalSeatsSelected: totalSeatsSelected || selectedSeatNumbers.length,
      ticketType,
      paymentStatus,
      collectorChangedFrom,
      movieId
    });

    await booking.save();
    // Save email to CampaignMail (skip if already exists)
    try {
      await CampaignMail.updateOne(
        { email: email }, // find by email
        { email: email }, // set email
        { upsert: true }  // insert if not exist
      );
    } catch (err) {
      console.error("❌ Failed to save email in CampaignMail:", err.message);
    }


    //     // 🧩 Step 12: Send confirmation email
    //     await resend.emails.send({
    //       from: "Sweden Tamil Flim <noreply@tamilmovie.no>",
    //       to: email,
    //       subject: `🎬 YourSweden Tamil Flim Booking Confirmation — ${bookingId}`,

    // // Example inside resend.emails.send()
    // html: `
    //   <div style="font-family: 'Segoe UI', Roboto, Arial, sans-serif; background-color: #f1f3f6; padding: 30px;">
    //     <div style="max-width: 640px; margin: auto; background: #ffffff; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); overflow: hidden;">

    //       <!-- Header -->
    //       <div style="background: linear-gradient(135deg, #007bff, #00c6ff, #00e0a8); padding: 22px 0; text-align: center;">
    //         <h2 style="color: #ffffff; font-size: 22px; margin: 0; font-weight: 600; letter-spacing: 0.5px;">
    //           Booking Confirmation
    //         </h2>
    //       </div>

    //       <!-- Body -->
    //       <div style="padding: 30px 35px; color: #111; line-height: 1.6;">
    //         <p style="margin: 0 0 12px;">Hello <strong>${name}</strong>,</p>
    //         <p style="margin: 0 0 20px;">
    //           Your booking for the movie below has been successfully confirmed.  
    //           Please review your details carefully before your showtime.
    //         </p>

    //         <!-- Booking Details -->
    //         <div style="background: #f9fafc; border: 1px solid #e4e6eb; border-radius: 8px; padding: 20px;">
    //           <p><strong style="color:#0078d7;">🎬 Movie Name:</strong> ${movieName}</p>
    //           <p><strong style="color:#0078d7;"> Date:</strong> ${formatDate(date)}</p>
    //           <p><strong style="color:#0078d7;"> Time:</strong> ${timing}</p>
    //           <p><strong style="color:#0078d7;"> PaymentStatus:</strong> ${paymentStatus}</p>
    //           <p><strong style="color:#0078d7;"> Seat Numbers:</strong> ${formattedSeats}</p>
    //           <p><strong style="color:#0078d7;"> Adults:</strong> ${adult || 0}</p>
    //           <p><strong style="color:#0078d7;"> Extras:</strong> ${kids || 0}</p>
    //           <p><strong style="color:#0078d7;"> Payment Mode:</strong> ${ticketType}</p>
    //           <p><strong style="color:#0078d7;"> Total Amount:</strong> SEK ${totalAmount}</p>
    //           <p><strong style="color:#0078d7;"> Phone:</strong> ${phone}</p>
    //         </div>



    //         <hr style="border: none; border-top: 1px solid #ddd; margin: 30px 0;">

    //         <p style="font-size: 13px; color: #222; text-align: center;">
    //           <strong>Booking ID:</strong> ${bookingId}
    //         </p>
    //       </div>

    //       <!-- Footer -->
    //       <div style="background: #0a1f44; text-align: center; padding: 15px 0;">
    //         <p style="color: #ffffff; font-size: 12px; margin: 0;">
    //           © ${new Date().getFullYear()} Sweden Tamil Flim — All Rights Reserved
    //         </p>
    //       </div>

    //     </div>
    //   </div>
    // `




    // ,
    //       attachments: [
    //         { filename: "qrcode.png", content: base64QR, content_id: "qrcode" },
    //       ],
    //     });


    // 🧩 Step 12: Send confirmation email using Brevo

    const brevoClient = new Brevo.TransactionalEmailsApi();
    brevoClient.authentications["apiKey"].apiKey = process.env.BREVO_API_KEY;

    const emailData = {
      sender: { name: "Sweden Tamil Flim", email: process.env.BREVO_EMAIL },
      to: [{ email }],
      subject: `🎬 Your Sweden Tamil Flim Booking Confirmation — ${bookingId}`,
      htmlContent: `
    <div style="font-family: 'Segoe UI', Roboto, Arial, sans-serif; background-color: #f1f3f6; padding: 30px;">
      <div style="max-width: 640px; margin: auto; background: #ffffff; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); overflow: hidden;">
        <div style="background: linear-gradient(135deg, #007bff, #00c6ff, #00e0a8); padding: 22px 0; text-align: center;">
          <h2 style="color: #ffffff; font-size: 22px; margin: 0;">Booking Confirmation</h2>
        </div>
        <div style="padding: 30px 35px; color: #111; line-height: 1.6;">
          <p>Hello <strong>${name}</strong>,</p>
          <p>Your booking for the movie below has been successfully confirmed.</p>
          <div style="background: #f9fafc; border: 1px solid #e4e6eb; border-radius: 8px; padding: 20px;">
            <p><strong>🎬 Movie Name:</strong> ${movieName}</p>
            <p><strong>Date:</strong> ${formatDate(date)}</p>
            <p><strong>Time:</strong> ${timing}</p>
            <p><strong>PaymentStatus:</strong> ${paymentStatus}</p>
            <p><strong>Seat Numbers:</strong> ${formattedSeats}</p>
            <p><strong>Adults:</strong> ${adult || 0}</p>
            <p><strong>Extras:</strong> ${kids || 0}</p>
            <p><strong>Payment Mode:</strong> ${ticketType}</p>
            <p><strong>Total Amount:</strong> SEK ${totalAmount}</p>
            <p><strong>Phone:</strong> ${phone}</p>
          </div>
          <hr style="border: none; border-top: 1px solid #ddd; margin: 30px 0;">
          <p style="text-align: center;"><strong>Booking ID:</strong> ${bookingId}</p>
        </div>
        <div style="background: #0a1f44; text-align: center; padding: 15px 0;">
          <p style="color: #ffffff; font-size: 12px; margin: 0;">
            © ${new Date().getFullYear()} Sweden Tamil Flim — All Rights Reserved
          </p>
        </div>
      </div>
    </div>
  `,
      attachment: [
        {
          name: "qrcode.png",
          content: base64QR,
        },
      ],
    };

    await brevoClient.sendTransacEmail(emailData);


    // 🧩 Step 13: Final response
    return res.status(201).json({
      success: true,
      message: "✅ Booking successful and email sent!",
      data: booking,
      bookingId,
      qrCode: qrDataUrl,
    });
  } catch (error) {
    console.error("❌ Booking error:", error);
    return res.status(500).json({
      success: false,
      message: "❌ Booking failed — " + error.message,
    });
  }
};





// ---------------- Get Booked Seats ----------------
export const getBookedSeats = async (req, res) => {
  const { date, timing } = req.query;
  try {
    const bookings = await Booking.find({ date, timing });

    // Extract only seat numbers (not row objects)
    const bookedSeats = bookings.flatMap((b) =>
      b.seatNumbers.map((s) => s.seat)
    );

    // Include blocked seats
    const blockedDocs = await Blockedseats.find();
    const blockedSeats = blockedDocs.flatMap((doc) => doc.blockedseats);

    // Merge both
    const unavailableSeats = [...bookedSeats, ...blockedSeats];

    res.json({
      success: true,
      message: "Fetched unavailable seats successfully",
      data: unavailableSeats,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};













export const updatemovie = async (req, res) => {
  try {
    const { id } = req.params;

    const {
      hero,
      heroine,
      villain,
      supportArtists,
      director,
      producer,
      musicDirector,
      cinematographer,
      trailer,
      showTimings,
        movieType,

      storyline,
      premiumDate,
      status,
      releaseDate,
      existingCastImages,
      existingCrewImages,
    } = req.body;

    const movie = await Movie.findById(id);
    if (!movie) return res.status(404).json({ message: "Movie not found" });

    movie.cast = {
      actor: hero || "",
      actress: heroine || "",
      villan: villain || "",
      supporting: supportArtists || "",
    };

    movie.crew = {
      director: director || "",
      producer: producer || "",
      musicDirector: musicDirector || "",
      cinematographer: cinematographer || "",
    };

    if (trailer) movie.trailer = trailer.trim();
    if (storyline !== undefined) movie.storyline = storyline;
    if (premiumDate) movie.premiumDate = new Date(premiumDate);
    if (status) movie.status = status;
    if (releaseDate) movie.releaseDate = new Date(releaseDate);
    if (movieType !== undefined) movie.movieType = movieType;
    // ✅ keep old cast/crew images when editing
    if (existingCastImages) movie.castImages = JSON.parse(existingCastImages);
    if (existingCrewImages) movie.crewImages = JSON.parse(existingCrewImages);

    const files = req.files || [];

    // ✅ posters only if new uploaded
    const posterFiles = files.filter(f => f.fieldname === "photos");
    if (posterFiles.length > 0) {
      movie.posters = posterFiles.map(f => f.path);
    }

    // ✅ add new cast/crew images to existing
    files.forEach(f => {
      const castMatch = f.fieldname.match(/castImages\[(.*)\]/);
      const crewMatch = f.fieldname.match(/crewImages\[(.*)\]/);

      if (castMatch) {
        const role = castMatch[1];
        if (!movie.castImages[role]) movie.castImages[role] = [];
        movie.castImages[role].push(f.path);
      }

      if (crewMatch) {
        const role = crewMatch[1];
        if (!movie.crewImages[role]) movie.crewImages[role] = [];
        movie.crewImages[role].push(f.path);
      }
    });

    // ✅ add only new shows (Now Showing only)
    if (status === "Now Showing" && showTimings) {
      const newShows = JSON.parse(showTimings || "[]");
      newShows.forEach((show) => {
        if (show.isNew) movie.shows.push(show);
      });
    }

    await movie.save();

    return res.json({
      success: true,
      message: "Movie updated successfully",
      movie,
    });
  } catch (error) {
    console.error("Update error:", error);
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const addMovie = async (req, res) => {
  try {
    const {
      title,
      hero,
      heroine,
      villain,
      supportArtists,
      director,
      producer,
      musicDirector,
      cinematographer,
      showTimings,
      trailer,
      movieType,
      storyline,
      premiumDate,
      status,
      releaseDate,
    } = req.body;

    if (!title || !trailer) {
      return res.status(400).json({
        success: false,
        message: "❌ Title and trailer are required.",
      });
    }

    // ✅ split uploaded files by fieldname
    const files = req.files || [];

    const posterFiles = files.filter(f => f.fieldname === "photos");
    if (posterFiles.length === 0) {
      return res.status(400).json({
        success: false,
        message: "❌ Movie posters are required.",
      });
    }

    const uploadedPosters = posterFiles.map(f => f.path);

    // ✅ collect cast/crew images from multer fieldnames
    const castImages = { actor: [], actress: [], villan: [], supporting: [] };
    const crewImages = { director: [], producer: [], musicDirector: [], cinematographer: [] };

    files.forEach(f => {
      const castMatch = f.fieldname.match(/castImages\[(.*)\]/);
      const crewMatch = f.fieldname.match(/crewImages\[(.*)\]/);

      if (castMatch) {
        const role = castMatch[1];
        if (castImages[role]) castImages[role].push(f.path);
      }
      if (crewMatch) {
        const role = crewMatch[1];
        if (crewImages[role]) crewImages[role].push(f.path);
      }
    });

    // ✅ shows only if Now Showing
    const shows =
      status === "Now Showing" && showTimings
        ? JSON.parse(showTimings)
        : [];

    const newMovie = new Movie({
      title: title.trim(),
       movieType: movieType || "",
      storyline: storyline || "",
      premiumDate: premiumDate ? new Date(premiumDate) : null,
      status: status || "Now Showing",
      releaseDate: releaseDate ? new Date(releaseDate) : null,

      cast: {
        actor: hero || "",
        actress: heroine || "",
        villan: villain || "",
        supporting: supportArtists || "",
      },

      crew: {
        director: director || "",
        producer: producer || "",
        musicDirector: musicDirector || "",
        cinematographer: cinematographer || "",
      },

      castImages,
      crewImages,

      posters: uploadedPosters,
      trailer: trailer.trim(),
      shows,
    });

    const savedMovie = await newMovie.save();

    // ✅ MovieGroup
    let movieGroup = await MovieGroup.findOne();
    if (!movieGroup) movieGroup = new MovieGroup({ movies: [] });

    movieGroup.movies.push(savedMovie._id);
    const savedGroup = await movieGroup.save();

    // ✅ Campaign
    const campaignStatus = await CampaignStatus.findOne();
    if (campaignStatus?.notifyLeads) {
      const subscribedUsers = await CampaignMail.find({ subcribe: true }).select("email -_id");
      for (const user of subscribedUsers) {
        try {
          await brevoClient.sendTransacEmail({
            sender: { name: "Sweden Tamil Film", email: process.env.BREVO_EMAIL },
            to: [{ email: user.email }],
            subject: `🎬 New Movie Released: ${title}`,
            htmlContent: `
              <div style="font-family: Arial; padding:20px; background:#f4f4f4">
                <div style="max-width:600px; margin:auto; background:#fff; border-radius:10px; overflow:hidden">
                  <img src="${uploadedPosters[0]}" style="width:100%" />
                  <div style="padding:20px">
                    <h2>Movie: ${title}</h2>
                    <p>Enjoy the show on <b>TAMIL MOVIE SWEDEN</b></p>

                    <p style="text-align:center">
                      <a href="https://gentle-jelly-40251e.netlify.app" target="_blank"
                         style="padding:12px 24px; background:#e50914; color:#fff; border-radius:6px; text-decoration:none">
                        Check the Movie
                      </a>
                    </p>

                    ${trailer
                ? `<p style="text-align:center">
                             <a href="${trailer}" target="_blank"
                                style="padding:12px 24px; color:#e50914; font-weight:bold">
                                Watch Trailer
                             </a>
                           </p>`
                : ""
              }

                    <hr/>
                    <p style="font-size:12px; text-align:center">
                      Unsubscribe:
                      <a href="https://sweden-main-now.onrender.com/campaignmail/unsubscribe?email=${user.email}">
                        Click here
                      </a>
                    </p>
                  </div>
                </div>
              </div>
            `,
          });
        } catch (mailErr) {
          console.error(`❌ Mail failed to ${user.email}:`, mailErr.message);
        }
      }
    }

    return res.status(201).json({
      success: true,
      message: `✅ Movie added successfully${campaignStatus?.notifyLeads ? " — campaign sent to subscribers!" : "."
        }`,
      data: { movie: savedMovie, group: savedGroup },
    });
  } catch (error) {
    console.error("❌ Error in addMovie:", error);
    return res.status(500).json({
      success: false,
      message: "❌ Failed to add movie — " + error.message,
    });
  }
};



export const addShow = async (req, res) => {
  try {
    const { title, showTimings } = req.body;

    if (!title)
      return res.status(400).json({ success: false, message: "Movie ID is required" });

    const shows = typeof showTimings === "string" ? JSON.parse(showTimings) : showTimings;

    const movie = await Movie.findById(title);
    if (!movie)
      return res.status(404).json({ success: false, message: "Movie not found" });

    movie.shows = [...movie.shows, ...shows];

    const updatedMovie = await movie.save();
    res.status(200).json({
      success: true,
      message: "Show timings added successfully",
      data: updatedMovie,
    });
  } catch (error) {
    console.error("Error in addShow:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};








// ✅ Update collector access (allow or deny)
export const updateCollectorAccess = async (req, res) => {
  try {
    const { id } = req.params;
    const { access } = req.body;

    if (!["allowed", "denied"].includes(access)) {
      return res.status(400).json({ success: false, message: "Invalid access type" });
    }

    const collector = await auth.findByIdAndUpdate(id, { access }, { new: true });
    if (!collector)
      return res.status(404).json({ success: false, message: "Collector not found" });

    res.status(200).json({ success: true, message: `Collector access set to ${access}`, collector });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ✅ Delete collector
export const deleteCollector = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await auth.findByIdAndDelete(id);

    if (!deleted)
      return res.status(404).json({ success: false, message: "Collector not found" });

    res.status(200).json({ success: true, message: "Collector deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};


export const updateSeatsBeforePayment = async (req, res) => {
  try {
    const { bookingId } = req.params;
    const { updatedSeats } = req.body;

    // 🔍 Validate input
    if (!bookingId)
      return res.status(400).json({ success: false, message: "Booking ID is required" });
    if (!updatedSeats || !Array.isArray(updatedSeats) || updatedSeats.length === 0)
      return res.status(400).json({ success: false, message: "Updated seats cannot be empty" });

    // 🧾 Find booking
    const booking = await Booking.findOne({ bookingId });
    if (!booking)
      return res.status(404).json({ success: false, message: "Booking not found" });

    // ❌ Block update if already paid
    if (booking.paymentStatus !== "pending") {
      return res.status(403).json({
        success: false,
        message: "Seats cannot be updated after payment",
      });
    }

    // 🧮 Old values
    let { adult = 0, kids = 0, totalSeatsSelected = 0 } = booking;
    const oldSeatsCount = totalSeatsSelected || (adult + kids);
    const newSeatsCount = updatedSeats.length;
    const seatsRemoved = oldSeatsCount - newSeatsCount;

    // 🧾 Get prices
    const show = await Movie.findById(booking.movieId).then(movie =>
      movie?.shows?.find(
        s =>
          new Date(s.date).toDateString() === new Date(booking.date).toDateString() &&
          s.time === booking.timing
      )
    );

    if (!show) {
      return res.status(404).json({ success: false, message: "Show not found for this booking" });
    }

    const priceSet =
      show.prices?.[booking.ticketType?.toLowerCase()] ||
      show.collectors?.find(c => c.collectorName === booking.ticketType);

    if (!priceSet) {
      return res.status(400).json({ success: false, message: "Price info not found for this ticket type" });
    }

    const { adult: adultPrice = 0, kids: kidsPrice = 0 } = priceSet;

    // 🧩 Adjust counts
    let newAdults = adult;
    let newKids = kids;

    if (seatsRemoved > 0) {
      let remainingToRemove = seatsRemoved;

      // remove from kids first
      const kidsRemoved = Math.min(newKids, remainingToRemove);
      newKids -= kidsRemoved;
      remainingToRemove -= kidsRemoved;

      // then remove from adults
      const adultsRemoved = Math.min(newAdults, remainingToRemove);
      newAdults -= adultsRemoved;
    }

    const newTotal = newAdults * adultPrice + newKids * kidsPrice;

    // 🧾 Update booking document
    booking.seatNumbers = updatedSeats;
    booking.totalSeatsSelected = newSeatsCount;
    booking.adult = newAdults;
    booking.kids = newKids;
    booking.totalAmount = newTotal;

    await booking.save();

    res.status(200).json({
      success: true,
      message: "✅ Seats and total amount updated successfully",
      data: {
        bookingId,
        totalSeatsSelected: newSeatsCount,
        adult: newAdults,
        kids: newKids,
        adultPrice,
        kidsPrice,
        totalAmount: newTotal,
      },
    });
  } catch (error) {
    console.error("Seat update error:", error);
    res.status(500).json({
      success: false,
      message: "Server error while updating seats",
      error: error.message,
    });
  }
};


