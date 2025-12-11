// // // controllers/bookingController.js
// // import Booking from "../Models/Booking.js";
// // import Movies from "../Models/Movies.js";
// // import QRCode from "qrcode";
// // import { Resend } from "resend";
// // import auth from "../Models/users.js";
// // import Brevo from "@getbrevo/brevo";

// // const resend = new Resend(process.env.BREVO_API_KEY);



// // export const getTotalSeats = async (req, res) => {
// //   try {
// //     const { movieName } = req.query; // get movieName from query params

// //     const matchStage = movieName ? { movieName } : {}; // filter only if movieName provided

// //     const totalSeats = await Booking.aggregate([
// //       { $match: matchStage },
// //       {
// //         $group: {
// //           _id: null,
// //           totalSeats: { $sum: "$totalSeatsSelected" }
// //         }
// //       }
// //     ]);

// //     res.json({
// //       success: true,
// //       totalSeats: totalSeats[0]?.totalSeats || 0
// //     });
// //   } catch (error) {
// //     console.error(error);
// //     res.status(500).json({ success: false, message: error.message });
// //   }
// // };




// // export const pendingMoney = async (req, res) => {
// //   try {
// //     const { paymentStatus,movieName} = req.query;
// //     if (!paymentStatus&&!movieName) {
// //       return res.status(400).json({
// //         success: false,
// //         message: "paymentStatus query parameter is required",
// //       });
// //     }

// //     // 1️⃣ Get all bookings with the requested payment status
// //     const bookings = await Booking.find({ movieName,paymentStatus, });

// //     // 2️⃣ Calculate total amount
// //     const totalAmount = bookings.reduce((sum, b) => sum + b.totalAmount, 0);

// //     res.json({
// //       success: true,
// //       message: "Pending payment bookings fetched successfully",
// //       data: bookings,
// //       totalAmount, // ✅ total sum of totalAmount
// //     });
// //   } catch (error) {
// //     console.error(error);
// //     res.status(500).json({
// //       success: false,
// //       message: "Error fetching pending bookings",
// //     });
// //   }
// // };






// // // 🧩 Helper functions
// // function formatDate(dateStr) {
// //   return new Date(dateStr).toLocaleDateString("en-GB", {
// //     day: "2-digit",
// //     month: "short",
// //     year: "numeric",
// //   });
// // }

// // function formatTime(timeStr) {
// //   const [hour, minute] = timeStr.split(":");
// //   const date = new Date();
// //   date.setHours(hour, minute);
// //   return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
// // }


// // // export const updatePaymentStatus = async (req, res) => {
// // //   try {
// // //     const { bookingId } = req.params;
// // //     let { paymentStatus, collectorType, collectorId } = req.body;

// // //     if (!bookingId)
// // //       return res.status(400).json({ success: false, message: "Booking ID is required" });

// // //     let collector = null;
// // //     if (collectorId) collector = await auth.findById(collectorId).select("name email");

// // //     // ✅ ADMIN CASE
// // //     if (collectorType === "Admin") {
// // //       collectorType = "Admin";
// // //       collectorId = "admin"
// // //       const booking = await Booking.findOneAndUpdate(
// // //         { bookingId },
// // //         { paymentStatus: "paid", collectorType, collectorId },
// // //         { new: true }
// // //       );
// // //       if (!booking)
// // //         return res.status(404).json({ success: false, message: "Booking not found" });

// // //       // Generate QR
// // //       const qrDataUrl = await QRCode.toDataURL(
// // //         JSON.stringify({
// // //           bookingId,
// // //           movieName: booking.movieName,
// // //           date: booking.date,
// // //           timing: booking.timing,
// // //           seatNumbers: booking.seatNumbers,
// // //         })
// // //       );
// // //       const base64QR = qrDataUrl.split(",")[1];

// // //       // 🎨 Modern light-themed email
// // //       // await resend.emails.send({
// // //       //   from: "Sweden Tamil Flim <noreply@tamilmovie.no>",
// // //       //   to: booking.email,
// // //       //   subject: `✅ Payment Successful - ${booking.movieName}`,
// // //       //   html: `
// // //       //   <div style="font-family: 'Poppins', Arial, sans-serif; background: #f6f9fc; padding: 20px;">
// // //       //     <div style="max-width: 620px; margin: 0 auto; background: #fff; border-radius: 10px; box-shadow: 0 3px 10px rgba(0,0,0,0.08); overflow: hidden;">
            
// // //       //       <div style="background: linear-gradient(135deg, #007bff, #00c6ff); padding: 20px; text-align: center;">
// // //       //         <h2 style="color: #fff; margin: 0;">🎉 Payment Successful</h2>
// // //       //         <p style="color: #eaf6ff; margin: 5px 0;">Your booking is confirmed!</p>
// // //       //       </div>

// // //       //       <div style="padding: 25px;">
// // //       //         <p style="font-size: 16px; color: #333;">Hi <strong>${booking.name}</strong>,</p>
// // //       //          <p style="font-size: 16px; color: #333;"> booking id <strong>${booking.id}</strong>,</p>
// // //       //         <p style="color: #555;">We’ve received your payment for <strong>${booking.movieName}</strong>. Here are your booking details:</p>

// // //       //         <div style="background-color: #f2f8ff; padding: 15px 20px; border-radius: 8px; margin: 15px 0; color: #333;">
// // //       //           <p><strong>🎬 Movie:</strong> ${booking.movieName}</p>
// // //       //           <p><strong>📅 Date:</strong> ${formatDate(booking.date)}</p>
// // //       //           <p><strong>⏰ Time:</strong> ${booking.timing}</p>
// // //       //           <p><strong>💺 Seats:</strong> ${
// // //       //             (booking.seatNumbers && booking.seatNumbers.length)
// // //       //               ? booking.seatNumbers
// // //       //                   .map(s => (s.row ? s.row + "-" + s.seat : String(s.seat)))
// // //       //                   .join(", ")
// // //       //               : 'N/A'
// // //       //           }</p>
// // //       //           <p><strong>💰 Total:</strong> SEK ${booking.totalAmount}</p>
// // //       //           <p><strong>💳 Payment Mode:</strong> ${booking.ticketType}</p>
// // //       //           <p><strong>👤 Colected By:</strong> ${collectorType} </p>
// // //       //           <p><strong>✅ Status:</strong> Paid</p>
// // //       //         </div>

// // //       //         <p style="color: #333;">📱 Show this QR code at the theatre entrance:</p>
// // //       //         <div style="text-align: center; margin-top: 10px;">
// // //       //           <img src="cid:qrcode" alt="QR Code" style="width:150px; height:150px; border-radius:8px; border:1px solid #ccc;" />
// // //       //         </div>

// // //       //         <div style="margin-top: 25px; text-align: center;">
// // //       //           <a href="https://sweeden-2.onrender.comhost:5173/booking/${booking.bookingId}/${booking.email}/ordersnack"
// // //       //             style="display:inline-block; background: linear-gradient(90deg,#007bff,#00c6ff); color:#fff; padding:12px 24px; border-radius:8px; text-decoration:none; font-weight:500;">
// // //       //             🍿 Order Your Snacks
// // //       //           </a>
// // //       //         </div>

// // //       //         <p style="margin-top: 20px; text-align:center; color:#666;">
// // //       //           Thank you for booking with <strong>MovieZone</strong>!<br>
// // //       //           Enjoy your movie 🎥
// // //       //         </p>
// // //       //       </div>
// // //       //     </div>
// // //       //   </div>
// // //       //   `,
// // //       //   attachments: [
// // //       //     { filename: "qrcode.png", content: base64QR, content_id: "qrcode" },
// // //       //   ],
// // //       // });
// // //       await brevoClient.sendTransacEmail({
// // //         sender: { name: "Sweden Tamil Flim", email: "noreply@tamilmovie.no" },
// // //         to: [{ email: booking.email }],
// // //         subject: `✅ Payment Successful - ${booking.movieName}`,
// // //         htmlContent: `
// // //         <div style="font-family: 'Poppins', Arial, sans-serif; background: #f6f9fc; padding: 20px;">
// // //           <div style="max-width: 620px; margin: 0 auto; background: #fff; border-radius: 10px; box-shadow: 0 3px 10px rgba(0,0,0,0.08); overflow: hidden;">
            
// // //             <div style="background: linear-gradient(135deg, #007bff, #00c6ff); padding: 20px; text-align: center;">
// // //               <h2 style="color: #fff; margin: 0;">🎉 Payment Successful</h2>
// // //               <p style="color: #eaf6ff; margin: 5px 0;">Your booking is confirmed!</p>
// // //             </div>

// // //             <div style="padding: 25px;">
// // //               <p style="font-size: 16px; color: #333;">Hi <strong>${booking.name}</strong>,</p>
// // //                <p style="font-size: 16px; color: #333;"> booking id <strong>${booking.id}</strong>,</p>
// // //               <p style="color: #555;">We’ve received your payment for <strong>${booking.movieName}</strong>. Here are your booking details:</p>

// // //               <div style="background-color: #f2f8ff; padding: 15px 20px; border-radius: 8px; margin: 15px 0; color: #333;">
// // //                 <p><strong>🎬 Movie:</strong> ${booking.movieName}</p>
// // //                 <p><strong>📅 Date:</strong> ${formatDate(booking.date)}</p>
// // //                 <p><strong>⏰ Time:</strong> ${booking.timing}</p>
// // //                 <p><strong>💺 Seats:</strong> ${
// // //                   booking.seatNumbers && booking.seatNumbers.length
// // //                     ? booking.seatNumbers
// // //                         .map((s) =>
// // //                           s.row ? s.row + "-" + s.seat : String(s.seat)
// // //                         )
// // //                         .join(", ")
// // //                     : "N/A"
// // //                 }</p>
// // //                 <p><strong>💰 Total:</strong> SEK ${booking.totalAmount}</p>
// // //                 <p><strong>💳 Payment Mode:</strong> ${booking.ticketType}</p>
// // //                 <p><strong>👤 Colected By:</strong> ${collectorType} </p>
// // //                 <p><strong>✅ Status:</strong> Paid</p>
// // //               </div>

// // //               <p style="color: #333;">📱 Show this QR code at the theatre entrance:</p>
// // //               <div style="text-align: center; margin-top: 10px;">
// // //                 <img src="cid:qrcode" alt="QR Code" style="width:150px; height:150px; border-radius:8px; border:1px solid #ccc;" />
// // //               </div>

// // //               <div style="margin-top: 25px; text-align: center;">
// // //                 <a href="https://sweeden-2.onrender.comhost:5173/booking/${booking.bookingId}/${booking.email}/ordersnack"
// // //                   style="display:inline-block; background: linear-gradient(90deg,#007bff,#00c6ff); color:#fff; padding:12px 24px; border-radius:8px; text-decoration:none; font-weight:500;">
// // //                   🍿 Order Your Snacks
// // //                 </a>
// // //               </div>

// // //               <p style="margin-top: 20px; text-align:center; color:#666;">
// // //                 Thank you for booking with <strong>MovieZone</strong>!<br>
// // //                 Enjoy your movie 🎥
// // //               </p>
// // //             </div>
// // //           </div>
// // //         </div>
// // //         `,
// // //         attachment: [
// // //           { name: "qrcode.png", content: base64QR },
// // //         ],
// // //       });

     

// // //       return res.status(200).json({
// // //         success: true,
// // //         message: "✅ Payment marked as paid by Admin and email sent successfully",
// // //         booking,
// // //       });
// // //     }

// // //     // ✅ For other collector types (like "videoSpeed", etc.)
// // //     if (!paymentStatus || !["pending", "paid", "failed"].includes(paymentStatus.toLowerCase())) {
// // //       return res.status(400).json({ success: false, message: "Invalid payment status" });
// // //     }

// // //     const booking = await Booking.findOneAndUpdate(
// // //       { bookingId },
// // //       { paymentStatus, collectorType, collectorId },
// // //       { new: true }
// // //     );

// // //     if (!booking)
// // //       return res.status(404).json({ success: false, message: "Booking not found" });

// // //     // Send mail if payment done
// // //     if (paymentStatus.toLowerCase() === "paid") {
// // //       const qrDataUrl = await QRCode.toDataURL(JSON.stringify({ bookingId }));
// // //       const base64QR = qrDataUrl.split(",")[1];

// // //       await resend.emails.send({
// // //         from: "Sweden Tamil Flim <noreply@tamilmovie.no>",
// // //         to: booking.email,
// // //         subject: `✅ Payment Successful - ${booking.movieName}`,
// // //         html: `
// // //         <div style="font-family: 'Poppins', Arial, sans-serif; background: #f6f9fc; padding: 20px;">
// // //           <div style="max-width: 620px; margin: 0 auto; background: #fff; border-radius: 10px; box-shadow: 0 3px 10px rgba(0,0,0,0.08); overflow: hidden;">
            
// // //             <div style="background: linear-gradient(135deg, #007bff, #00c6ff); padding: 20px; text-align: center;">
// // //               <h2 style="color: #fff; margin: 0;">🎉 Payment Successful</h2>
// // //               <p style="color: #eaf6ff; margin: 5px 0;">Your booking is confirmed!</p>
// // //             </div>

// // //             <div style="padding: 25px;">
// // //               <p style="font-size: 16px; color: #333;">Hi <strong>${booking.name}</strong>,</p>
// // //               <p style="color: #555;">We’ve received your payment for <strong>${booking.movieName}</strong>. Here are your booking details:</p>

// // //               <div style="background-color: #f2f8ff; padding: 15px 20px; border-radius: 8px; margin: 15px 0; color: #333;">
// // //                 <p><strong>🎬 Movie:</strong> ${booking.movieName}</p>
// // //                 <p><strong>📅 Date:</strong> ${formatDate(booking.date)}</p>
// // //                 <p><strong>⏰ Time:</strong> ${booking.timing}</p>
// // //                 <p><strong>💺 Seats:</strong> ${
// // //                   (booking.seatNumbers && booking.seatNumbers.length)
// // //                     ? booking.seatNumbers
// // //                         .map(s => (s.row ? s.row + "-" + s.seat : String(s.seat)))
// // //                         .join(", ")
// // //                     : 'N/A'
// // //                 }</p>
// // //                 <p><strong>💰 Total:</strong> SEK ${booking.totalAmount}</p>
// // //                 <p><strong>💳 Payment Mode:</strong> ${booking.ticketType}</p>
// // //                 <p><strong>👤 Colected By:</strong> ${booking.collectorType} </p>
// // //                 <p><strong>✅ Status:</strong> Paid</p>
// // //               </div>

// // //               <p style="color: #333;">📱 Show this QR code at the theatre entrance:</p>
            

              

// // //               <p style="margin-top: 20px; text-align:center; color:#666;">
// // //                 Thank you for booking with <strong>MovieZone</strong>!<br>
// // //                 Enjoy your movie 🎥
// // //               </p>
// // //             </div>
// // //           </div>
// // //         </div>
// // //         `,
// // //         attachments: [
// // //           { filename: "qrcode.png", content: base64QR, content_id: "qrcode" },
// // //         ],
// // //       });
// // //     }

// // //     return res.status(200).json({
// // //       success: true,
// // //       message: "✅ Payment status updated successfully",
// // //       booking,
// // //     });
// // //   } catch (error) {
// // //     console.error("❌ Error in updatePaymentStatus:", error);
// // //     res.status(500).json({ success: false, message: error.message });
// // //   }
// // // };


// // const brevoClient = new Brevo.TransactionalEmailsApi();
// // brevoClient.authentications["apiKey"].apiKey = process.env.BREVO_API_KEY;

// // export const updatePaymentStatus = async (req, res) => {
// //   try {
// //     const { bookingId } = req.params;
// //     let { paymentStatus, collectorType, collectorId } = req.body;

// //     if (!bookingId)
// //       return res
// //         .status(400)
// //         .json({ success: false, message: "Booking ID is required" });

// //     let collector = null;
// //     if (collectorId)
// //       collector = await auth.findById(collectorId).select("name email");

// //     // ✅ ADMIN CASE
// //     if (collectorType === "Admin") {
// //       collectorType = "Admin";
// //       collectorId = "admin";
// //       const booking = await Booking.findOneAndUpdate(
// //         { bookingId },
// //         { paymentStatus: "paid", collectorType, collectorId },
// //         { new: true }
// //       );
// //       if (!booking)
// //         return res
// //           .status(404)
// //           .json({ success: false, message: "Booking not found" });

// //       // Generate QR
// //       const qrDataUrl = await QRCode.toDataURL(
// //         JSON.stringify({
// //           bookingId,
// //           movieName: booking.movieName,
// //           date: booking.date,
// //           timing: booking.timing,
// //           seatNumbers: booking.seatNumbers,
// //         })
// //       );
// //       const base64QR = qrDataUrl.split(",")[1];

// //       // ✅ Mail via Brevo
// //       await brevoClient.sendTransacEmail({
// //         sender: { name: "Sweden Tamil Flim", email:process.env.BREVO_EMAIL },
// //         to: [{ email: booking.email }],
// //         subject: `✅ Payment Successful - ${booking.movieName}`,
// //         htmlContent: `
// //         <div style="font-family: 'Poppins', Arial, sans-serif; background: #f6f9fc; padding: 20px;">
// //           <div style="max-width: 620px; margin: 0 auto; background: #fff; border-radius: 10px; box-shadow: 0 3px 10px rgba(0,0,0,0.08); overflow: hidden;">
            
// //             <div style="background: linear-gradient(135deg, #007bff, #00c6ff); padding: 20px; text-align: center;">
// //               <h2 style="color: #fff; margin: 0;">🎉 Payment Successful</h2>
// //               <p style="color: #eaf6ff; margin: 5px 0;">Your booking is confirmed!</p>
// //             </div>

// //             <div style="padding: 25px;">
// //               <p style="font-size: 16px; color: #333;">Hi <strong>${booking.name}</strong>,</p>
// //                <p style="font-size: 16px; color: #333;"> booking id <strong>${booking.id}</strong>,</p>
// //               <p style="color: #555;">We’ve received your payment for <strong>${booking.movieName}</strong>. Here are your booking details:</p>

// //               <div style="background-color: #f2f8ff; padding: 15px 20px; border-radius: 8px; margin: 15px 0; color: #333;">
// //                 <p><strong>🎬 Movie:</strong> ${booking.movieName}</p>
// //                 <p><strong>📅 Date:</strong> ${formatDate(booking.date)}</p>
// //                 <p><strong>⏰ Time:</strong> ${booking.timing}</p>
// //                 <p><strong>💺 Seats:</strong> ${
// //                   booking.seatNumbers && booking.seatNumbers.length
// //                     ? booking.seatNumbers
// //                         .map((s) =>
// //                           s.row ? s.row + "-" + s.seat : String(s.seat)
// //                         )
// //                         .join(", ")
// //                     : "N/A"
// //                 }</p>
// //                 <p><strong>💰 Total:</strong> SEK ${booking.totalAmount}</p>
// //                 <p><strong>💳 Payment Mode:</strong> ${booking.ticketType}</p>
// //                 <p><strong>👤 Colected By:</strong> ${collectorType} </p>
// //                 <p><strong>✅ Status:</strong> Paid</p>
// //               </div>

// //               <p style="color: #333;">📱 Show this QR code at the theatre entrance:</p>
             

              

// //               <p style="margin-top: 20px; text-align:center; color:#666;">
// //                 Thank you for booking with <strong>Sweden Tamil Flim</strong>!<br>
// //                 Enjoy your movie 🎥
// //               </p>
// //             </div>
// //           </div>
// //         </div>
// //         `,
// //         attachment: [
// //           { name: "qrcode.png", content: base64QR },
// //         ],
// //       });

// //       return res.status(200).json({
// //         success: true,
// //         message:
// //           "✅ Payment marked as paid by Admin and email sent successfully",
// //         booking,
// //       });
// //     }

// //     // ✅ Other collector types
// //     if (
// //       !paymentStatus ||
// //       !["pending", "paid", "failed"].includes(paymentStatus.toLowerCase())
// //     ) {
// //       return res
// //         .status(400)
// //         .json({ success: false, message: "Invalid payment status" });
// //     }

// //     const booking = await Booking.findOneAndUpdate(
// //       { bookingId },
// //       { paymentStatus, collectorType, collectorId },
// //       { new: true }
// //     );

// //     if (!booking)
// //       return res
// //         .status(404)
// //         .json({ success: false, message: "Booking not found" });

// //     // ✅ Send email if payment done
// //     if (paymentStatus.toLowerCase() === "paid") {
// //       const qrDataUrl = await QRCode.toDataURL(JSON.stringify({ bookingId }));
// //       const base64QR = qrDataUrl.split(",")[1];

// //       await brevoClient.sendTransacEmail({
// //         sender: { name: "Sweden Tamil Flim", email: process.env.BREVO_EMAIL },
// //         to: [{ email: booking.email }],
// //         subject: `✅ Payment Successful - ${booking.movieName}`,
// //         htmlContent: `
// //         <div style="font-family: 'Poppins', Arial, sans-serif; background: #f6f9fc; padding: 20px;">
// //           <div style="max-width: 620px; margin: 0 auto; background: #fff; border-radius: 10px; box-shadow: 0 3px 10px rgba(0,0,0,0.08); overflow: hidden;">
            
// //             <div style="background: linear-gradient(135deg, #007bff, #00c6ff); padding: 20px; text-align: center;">
// //               <h2 style="color: #fff; margin: 0;">🎉 Payment Successful</h2>
// //               <p style="color: #eaf6ff; margin: 5px 0;">Your booking is confirmed!</p>
// //             </div>

// //             <div style="padding: 25px;">
// //               <p style="font-size: 16px; color: #333;">Hi <strong>${booking.name}</strong>,</p>
// //               <p style="color: #555;">We’ve received your payment for <strong>${booking.movieName}</strong>. Here are your booking details:</p>

// //               <div style="background-color: #f2f8ff; padding: 15px 20px; border-radius: 8px; margin: 15px 0; color: #333;">
// //                 <p><strong>🎬 Movie:</strong> ${booking.movieName}</p>
// //                 <p><strong>📅 Date:</strong> ${formatDate(booking.date)}</p>
// //                 <p><strong>⏰ Time:</strong> ${booking.timing}</p>
// //                 <p><strong>💺 Seats:</strong> ${
// //                   booking.seatNumbers && booking.seatNumbers.length
// //                     ? booking.seatNumbers
// //                         .map((s) =>
// //                           s.row ? s.row + "-" + s.seat : String(s.seat)
// //                         )
// //                         .join(", ")
// //                     : "N/A"
// //                 }</p>
// //                 <p><strong>💰 Total:</strong> SEK ${booking.totalAmount}</p>
// //                 <p><strong>💳 Payment Mode:</strong> ${booking.ticketType}</p>
// //                 <p><strong>👤 Colected By:</strong> ${booking.collectorType} </p>
// //                 <p><strong>✅ Status:</strong> Paid</p>
// //               </div>

// //               <p style="color: #333;">📱 Show this QR code at the theatre entrance:</p>

// //               <p style="margin-top: 20px; text-align:center; color:#666;">
// //                 Thank you for booking with <strong>Sweden Tamil Flim</strong>!<br>
// //                 Enjoy your movie 🎥
// //               </p>
// //             </div>
// //           </div>
// //         </div>
// //         `,
// //         attachment: [
// //           { name: "qrcode.png", content: base64QR },
// //         ],
// //       });
// //     }

// //     return res.status(200).json({
// //       success: true,
// //       message: "✅ Payment status updated successfully",
// //       booking,
// //     });
// //   } catch (error) {
// //     console.error("❌ Error in updatePaymentStatus:", error);
// //     res.status(500).json({ success: false, message: error.message });
// //   }
// // };





// // export const getTotalShows = async (req, res) => {
// //   try {
// //     const { movieName } = req.query; //
// //     if (!movieName) {
// //       return res.status(400).json({ success: false, message: "movieName is required" });
// //     }

// //     // Find movie by name
// //     const movie = await Movies.findOne({ title: movieName });

// //     if (!movie) {
// //       return res.status(404).json({ success: false, message: "Movie not found" });
// //     }

// //     // Count total shows
// //     const totalShows = movie.shows?.length || 0;

// //     res.json({
// //       success: true,
// //       movieName: movie.title,
// //       totalShows,
// //     });
// //   } catch (error) {
// //     console.error(error);
// //     res.status(500).json({ success: false, message: error.message });
// //   }
// // };








// // export const getBookingById = async (req, res) => {
// //   try {
// //     const { bookingId } = req.params;

// //     if (!bookingId) {
// //       return res.status(400).json({
// //         success: false,
// //         message: "bookingId parameter is required",
// //       });
// //     }

// //     const booking = await Booking.findOne({ bookingId });

// //     if (!booking) {
// //       return res.status(404).json({
// //         success: false,
// //         message: "Booking not found",
// //       });
// //     }

   
// //     res.json({
// //       success: true,
// //       message: "Booking fetched",
// //       data: booking,
// //     });

// //   } catch (error) {
// //     console.error(error);
// //     res.status(500).json({
// //       success: false,
// //       message: error.message,
// //     });
// //   }
// // };



// // export const updateBookingStatus = async (req, res) => {
// //   try {
// //     const { bookingId } = req.params;
// //     const { paymentStatus, unPaidByID, collectorType, unPaidByName, updates } = req.body; // ✅ include updates

// //     // 1️⃣ Validate Booking ID
// //     if (!bookingId || typeof bookingId !== "string") {
// //       return res.status(400).json({
// //         success: false,
// //         message: "Invalid or missing bookingId in request params.",
// //       });
// //     }

// //     // 2️⃣ Ensure at least one update is provided
// //     if (!updates && !paymentStatus && !collectorType && !unPaidByID) {
// //       return res.status(400).json({
// //         success: false,
// //         message:
// //           "No valid update data provided. Include `updates` object or direct fields like paymentStatus, collectorType, etc.",
// //       });
// //     }

// //     // 3️⃣ Validate updates type
// //     if (updates && typeof updates !== "object") {
// //       return res.status(400).json({
// //         success: false,
// //         message: "`updates` must be an object with valid key-value pairs.",
// //       });
// //     }

// //     // 4️⃣ Build update data safely (merge both methods)
// //     const updateData = {
// //       ...(updates || {}),
// //       ...(paymentStatus ? { paymentStatus } : {}),
// //       ...(collectorType ? { collectorType } : {}),
// //       ...(unPaidByID ? { unPaidByID } : {}),
// //       ...(unPaidByName ? { unPaidByName } : {}),
// //     };

// //     console.log("🟢 Incoming Booking Update:", {
// //       bookingId,
// //       updateData,
// //     });

// //     // 5️⃣ Perform update with validation
// //     const booking = await Booking.findOneAndUpdate(
// //       { bookingId },
// //       { $set: updateData },
// //       { new: true, runValidators: true }
// //     );

// //     // 6️⃣ Check if booking exists
// //     if (!booking) {
// //       return res.status(404).json({
// //         success: false,
// //         message: `Booking with ID '${bookingId}' not found.`,
// //       });
// //     }

// //     // 7️⃣ Success
// //     return res.status(200).json({
// //       success: true,
// //       message: "✅ Booking updated successfully.",
// //       data: booking,
// //     });

// //   } catch (err) {
// //     console.error("❌ Booking update error:", err);

// //     if (err.name === "ValidationError") {
// //       return res.status(400).json({
// //         success: false,
// //         message: "Schema validation failed.",
// //         errors: Object.keys(err.errors).map(
// //           (field) => `${field}: ${err.errors[field].message}`
// //         ),
// //       });
// //     }

// //     if (err.name === "CastError") {
// //       return res.status(400).json({
// //         success: false,
// //         message: `Invalid data type for field '${err.path}'.`,
// //       });
// //     }

// //     return res.status(500).json({
// //       success: false,
// //       message: "Internal server error while updating booking.",
// //       error: err.message,
// //     });
// //   }
// // };


// // controllers/bookingController.js
// import Booking from "../Models/Booking.js";
// import Movies from "../Models/Movies.js";
// import QRCode from "qrcode";
// import auth from "../Models/users.js";
// import Brevo from "@getbrevo/brevo";

// const brevoClient = new Brevo.TransactionalEmailsApi();
// brevoClient.authentications["apiKey"].apiKey = process.env.BREVO_API_KEY;

// export const getTotalSeats = async (req, res) => {
//   try {
//     const { movieName } = req.query;

//     const matchStage = movieName ? { movieName } : {};

//     const totalSeats = await Booking.aggregate([
//       { $match: matchStage },
//       {
//         $group: {
//           _id: null,
//           totalSeats: { $sum: "$totalSeatsSelected" }
//         }
//       }
//     ]);

//     res.json({
//       success: true,
//       totalSeats: totalSeats[0]?.totalSeats || 0
//     });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// export const pendingMoney = async (req, res) => {
//   try {
//     const { paymentStatus, movieName } = req.query;
    
//     // Build query filter
//     const filter = {};
//     if (movieName) filter.movieName = movieName;
//     if (paymentStatus) filter.paymentStatus = paymentStatus;

//     // If no filter at all, return error
//     if (Object.keys(filter).length === 0) {
//       return res.status(400).json({
//         success: false,
//         message: "At least one filter parameter (movieName or paymentStatus) is required",
//       });
//     }

//     // Get all bookings with the requested filters
//     const bookings = await Booking.find(filter);

//     // Calculate total amount
//     const totalAmount = bookings.reduce((sum, b) => sum + b.totalAmount, 0);

//     res.json({
//       success: true,
//       message: "Bookings fetched successfully",
//       data: bookings,
//       totalAmount,
//     });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({
//       success: false,
//       message: "Error fetching bookings",
//     });
//   }
// };

// // Helper functions
// function formatDate(dateStr) {
//   return new Date(dateStr).toLocaleDateString("en-GB", {
//     day: "2-digit",
//     month: "short",
//     year: "numeric",
//   });
// }

// export const updatePaymentStatus = async (req, res) => {
//   try {
//     const { bookingId } = req.params;
//     let { paymentStatus, collectorType, collectorId } = req.body;

//     if (!bookingId)
//       return res
//         .status(400)
//         .json({ success: false, message: "Booking ID is required" });

//     let collector = null;
//     if (collectorId)
//       collector = await auth.findById(collectorId).select("name email");

//     // ✅ ADMIN CASE
//     if (collectorType === "Admin") {
//       collectorType = "Admin";
//       collectorId = "admin";
//       const booking = await Booking.findOneAndUpdate(
//         { bookingId },
//         { paymentStatus: "paid", collectorType, collectorId },
//         { new: true }
//       );
//       if (!booking)
//         return res
//           .status(404)
//           .json({ success: false, message: "Booking not found" });

//       // Generate QR
//       const qrDataUrl = await QRCode.toDataURL(
//         JSON.stringify({
//           bookingId,
//           movieName: booking.movieName,
//           date: booking.date,
//           timing: booking.timing,
//           seatNumbers: booking.seatNumbers,
//         })
//       );
//       const base64QR = qrDataUrl.split(",")[1];

//       // ✅ Mail via Brevo
//       try {
//         await brevoClient.sendTransacEmail({
//           sender: { name: "Sweden Tamil Flim", email: process.env.BREVO_EMAIL },
//           to: [{ email: booking.email }],
//           subject: `✅ Payment Successful - ${booking.movieName}`,
//           htmlContent: `
//           <div style="font-family: 'Poppins', Arial, sans-serif; background: #f6f9fc; padding: 20px;">
//             <div style="max-width: 620px; margin: 0 auto; background: #fff; border-radius: 10px; box-shadow: 0 3px 10px rgba(0,0,0,0.08); overflow: hidden;">
              
//               <div style="background: linear-gradient(135deg, #007bff, #00c6ff); padding: 20px; text-align: center;">
//                 <h2 style="color: #fff; margin: 0;">🎉 Payment Successful</h2>
//                 <p style="color: #eaf6ff; margin: 5px 0;">Your booking is confirmed!</p>
//               </div>

//               <div style="padding: 25px;">
//                 <p style="font-size: 16px; color: #333;">Hi <strong>${booking.name}</strong>,</p>
//                  <p style="font-size: 16px; color: #333;"> booking id <strong>${booking.bookingId}</strong>,</p>
//                 <p style="color: #555;">We've received your payment for <strong>${booking.movieName}</strong>. Here are your booking details:</p>

//                 <div style="background-color: #f2f8ff; padding: 15px 20px; border-radius: 8px; margin: 15px 0; color: #333;">
//                   <p><strong>🎬 Movie:</strong> ${booking.movieName}</p>
//                   <p><strong>📅 Date:</strong> ${formatDate(booking.date)}</p>
//                   <p><strong>⏰ Time:</strong> ${booking.timing}</p>
//                   <p><strong>💺 Seats:</strong> ${
//                     booking.seatNumbers && booking.seatNumbers.length
//                       ? booking.seatNumbers
//                           .map((s) =>
//                             s.row ? s.row + "-" + s.seat : String(s.seat)
//                           )
//                           .join(", ")
//                       : "N/A"
//                   }</p>
//                   <p><strong>💰 Total:</strong> SEK ${booking.totalAmount}</p>
//                   <p><strong>💳 Payment Mode:</strong> ${booking.ticketType}</p>
//                   <p><strong>👤 Collected By:</strong> ${collectorType} </p>
//                   <p><strong>✅ Status:</strong> Paid</p>
//                 </div>

//                 <p style="color: #333;">📱 Show this QR code at the theatre entrance:</p>
               

//                 <p style="margin-top: 20px; text-align:center; color:#666;">
//                   Thank you for booking with <strong>Sweden Tamil Flim</strong>!<br>
//                   Enjoy your movie 🎥
//                 </p>
//               </div>
//             </div>
//           </div>
//           `,
//           attachment: [
//             { name: "qrcode.png", content: base64QR },
//           ],
//         });
//       } catch (emailError) {
//         console.error("Email sending failed:", emailError);
//       }

//       return res.status(200).json({
//         success: true,
//         message: "✅ Payment marked as paid by Admin and email sent successfully",
//         booking,
//       });
//     }

//     // ✅ Other collector types
//     if (
//       !paymentStatus ||
//       !["pending", "paid", "failed"].includes(paymentStatus.toLowerCase())
//     ) {
//       return res
//         .status(400)
//         .json({ success: false, message: "Invalid payment status" });
//     }

//     const booking = await Booking.findOneAndUpdate(
//       { bookingId },
//       { paymentStatus, collectorType, collectorId },
//       { new: true }
//     );

//     if (!booking)
//       return res
//         .status(404)
//         .json({ success: false, message: "Booking not found" });

//     // ✅ Send email if payment done
//     if (paymentStatus.toLowerCase() === "paid") {
//       const qrDataUrl = await QRCode.toDataURL(JSON.stringify({ bookingId }));
//       const base64QR = qrDataUrl.split(",")[1];

//       try {
//         await brevoClient.sendTransacEmail({
//           sender: { name: "Sweden Tamil Flim", email: process.env.BREVO_EMAIL },
//           to: [{ email: booking.email }],
//           subject: `✅ Payment Successful - ${booking.movieName}`,
//           htmlContent: `
//           <div style="font-family: 'Poppins', Arial, sans-serif; background: #f6f9fc; padding: 20px;">
//             <div style="max-width: 620px; margin: 0 auto; background: #fff; border-radius: 10px; box-shadow: 0 3px 10px rgba(0,0,0,0.08); overflow: hidden;">
              
//               <div style="background: linear-gradient(135deg, #007bff, #00c6ff); padding: 20px; text-align: center;">
//                 <h2 style="color: #fff; margin: 0;">🎉 Payment Successful</h2>
//                 <p style="color: #eaf6ff; margin: 5px 0;">Your booking is confirmed!</p>
//               </div>

//               <div style="padding: 25px;">
//                 <p style="font-size: 16px; color: #333;">Hi <strong>${booking.name}</strong>,</p>
//                 <p style="color: #555;">We've received your payment for <strong>${booking.movieName}</strong>. Here are your booking details:</p>

//                 <div style="background-color: #f2f8ff; padding: 15px 20px; border-radius: 8px; margin: 15px 0; color: #333;">
//                   <p><strong>🎬 Movie:</strong> ${booking.movieName}</p>
//                   <p><strong>📅 Date:</strong> ${formatDate(booking.date)}</p>
//                   <p><strong>⏰ Time:</strong> ${booking.timing}</p>
//                   <p><strong>💺 Seats:</strong> ${
//                     booking.seatNumbers && booking.seatNumbers.length
//                       ? booking.seatNumbers
//                           .map((s) =>
//                             s.row ? s.row + "-" + s.seat : String(s.seat)
//                           )
//                           .join(", ")
//                       : "N/A"
//                   }</p>
//                   <p><strong>💰 Total:</strong> SEK ${booking.totalAmount}</p>
//                   <p><strong>💳 Payment Mode:</strong> ${booking.ticketType}</p>
//                   <p><strong>👤 Collected By:</strong> ${booking.collectorType || 'N/A'} </p>
//                   <p><strong>✅ Status:</strong> Paid</p>
//                 </div>

//                 <p style="color: #333;">📱 Show this QR code at the theatre entrance:</p>

//                 <p style="margin-top: 20px; text-align:center; color:#666;">
//                   Thank you for booking with <strong>Sweden Tamil Flim</strong>!<br>
//                   Enjoy your movie 🎥
//                 </p>
//               </div>
//             </div>
//           </div>
//           `,
//           attachment: [
//             { name: "qrcode.png", content: base64QR },
//           ],
//         });
//       } catch (emailError) {
//         console.error("Email sending failed:", emailError);
//       }
//     }

//     return res.status(200).json({
//       success: true,
//       message: "✅ Payment status updated successfully",
//       booking,
//     });
//   } catch (error) {
//     console.error("❌ Error in updatePaymentStatus:", error);
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// export const getTotalShows = async (req, res) => {
//   try {
//     const { movieName } = req.query;
//     if (!movieName) {
//       return res.status(400).json({ success: false, message: "movieName is required" });
//     }

//     const movie = await Movies.findOne({ title: movieName });

//     if (!movie) {
//       return res.status(404).json({ success: false, message: "Movie not found" });
//     }

//     const totalShows = movie.shows?.length || 0;

//     res.json({
//       success: true,
//       movieName: movie.title,
//       totalShows,
//     });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// export const getBookingById = async (req, res) => {
//   try {
//     const { bookingId } = req.params;

//     if (!bookingId) {
//       return res.status(400).json({
//         success: false,
//         message: "bookingId parameter is required",
//       });
//     }

//     const booking = await Booking.findOne({ bookingId });

//     if (!booking) {
//       return res.status(404).json({
//         success: false,
//         message: "Booking not found",
//       });
//     }

//     res.json({
//       success: true,
//       message: "Booking fetched",
//       data: booking,
//     });

//   } catch (error) {
//     console.error(error);
//     res.status(500).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };

// export const updateBookingStatus = async (req, res) => {
//   try {
//     const { bookingId } = req.params;
//     const { paymentStatus, unPaidByID, collectorType, unPaidByName, updates } = req.body;

//     if (!bookingId || typeof bookingId !== "string") {
//       return res.status(400).json({
//         success: false,
//         message: "Invalid or missing bookingId in request params.",
//       });
//     }

//     // Build update data safely
//     const updateData = {
//       ...(updates || {}),
//       ...(paymentStatus ? { paymentStatus } : {}),
//       ...(collectorType ? { collectorType } : {}),
//       ...(unPaidByID ? { unPaidByID } : {}),
//       ...(unPaidByName ? { unPaidByName } : {}),
//     };

//     // Add updatedAt timestamp
//     updateData.updatedAt = new Date();

//     const booking = await Booking.findOneAndUpdate(
//       { bookingId },
//       { $set: updateData },
//       { new: true, runValidators: true }
//     );

//     if (!booking) {
//       return res.status(404).json({
//         success: false,
//         message: `Booking with ID '${bookingId}' not found.`,
//       });
//     }

//     return res.status(200).json({
//       success: true,
//       message: "✅ Booking updated successfully.",
//       data: booking,
//     });

//   } catch (err) {
//     console.error("❌ Booking update error:", err);

//     if (err.name === "ValidationError") {
//       return res.status(400).json({
//         success: false,
//         message: "Schema validation failed.",
//         errors: Object.keys(err.errors).map(
//           (field) => `${field}: ${err.errors[field].message}`
//         ),
//       });
//     }

//     if (err.name === "CastError") {
//       return res.status(400).json({
//         success: false,
//         message: `Invalid data type for field '${err.path}'.`,
//       });
//     }

//     return res.status(500).json({
//       success: false,
//       message: "Internal server error while updating booking.",
//       error: err.message,
//     });
//   }
// };

// // NEW: Get booking statistics with ticket counts
// export const getBookingStats = async (req, res) => {
//   try {
//     const { movieName } = req.query;
    
//     const filter = movieName ? { movieName } : {};
    
//     const stats = await Booking.aggregate([
//       { $match: filter },
//       {
//         $group: {
//           _id: null,
//           totalBookings: { $sum: 1 },
//           totalSeats: { $sum: "$totalSeatsSelected" },
//           totalAdultTickets: { $sum: "$adult" },
//           totalKidsTickets: { $sum: "$kids" },
//           totalExtraTickets: { $sum: "$extra" },
//           totalAmount: { $sum: "$totalAmount" },
//           totalPaidAmount: {
//             $sum: {
//               $cond: [{ $eq: ["$paymentStatus", "paid"] }, "$totalAmount", 0]
//             }
//           },
//           totalPendingAmount: {
//             $sum: {
//               $cond: [{ $eq: ["$paymentStatus", "pending"] }, "$totalAmount", 0]
//             }
//           }
//         }
//       }
//     ]);

//     const result = stats[0] || {
//       totalBookings: 0,
//       totalSeats: 0,
//       totalAdultTickets: 0,
//       totalKidsTickets: 0,
//       totalExtraTickets: 0,
//       totalAmount: 0,
//       totalPaidAmount: 0,
//       totalPendingAmount: 0
//     };

//     res.json({
//       success: true,
//       data: result
//     });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({
//       success: false,
//       message: error.message
//     });
//   }
// };




// // // controllers/bookingController.js
// // import Booking from "../Models/Booking.js";
// // import Movies from "../Models/Movies.js";
// // import QRCode from "qrcode";
// // import { Resend } from "resend";
// // import auth from "../Models/users.js";
// // import Brevo from "@getbrevo/brevo";

// // const resend = new Resend(process.env.BREVO_API_KEY);



// // export const getTotalSeats = async (req, res) => {
// //   try {
// //     const { movieName } = req.query; // get movieName from query params

// //     const matchStage = movieName ? { movieName } : {}; // filter only if movieName provided

// //     const totalSeats = await Booking.aggregate([
// //       { $match: matchStage },
// //       {
// //         $group: {
// //           _id: null,
// //           totalSeats: { $sum: "$totalSeatsSelected" }
// //         }
// //       }
// //     ]);

// //     res.json({
// //       success: true,
// //       totalSeats: totalSeats[0]?.totalSeats || 0
// //     });
// //   } catch (error) {
// //     console.error(error);
// //     res.status(500).json({ success: false, message: error.message });
// //   }
// // };




// // export const pendingMoney = async (req, res) => {
// //   try {
// //     const { paymentStatus,movieName} = req.query;
// //     if (!paymentStatus&&!movieName) {
// //       return res.status(400).json({
// //         success: false,
// //         message: "paymentStatus query parameter is required",
// //       });
// //     }

// //     // 1️⃣ Get all bookings with the requested payment status
// //     const bookings = await Booking.find({ movieName,paymentStatus, });

// //     // 2️⃣ Calculate total amount
// //     const totalAmount = bookings.reduce((sum, b) => sum + b.totalAmount, 0);

// //     res.json({
// //       success: true,
// //       message: "Pending payment bookings fetched successfully",
// //       data: bookings,
// //       totalAmount, // ✅ total sum of totalAmount
// //     });
// //   } catch (error) {
// //     console.error(error);
// //     res.status(500).json({
// //       success: false,
// //       message: "Error fetching pending bookings",
// //     });
// //   }
// // };






// // // 🧩 Helper functions
// // function formatDate(dateStr) {
// //   return new Date(dateStr).toLocaleDateString("en-GB", {
// //     day: "2-digit",
// //     month: "short",
// //     year: "numeric",
// //   });
// // }

// // function formatTime(timeStr) {
// //   const [hour, minute] = timeStr.split(":");
// //   const date = new Date();
// //   date.setHours(hour, minute);
// //   return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
// // }


// // // export const updatePaymentStatus = async (req, res) => {
// // //   try {
// // //     const { bookingId } = req.params;
// // //     let { paymentStatus, collectorType, collectorId } = req.body;

// // //     if (!bookingId)
// // //       return res.status(400).json({ success: false, message: "Booking ID is required" });

// // //     let collector = null;
// // //     if (collectorId) collector = await auth.findById(collectorId).select("name email");

// // //     // ✅ ADMIN CASE
// // //     if (collectorType === "Admin") {
// // //       collectorType = "Admin";
// // //       collectorId = "admin"
// // //       const booking = await Booking.findOneAndUpdate(
// // //         { bookingId },
// // //         { paymentStatus: "paid", collectorType, collectorId },
// // //         { new: true }
// // //       );
// // //       if (!booking)
// // //         return res.status(404).json({ success: false, message: "Booking not found" });

// // //       // Generate QR
// // //       const qrDataUrl = await QRCode.toDataURL(
// // //         JSON.stringify({
// // //           bookingId,
// // //           movieName: booking.movieName,
// // //           date: booking.date,
// // //           timing: booking.timing,
// // //           seatNumbers: booking.seatNumbers,
// // //         })
// // //       );
// // //       const base64QR = qrDataUrl.split(",")[1];

// // //       // 🎨 Modern light-themed email
// // //       // await resend.emails.send({
// // //       //   from: "Sweden Tamil Flim <noreply@tamilmovie.no>",
// // //       //   to: booking.email,
// // //       //   subject: ✅ Payment Successful - ${booking.movieName},
// // //       //   html: `
// // //       //   <div style="font-family: 'Poppins', Arial, sans-serif; background: #f6f9fc; padding: 20px;">
// // //       //     <div style="max-width: 620px; margin: 0 auto; background: #fff; border-radius: 10px; box-shadow: 0 3px 10px rgba(0,0,0,0.08); overflow: hidden;">
            
// // //       //       <div style="background: linear-gradient(135deg, #007bff, #00c6ff); padding: 20px; text-align: center;">
// // //       //         <h2 style="color: #fff; margin: 0;">🎉 Payment Successful</h2>
// // //       //         <p style="color: #eaf6ff; margin: 5px 0;">Your booking is confirmed!</p>
// // //       //       </div>

// // //       //       <div style="padding: 25px;">
// // //       //         <p style="font-size: 16px; color: #333;">Hi <strong>${booking.name}</strong>,</p>
// // //       //          <p style="font-size: 16px; color: #333;"> booking id <strong>${booking.id}</strong>,</p>
// // //       //         <p style="color: #555;">We’ve received your payment for <strong>${booking.movieName}</strong>. Here are your booking details:</p>

// // //       //         <div style="background-color: #f2f8ff; padding: 15px 20px; border-radius: 8px; margin: 15px 0; color: #333;">
// // //       //           <p><strong>🎬 Movie:</strong> ${booking.movieName}</p>
// // //       //           <p><strong>📅 Date:</strong> ${formatDate(booking.date)}</p>
// // //       //           <p><strong>⏰ Time:</strong> ${booking.timing}</p>
// // //       //           <p><strong>💺 Seats:</strong> ${
// // //       //             (booking.seatNumbers && booking.seatNumbers.length)
// // //       //               ? booking.seatNumbers
// // //       //                   .map(s => (s.row ? s.row + "-" + s.seat : String(s.seat)))
// // //       //                   .join(", ")
// // //       //               : 'N/A'
// // //       //           }</p>
// // //       //           <p><strong>💰 Total:</strong> SEK ${booking.totalAmount}</p>
// // //       //           <p><strong>💳 Payment Mode:</strong> ${booking.ticketType}</p>
// // //       //           <p><strong>👤 Colected By:</strong> ${collectorType} </p>
// // //       //           <p><strong>✅ Status:</strong> Paid</p>
// // //       //         </div>

// // //       //         <p style="color: #333;">📱 Show this QR code at the theatre entrance:</p>
// // //       //         <div style="text-align: center; margin-top: 10px;">
// // //       //           <img src="cid:qrcode" alt="QR Code" style="width:150px; height:150px; border-radius:8px; border:1px solid #ccc;" />
// // //       //         </div>

// // //       //         <div style="margin-top: 25px; text-align: center;">
// // //       //           <a href="https://sweeden-2.onrender.comhost:5173/booking/${booking.bookingId}/${booking.email}/ordersnack"
// // //       //             style="display:inline-block; background: linear-gradient(90deg,#007bff,#00c6ff); color:#fff; padding:12px 24px; border-radius:8px; text-decoration:none; font-weight:500;">
// // //       //             🍿 Order Your Snacks
// // //       //           </a>
// // //       //         </div>

// // //       //         <p style="margin-top: 20px; text-align:center; color:#666;">
// // //       //           Thank you for booking with <strong>MovieZone</strong>!<br>
// // //       //           Enjoy your movie 🎥
// // //       //         </p>
// // //       //       </div>
// // //       //     </div>
// // //       //   </div>
// // //       //   `,
// // //       //   attachments: [
// // //       //     { filename: "qrcode.png", content: base64QR, content_id: "qrcode" },
// // //       //   ],
// // //       // });
// // //       await brevoClient.sendTransacEmail({
// // //         sender: { name: "Sweden Tamil Flim", email: "noreply@tamilmovie.no" },
// // //         to: [{ email: booking.email }],
// // //         subject: ✅ Payment Successful - ${booking.movieName},
// // //         htmlContent: `
// // //         <div style="font-family: 'Poppins', Arial, sans-serif; background: #f6f9fc; padding: 20px;">
// // //           <div style="max-width: 620px; margin: 0 auto; background: #fff; border-radius: 10px; box-shadow: 0 3px 10px rgba(0,0,0,0.08); overflow: hidden;">
            
// // //             <div style="background: linear-gradient(135deg, #007bff, #00c6ff); padding: 20px; text-align: center;">
// // //               <h2 style="color: #fff; margin: 0;">🎉 Payment Successful</h2>
// // //               <p style="color: #eaf6ff; margin: 5px 0;">Your booking is confirmed!</p>
// // //             </div>

// // //             <div style="padding: 25px;">
// // //               <p style="font-size: 16px; color: #333;">Hi <strong>${booking.name}</strong>,</p>
// // //                <p style="font-size: 16px; color: #333;"> booking id <strong>${booking.id}</strong>,</p>
// // //               <p style="color: #555;">We’ve received your payment for <strong>${booking.movieName}</strong>. Here are your booking details:</p>

// // //               <div style="background-color: #f2f8ff; padding: 15px 20px; border-radius: 8px; margin: 15px 0; color: #333;">
// // //                 <p><strong>🎬 Movie:</strong> ${booking.movieName}</p>
// // //                 <p><strong>📅 Date:</strong> ${formatDate(booking.date)}</p>
// // //                 <p><strong>⏰ Time:</strong> ${booking.timing}</p>
// // //                 <p><strong>💺 Seats:</strong> ${
// // //                   booking.seatNumbers && booking.seatNumbers.length
// // //                     ? booking.seatNumbers
// // //                         .map((s) =>
// // //                           s.row ? s.row + "-" + s.seat : String(s.seat)
// // //                         )
// // //                         .join(", ")
// // //                     : "N/A"
// // //                 }</p>
// // //                 <p><strong>💰 Total:</strong> SEK ${booking.totalAmount}</p>
// // //                 <p><strong>💳 Payment Mode:</strong> ${booking.ticketType}</p>
// // //                 <p><strong>👤 Colected By:</strong> ${collectorType} </p>
// // //                 <p><strong>✅ Status:</strong> Paid</p>
// // //               </div>

// // //               <p style="color: #333;">📱 Show this QR code at the theatre entrance:</p>
// // //               <div style="text-align: center; margin-top: 10px;">
// // //                 <img src="cid:qrcode" alt="QR Code" style="width:150px; height:150px; border-radius:8px; border:1px solid #ccc;" />
// // //               </div>

// // //               <div style="margin-top: 25px; text-align: center;">
// // //                 <a href="https://sweeden-2.onrender.comhost:5173/booking/${booking.bookingId}/${booking.email}/ordersnack"
// // //                   style="display:inline-block; background: linear-gradient(90deg,#007bff,#00c6ff); color:#fff; padding:12px 24px; border-radius:8px; text-decoration:none; font-weight:500;">
// // //                   🍿 Order Your Snacks
// // //                 </a>
// // //               </div>

// // //               <p style="margin-top: 20px; text-align:center; color:#666;">
// // //                 Thank you for booking with <strong>MovieZone</strong>!<br>
// // //                 Enjoy your movie 🎥
// // //               </p>
// // //             </div>
// // //           </div>
// // //         </div>
// // //         `,
// // //         attachment: [
// // //           { name: "qrcode.png", content: base64QR },
// // //         ],
// // //       });

     

// // //       return res.status(200).json({
// // //         success: true,
// // //         message: "✅ Payment marked as paid by Admin and email sent successfully",
// // //         booking,
// // //       });
// // //     }

// // //     // ✅ For other collector types (like "videoSpeed", etc.)
// // //     if (!paymentStatus || !["pending", "paid", "failed"].includes(paymentStatus.toLowerCase())) {
// // //       return res.status(400).json({ success: false, message: "Invalid payment status" });
// // //     }

// // //     const booking = await Booking.findOneAndUpdate(
// // //       { bookingId },
// // //       { paymentStatus, collectorType, collectorId },
// // //       { new: true }
// // //     );

// // //     if (!booking)
// // //       return res.status(404).json({ success: false, message: "Booking not found" });

// // //     // Send mail if payment done
// // //     if (paymentStatus.toLowerCase() === "paid") {
// // //       const qrDataUrl = await QRCode.toDataURL(JSON.stringify({ bookingId }));
// // //       const base64QR = qrDataUrl.split(",")[1];

// // //       await resend.emails.send({
// // //         from: "Sweden Tamil Flim <noreply@tamilmovie.no>",
// // //         to: booking.email,
// // //         subject: ✅ Payment Successful - ${booking.movieName},
// // //         html: `
// // //         <div style="font-family: 'Poppins', Arial, sans-serif; background: #f6f9fc; padding: 20px;">
// // //           <div style="max-width: 620px; margin: 0 auto; background: #fff; border-radius: 10px; box-shadow: 0 3px 10px rgba(0,0,0,0.08); overflow: hidden;">
            
// // //             <div style="background: linear-gradient(135deg, #007bff, #00c6ff); padding: 20px; text-align: center;">
// // //               <h2 style="color: #fff; margin: 0;">🎉 Payment Successful</h2>
// // //               <p style="color: #eaf6ff; margin: 5px 0;">Your booking is confirmed!</p>
// // //             </div>

// // //             <div style="padding: 25px;">
// // //               <p style="font-size: 16px; color: #333;">Hi <strong>${booking.name}</strong>,</p>
// // //               <p style="color: #555;">We’ve received your payment for <strong>${booking.movieName}</strong>. Here are your booking details:</p>

// // //               <div style="background-color: #f2f8ff; padding: 15px 20px; border-radius: 8px; margin: 15px 0; color: #333;">
// // //                 <p><strong>🎬 Movie:</strong> ${booking.movieName}</p>
// // //                 <p><strong>📅 Date:</strong> ${formatDate(booking.date)}</p>
// // //                 <p><strong>⏰ Time:</strong> ${booking.timing}</p>
// // //                 <p><strong>💺 Seats:</strong> ${
// // //                   (booking.seatNumbers && booking.seatNumbers.length)
// // //                     ? booking.seatNumbers
// // //                         .map(s => (s.row ? s.row + "-" + s.seat : String(s.seat)))
// // //                         .join(", ")
// // //                     : 'N/A'
// // //                 }</p>
// // //                 <p><strong>💰 Total:</strong> SEK ${booking.totalAmount}</p>
// // //                 <p><strong>💳 Payment Mode:</strong> ${booking.ticketType}</p>
// // //                 <p><strong>👤 Colected By:</strong> ${booking.collectorType} </p>
// // //                 <p><strong>✅ Status:</strong> Paid</p>
// // //               </div>

// // //               <p style="color: #333;">📱 Show this QR code at the theatre entrance:</p>
            

              

// // //               <p style="margin-top: 20px; text-align:center; color:#666;">
// // //                 Thank you for booking with <strong>MovieZone</strong>!<br>
// // //                 Enjoy your movie 🎥
// // //               </p>
// // //             </div>
// // //           </div>
// // //         </div>
// // //         `,
// // //         attachments: [
// // //           { filename: "qrcode.png", content: base64QR, content_id: "qrcode" },
// // //         ],
// // //       });
// // //     }

// // //     return res.status(200).json({
// // //       success: true,
// // //       message: "✅ Payment status updated successfully",
// // //       booking,
// // //     });
// // //   } catch (error) {
// // //     console.error("❌ Error in updatePaymentStatus:", error);
// // //     res.status(500).json({ success: false, message: error.message });
// // //   }
// // // };


// // const brevoClient = new Brevo.TransactionalEmailsApi();
// // brevoClient.authentications["apiKey"].apiKey = process.env.BREVO_API_KEY;

// // export const updatePaymentStatus = async (req, res) => {
// //   try {
// //     const { bookingId } = req.params;
// //     let { paymentStatus, collectorType, collectorId } = req.body;

// //     if (!bookingId)
// //       return res
// //         .status(400)
// //         .json({ success: false, message: "Booking ID is required" });

// //     let collector = null;
// //     if (collectorId)
// //       collector = await auth.findById(collectorId).select("name email");

// //     // ✅ ADMIN CASE
// //     if (collectorType === "Admin") {
// //       collectorType = "Admin";
// //       collectorId = "admin";
// //       const booking = await Booking.findOneAndUpdate(
// //         { bookingId },
// //         { paymentStatus: "paid", collectorType, collectorId },
// //         { new: true }
// //       );
// //       if (!booking)
// //         return res
// //           .status(404)
// //           .json({ success: false, message: "Booking not found" });

// //       // Generate QR
// //       const qrDataUrl = await QRCode.toDataURL(
// //         JSON.stringify({
// //           bookingId,
// //           movieName: booking.movieName,
// //           date: booking.date,
// //           timing: booking.timing,
// //           seatNumbers: booking.seatNumbers,
// //         })
// //       );
// //       const base64QR = qrDataUrl.split(",")[1];

// //       // ✅ Mail via Brevo
// //       await brevoClient.sendTransacEmail({
// //         sender: { name: "Sweden Tamil Flim", email:process.env.BREVO_EMAIL },
// //         to: [{ email: booking.email }],
// //         subject: ✅ Payment Successful - ${booking.movieName},
// //         htmlContent: `
// //         <div style="font-family: 'Poppins', Arial, sans-serif; background: #f6f9fc; padding: 20px;">
// //           <div style="max-width: 620px; margin: 0 auto; background: #fff; border-radius: 10px; box-shadow: 0 3px 10px rgba(0,0,0,0.08); overflow: hidden;">
            
// //             <div style="background: linear-gradient(135deg, #007bff, #00c6ff); padding: 20px; text-align: center;">
// //               <h2 style="color: #fff; margin: 0;">🎉 Payment Successful</h2>
// //               <p style="color: #eaf6ff; margin: 5px 0;">Your booking is confirmed!</p>
// //             </div>

// //             <div style="padding: 25px;">
// //               <p style="font-size: 16px; color: #333;">Hi <strong>${booking.name}</strong>,</p>
// //                <p style="font-size: 16px; color: #333;"> booking id <strong>${booking.id}</strong>,</p>
// //               <p style="color: #555;">We’ve received your payment for <strong>${booking.movieName}</strong>. Here are your booking details:</p>

// //               <div style="background-color: #f2f8ff; padding: 15px 20px; border-radius: 8px; margin: 15px 0; color: #333;">
// //                 <p><strong>🎬 Movie:</strong> ${booking.movieName}</p>
// //                 <p><strong>📅 Date:</strong> ${formatDate(booking.date)}</p>
// //                 <p><strong>⏰ Time:</strong> ${booking.timing}</p>
// //                 <p><strong>💺 Seats:</strong> ${
// //                   booking.seatNumbers && booking.seatNumbers.length
// //                     ? booking.seatNumbers
// //                         .map((s) =>
// //                           s.row ? s.row + "-" + s.seat : String(s.seat)
// //                         )
// //                         .join(", ")
// //                     : "N/A"
// //                 }</p>
// //                 <p><strong>💰 Total:</strong> SEK ${booking.totalAmount}</p>
// //                 <p><strong>💳 Payment Mode:</strong> ${booking.ticketType}</p>
// //                 <p><strong>👤 Colected By:</strong> ${collectorType} </p>
// //                 <p><strong>✅ Status:</strong> Paid</p>
// //               </div>

// //               <p style="color: #333;">📱 Show this QR code at the theatre entrance:</p>
             

              

// //               <p style="margin-top: 20px; text-align:center; color:#666;">
// //                 Thank you for booking with <strong>Sweden Tamil Flim</strong>!<br>
// //                 Enjoy your movie 🎥
// //               </p>
// //             </div>
// //           </div>
// //         </div>
// //         `,
// //         attachment: [
// //           { name: "qrcode.png", content: base64QR },
// //         ],
// //       });

// //       return res.status(200).json({
// //         success: true,
// //         message:
// //           "✅ Payment marked as paid by Admin and email sent successfully",
// //         booking,
// //       });
// //     }

// //     // ✅ Other collector types
// //     if (
// //       !paymentStatus ||
// //       !["pending", "paid", "failed"].includes(paymentStatus.toLowerCase())
// //     ) {
// //       return res
// //         .status(400)
// //         .json({ success: false, message: "Invalid payment status" });
// //     }

// //     const booking = await Booking.findOneAndUpdate(
// //       { bookingId },
// //       { paymentStatus, collectorType, collectorId },
// //       { new: true }
// //     );

// //     if (!booking)
// //       return res
// //         .status(404)
// //         .json({ success: false, message: "Booking not found" });

// //     // ✅ Send email if payment done
// //     if (paymentStatus.toLowerCase() === "paid") {
// //       const qrDataUrl = await QRCode.toDataURL(JSON.stringify({ bookingId }));
// //       const base64QR = qrDataUrl.split(",")[1];

// //       await brevoClient.sendTransacEmail({
// //         sender: { name: "Sweden Tamil Flim", email: process.env.BREVO_EMAIL },
// //         to: [{ email: booking.email }],
// //         subject: ✅ Payment Successful - ${booking.movieName},
// //         htmlContent: `
// //         <div style="font-family: 'Poppins', Arial, sans-serif; background: #f6f9fc; padding: 20px;">
// //           <div style="max-width: 620px; margin: 0 auto; background: #fff; border-radius: 10px; box-shadow: 0 3px 10px rgba(0,0,0,0.08); overflow: hidden;">
            
// //             <div style="background: linear-gradient(135deg, #007bff, #00c6ff); padding: 20px; text-align: center;">
// //               <h2 style="color: #fff; margin: 0;">🎉 Payment Successful</h2>
// //               <p style="color: #eaf6ff; margin: 5px 0;">Your booking is confirmed!</p>
// //             </div>

// //             <div style="padding: 25px;">
// //               <p style="font-size: 16px; color: #333;">Hi <strong>${booking.name}</strong>,</p>
// //               <p style="color: #555;">We’ve received your payment for <strong>${booking.movieName}</strong>. Here are your booking details:</p>

// //               <div style="background-color: #f2f8ff; padding: 15px 20px; border-radius: 8px; margin: 15px 0; color: #333;">
// //                 <p><strong>🎬 Movie:</strong> ${booking.movieName}</p>
// //                 <p><strong>📅 Date:</strong> ${formatDate(booking.date)}</p>
// //                 <p><strong>⏰ Time:</strong> ${booking.timing}</p>
// //                 <p><strong>💺 Seats:</strong> ${
// //                   booking.seatNumbers && booking.seatNumbers.length
// //                     ? booking.seatNumbers
// //                         .map((s) =>
// //                           s.row ? s.row + "-" + s.seat : String(s.seat)
// //                         )
// //                         .join(", ")
// //                     : "N/A"
// //                 }</p>
// //                 <p><strong>💰 Total:</strong> SEK ${booking.totalAmount}</p>
// //                 <p><strong>💳 Payment Mode:</strong> ${booking.ticketType}</p>
// //                 <p><strong>👤 Colected By:</strong> ${booking.collectorType} </p>
// //                 <p><strong>✅ Status:</strong> Paid</p>
// //               </div>

// //               <p style="color: #333;">📱 Show this QR code at the theatre entrance:</p>

// //               <p style="margin-top: 20px; text-align:center; color:#666;">
// //                 Thank you for booking with <strong>Sweden Tamil Flim</strong>!<br>
// //                 Enjoy your movie 🎥
// //               </p>
// //             </div>
// //           </div>
// //         </div>
// //         `,
// //         attachment: [
// //           { name: "qrcode.png", content: base64QR },
// //         ],
// //       });
// //     }

// //     return res.status(200).json({
// //       success: true,
// //       message: "✅ Payment status updated successfully",
// //       booking,
// //     });
// //   } catch (error) {
// //     console.error("❌ Error in updatePaymentStatus:", error);
// //     res.status(500).json({ success: false, message: error.message });
// //   }
// // };





// // export const getTotalShows = async (req, res) => {
// //   try {
// //     const { movieName } = req.query; //
// //     if (!movieName) {
// //       return res.status(400).json({ success: false, message: "movieName is required" });
// //     }

// //     // Find movie by name
// //     const movie = await Movies.findOne({ title: movieName });

// //     if (!movie) {
// //       return res.status(404).json({ success: false, message: "Movie not found" });
// //     }

// //     // Count total shows
// //     const totalShows = movie.shows?.length || 0;

// //     res.json({
// //       success: true,
// //       movieName: movie.title,
// //       totalShows,
// //     });
// //   } catch (error) {
// //     console.error(error);
// //     res.status(500).json({ success: false, message: error.message });
// //   }
// // };








// // export const getBookingById = async (req, res) => {
// //   try {
// //     const { bookingId } = req.params;

// //     if (!bookingId) {
// //       return res.status(400).json({
// //         success: false,
// //         message: "bookingId parameter is required",
// //       });
// //     }

// //     const booking = await Booking.findOne({ bookingId });

// //     if (!booking) {
// //       return res.status(404).json({
// //         success: false,
// //         message: "Booking not found",
// //       });
// //     }

   
// //     res.json({
// //       success: true,
// //       message: "Booking fetched",
// //       data: booking,
// //     });

// //   } catch (error) {
// //     console.error(error);
// //     res.status(500).json({
// //       success: false,
// //       message: error.message,
// //     });
// //   }
// // };



// // export const updateBookingStatus = async (req, res) => {
// //   try {
// //     const { bookingId } = req.params;
// //     const { paymentStatus, unPaidByID, collectorType, unPaidByName, updates } = req.body; // ✅ include updates

// //     // 1️⃣ Validate Booking ID
// //     if (!bookingId || typeof bookingId !== "string") {
// //       return res.status(400).json({
// //         success: false,
// //         message: "Invalid or missing bookingId in request params.",
// //       });
// //     }

// //     // 2️⃣ Ensure at least one update is provided
// //     if (!updates && !paymentStatus && !collectorType && !unPaidByID) {
// //       return res.status(400).json({
// //         success: false,
// //         message:
// //           "No valid update data provided. Include updates object or direct fields like paymentStatus, collectorType, etc.",
// //       });
// //     }

// //     // 3️⃣ Validate updates type
// //     if (updates && typeof updates !== "object") {
// //       return res.status(400).json({
// //         success: false,
// //         message: "updates must be an object with valid key-value pairs.",
// //       });
// //     }

// //     // 4️⃣ Build update data safely (merge both methods)
// //     const updateData = {
// //       ...(updates || {}),
// //       ...(paymentStatus ? { paymentStatus } : {}),
// //       ...(collectorType ? { collectorType } : {}),
// //       ...(unPaidByID ? { unPaidByID } : {}),
// //       ...(unPaidByName ? { unPaidByName } : {}),
// //     };

// //     console.log("🟢 Incoming Booking Update:", {
// //       bookingId,
// //       updateData,
// //     });

// //     // 5️⃣ Perform update with validation
// //     const booking = await Booking.findOneAndUpdate(
// //       { bookingId },
// //       { $set: updateData },
// //       { new: true, runValidators: true }
// //     );

// //     // 6️⃣ Check if booking exists
// //     if (!booking) {
// //       return res.status(404).json({
// //         success: false,
// //         message: Booking with ID '${bookingId}' not found.,
// //       });
// //     }

// //     // 7️⃣ Success
// //     return res.status(200).json({
// //       success: true,
// //       message: "✅ Booking updated successfully.",
// //       data: booking,
// //     });

// //   } catch (err) {
// //     console.error("❌ Booking update error:", err);

// //     if (err.name === "ValidationError") {
// //       return res.status(400).json({
// //         success: false,
// //         message: "Schema validation failed.",
// //         errors: Object.keys(err.errors).map(
// //           (field) => ${field}: ${err.errors[field].message}
// //         ),
// //       });
// //     }

// //     if (err.name === "CastError") {
// //       return res.status(400).json({
// //         success: false,
// //         message: Invalid data type for field '${err.path}'.,
// //       });
// //     }

// //     return res.status(500).json({
// //       success: false,
// //       message: "Internal server error while updating booking.",
// //       error: err.message,
// //     });
// //   }
// // };


// // controllers/bookingController.js
// import Booking from "../Models/Booking.js";
// import Movies from "../Models/Movies.js";
// import QRCode from "qrcode";
// import auth from "../Models/users.js";
// import Brevo from "@getbrevo/brevo";

// const brevoClient = new Brevo.TransactionalEmailsApi();
// brevoClient.authentications["apiKey"].apiKey = process.env.BREVO_API_KEY;

// export const getTotalSeats = async (req, res) => {
//   try {
//     const { movieName } = req.query;

//     const matchStage = movieName ? { movieName } : {};

//     const totalSeats = await Booking.aggregate([
//       { $match: matchStage },
//       {
//         $group: {
//           _id: null,
//           totalSeats: { $sum: "$totalSeatsSelected" }
//         }
//       }
//     ]);

//     res.json({
//       success: true,
//       totalSeats: totalSeats[0]?.totalSeats || 0
//     });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// export const pendingMoney = async (req, res) => {
//   try {
//     const { paymentStatus, movieName } = req.query;
    
//     // Build query filter
//     const filter = {};
//     if (movieName) filter.movieName = movieName;
//     if (paymentStatus) filter.paymentStatus = paymentStatus;

//     // If no filter at all, return error
//     if (Object.keys(filter).length === 0) {
//       return res.status(400).json({
//         success: false,
//         message: "At least one filter parameter (movieName or paymentStatus) is required",
//       });
//     }

//     // Get all bookings with the requested filters
//     const bookings = await Booking.find(filter);

//     // Calculate total amount
//     const totalAmount = bookings.reduce((sum, b) => sum + b.totalAmount, 0);

//     res.json({
//       success: true,
//       message: "Bookings fetched successfully",
//       data: bookings,
//       totalAmount,
//     });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({
//       success: false,
//       message: "Error fetching bookings",
//     });
//   }
// };

// // Helper functions
// function formatDate(dateStr) {
//   return new Date(dateStr).toLocaleDateString("en-GB", {
//     day: "2-digit",
//     month: "short",
//     year: "numeric",
//   });
// }

// export const updatePaymentStatus = async (req, res) => {
//   try {
//     const { bookingId } = req.params;
//     let { paymentStatus, collectorType, collectorId } = req.body;

//     if (!bookingId)
//       return res
//         .status(400)
//         .json({ success: false, message: "Booking ID is required" });

//     let collector = null;
//     if (collectorId)
//       collector = await auth.findById(collectorId).select("name email");

//     // ✅ ADMIN CASE
//     if (collectorType === "Admin") {
//       collectorType = "Admin";
//       collectorId = "admin";
//       const booking = await Booking.findOneAndUpdate(
//         { bookingId },
//         { paymentStatus: "paid", collectorType, collectorId },
//         { new: true }
//       );
//       if (!booking)
//         return res
//           .status(404)
//           .json({ success: false, message: "Booking not found" });

//       // Generate QR
//       const qrDataUrl = await QRCode.toDataURL(
//         JSON.stringify({
//           bookingId,
//           movieName: booking.movieName,
//           date: booking.date,
//           timing: booking.timing,
//           seatNumbers: booking.seatNumbers,
//         })
//       );
//       const base64QR = qrDataUrl.split(",")[1];

//       // ✅ Mail via Brevo
//       try {
//         await brevoClient.sendTransacEmail({
//           sender: { name: "Sweden Tamil Flim", email: process.env.BREVO_EMAIL },
//           to: [{ email: booking.email }],
//           subject: ✅ Payment Successful - ${booking.movieName},
//           htmlContent: `
//           <div style="font-family: 'Poppins', Arial, sans-serif; background: #f6f9fc; padding: 20px;">
//             <div style="max-width: 620px; margin: 0 auto; background: #fff; border-radius: 10px; box-shadow: 0 3px 10px rgba(0,0,0,0.08); overflow: hidden;">
              
//               <div style="background: linear-gradient(135deg, #007bff, #00c6ff); padding: 20px; text-align: center;">
//                 <h2 style="color: #fff; margin: 0;">🎉 Payment Successful</h2>
//                 <p style="color: #eaf6ff; margin: 5px 0;">Your booking is confirmed!</p>
//               </div>

//               <div style="padding: 25px;">
//                 <p style="font-size: 16px; color: #333;">Hi <strong>${booking.name}</strong>,</p>
//                  <p style="font-size: 16px; color: #333;"> booking id <strong>${booking.bookingId}</strong>,</p>
//                 <p style="color: #555;">We've received your payment for <strong>${booking.movieName}</strong>. Here are your booking details:</p>

//                 <div style="background-color: #f2f8ff; padding: 15px 20px; border-radius: 8px; margin: 15px 0; color: #333;">
//                   <p><strong>🎬 Movie:</strong> ${booking.movieName}</p>
//                   <p><strong>📅 Date:</strong> ${formatDate(booking.date)}</p>
//                   <p><strong>⏰ Time:</strong> ${booking.timing}</p>
//                   <p><strong>💺 Seats:</strong> ${
//                     booking.seatNumbers && booking.seatNumbers.length
//                       ? booking.seatNumbers
//                           .map((s) =>
//                             s.row ? s.row + "-" + s.seat : String(s.seat)
//                           )
//                           .join(", ")
//                       : "N/A"
//                   }</p>
//                   <p><strong>💰 Total:</strong> SEK ${booking.totalAmount}</p>
//                   <p><strong>💳 Payment Mode:</strong> ${booking.ticketType}</p>
//                   <p><strong>👤 Collected By:</strong> ${collectorType} </p>
//                   <p><strong>✅ Status:</strong> Paid</p>
//                 </div>

//                 <p style="color: #333;">📱 Show this QR code at the theatre entrance:</p>
               

//                 <p style="margin-top: 20px; text-align:center; color:#666;">
//                   Thank you for booking with <strong>Sweden Tamil Flim</strong>!<br>
//                   Enjoy your movie 🎥
//                 </p>
//               </div>
//             </div>
//           </div>
//           `,
//           attachment: [
//             { name: "qrcode.png", content: base64QR },
//           ],
//         });
//       } catch (emailError) {
//         console.error("Email sending failed:", emailError);
//       }

//       return res.status(200).json({
//         success: true,
//         message: "✅ Payment marked as paid by Admin and email sent successfully",
//         booking,
//       });
//     }

//     // ✅ Other collector types
//     if (
//       !paymentStatus ||
//       !["pending", "paid", "failed"].includes(paymentStatus.toLowerCase())
//     ) {
//       return res
//         .status(400)
//         .json({ success: false, message: "Invalid payment status" });
//     }

//     const booking = await Booking.findOneAndUpdate(
//       { bookingId },
//       { paymentStatus, collectorType, collectorId },
//       { new: true }
//     );

//     if (!booking)
//       return res
//         .status(404)
//         .json({ success: false, message: "Booking not found" });

//     // ✅ Send email if payment done
//     if (paymentStatus.toLowerCase() === "paid") {
//       const qrDataUrl = await QRCode.toDataURL(JSON.stringify({ bookingId }));
//       const base64QR = qrDataUrl.split(",")[1];

//       try {
//         await brevoClient.sendTransacEmail({
//           sender: { name: "Sweden Tamil Flim", email: process.env.BREVO_EMAIL },
//           to: [{ email: booking.email }],
//           subject: ✅ Payment Successful - ${booking.movieName},
//           htmlContent: `
//           <div style="font-family: 'Poppins', Arial, sans-serif; background: #f6f9fc; padding: 20px;">
//             <div style="max-width: 620px; margin: 0 auto; background: #fff; border-radius: 10px; box-shadow: 0 3px 10px rgba(0,0,0,0.08); overflow: hidden;">
              
//               <div style="background: linear-gradient(135deg, #007bff, #00c6ff); padding: 20px; text-align: center;">
//                 <h2 style="color: #fff; margin: 0;">🎉 Payment Successful</h2>
//                 <p style="color: #eaf6ff; margin: 5px 0;">Your booking is confirmed!</p>
//               </div>

//               <div style="padding: 25px;">
//                 <p style="font-size: 16px; color: #333;">Hi <strong>${booking.name}</strong>,</p>
//                 <p style="color: #555;">We've received your payment for <strong>${booking.movieName}</strong>. Here are your booking details:</p>

//                 <div style="background-color: #f2f8ff; padding: 15px 20px; border-radius: 8px; margin: 15px 0; color: #333;">
//                   <p><strong>🎬 Movie:</strong> ${booking.movieName}</p>
//                   <p><strong>📅 Date:</strong> ${formatDate(booking.date)}</p>
//                   <p><strong>⏰ Time:</strong> ${booking.timing}</p>
//                   <p><strong>💺 Seats:</strong> ${
//                     booking.seatNumbers && booking.seatNumbers.length
//                       ? booking.seatNumbers
//                           .map((s) =>
//                             s.row ? s.row + "-" + s.seat : String(s.seat)
//                           )
//                           .join(", ")
//                       : "N/A"
//                   }</p>
//                   <p><strong>💰 Total:</strong> SEK ${booking.totalAmount}</p>
//                   <p><strong>💳 Payment Mode:</strong> ${booking.ticketType}</p>
//                   <p><strong>👤 Collected By:</strong> ${booking.collectorType || 'N/A'} </p>
//                   <p><strong>✅ Status:</strong> Paid</p>
//                 </div>

//                 <p style="color: #333;">📱 Show this QR code at the theatre entrance:</p>

//                 <p style="margin-top: 20px; text-align:center; color:#666;">
//                   Thank you for booking with <strong>Sweden Tamil Flim</strong>!<br>
//                   Enjoy your movie 🎥
//                 </p>
//               </div>
//             </div>
//           </div>
//           `,
//           attachment: [
//             { name: "qrcode.png", content: base64QR },
//           ],
//         });
//       } catch (emailError) {
//         console.error("Email sending failed:", emailError);
//       }
//     }

//     return res.status(200).json({
//       success: true,
//       message: "✅ Payment status updated successfully",
//       booking,
//     });
//   } catch (error) {
//     console.error("❌ Error in updatePaymentStatus:", error);
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// export const getTotalShows = async (req, res) => {
//   try {
//     const { movieName } = req.query;
//     if (!movieName) {
//       return res.status(400).json({ success: false, message: "movieName is required" });
//     }

//     const movie = await Movies.findOne({ title: movieName });

//     if (!movie) {
//       return res.status(404).json({ success: false, message: "Movie not found" });
//     }

//     const totalShows = movie.shows?.length || 0;

//     res.json({
//       success: true,
//       movieName: movie.title,
//       totalShows,
//     });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// export const getBookingById = async (req, res) => {
//   try {
//     const { bookingId } = req.params;

//     if (!bookingId) {
//       return res.status(400).json({
//         success: false,
//         message: "bookingId parameter is required",
//       });
//     }

//     const booking = await Booking.findOne({ bookingId });

//     if (!booking) {
//       return res.status(404).json({
//         success: false,
//         message: "Booking not found",
//       });
//     }

//     res.json({
//       success: true,
//       message: "Booking fetched",
//       data: booking,
//     });

//   } catch (error) {
//     console.error(error);
//     res.status(500).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };

// export const updateBookingStatus = async (req, res) => {
//   try {
//     const { bookingId } = req.params;
//     const { paymentStatus, unPaidByID, collectorType, unPaidByName, updates } = req.body;

//     if (!bookingId || typeof bookingId !== "string") {
//       return res.status(400).json({
//         success: false,
//         message: "Invalid or missing bookingId in request params.",
//       });
//     }

//     // Build update data safely
//     const updateData = {
//       ...(updates || {}),
//       ...(paymentStatus ? { paymentStatus } : {}),
//       ...(collectorType ? { collectorType } : {}),
//       ...(unPaidByID ? { unPaidByID } : {}),
//       ...(unPaidByName ? { unPaidByName } : {}),
//     };

//     // Add updatedAt timestamp
//     updateData.updatedAt = new Date();

//     const booking = await Booking.findOneAndUpdate(
//       { bookingId },
//       { $set: updateData },
//       { new: true, runValidators: true }
//     );

//     if (!booking) {
//       return res.status(404).json({
//         success: false,
//         message: Booking with ID '${bookingId}' not found.,
//       });
//     }

//     return res.status(200).json({
//       success: true,
//       message: "✅ Booking updated successfully.",
//       data: booking,
//     });

//   } catch (err) {
//     console.error("❌ Booking update error:", err);

//     if (err.name === "ValidationError") {
//       return res.status(400).json({
//         success: false,
//         message: "Schema validation failed.",
//         errors: Object.keys(err.errors).map(
//           (field) => ${field}: ${err.errors[field].message}
//         ),
//       });
//     }

//     if (err.name === "CastError") {
//       return res.status(400).json({
//         success: false,
//         message: Invalid data type for field '${err.path}'.,
//       });
//     }

//     return res.status(500).json({
//       success: false,
//       message: "Internal server error while updating booking.",
//       error: err.message,
//     });
//   }
// };

// // NEW: Get booking statistics with ticket counts
// export const getBookingStats = async (req, res) => {
//   try {
//     const { movieName } = req.query;
    
//     const filter = movieName ? { movieName } : {};
    
//     const stats = await Booking.aggregate([
//       { $match: filter },
//       {
//         $group: {
//           _id: null,
//           totalBookings: { $sum: 1 },
//           totalSeats: { $sum: "$totalSeatsSelected" },
//           totalAdultTickets: { $sum: "$adult" },
//           totalKidsTickets: { $sum: "$kids" },
//           totalExtraTickets: { $sum: "$extra" },
//           totalAmount: { $sum: "$totalAmount" },
//           totalPaidAmount: {
//             $sum: {
//               $cond: [{ $eq: ["$paymentStatus", "paid"] }, "$totalAmount", 0]
//             }
//           },
//           totalPendingAmount: {
//             $sum: {
//               $cond: [{ $eq: ["$paymentStatus", "pending"] }, "$totalAmount", 0]
//             }
//           }
//         }
//       }
//     ]);

//     const result = stats[0] || {
//       totalBookings: 0,
//       totalSeats: 0,
//       totalAdultTickets: 0,
//       totalKidsTickets: 0,
//       totalExtraTickets: 0,
//       totalAmount: 0,
//       totalPaidAmount: 0,
//       totalPendingAmount: 0
//     };

//     res.json({
//       success: true,
//       data: result
//     });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({
//       success: false,
//       message: error.message
//     });
//   }
// };


// controller/dashBoardController.js

import Booking from "../Models/Booking.js";
import Movies from "../Models/Movies.js";
import QRCode from "qrcode";
import auth from "../Models/users.js";
import Brevo from "@getbrevo/brevo";

const brevoClient = new Brevo.TransactionalEmailsApi();
brevoClient.authentications["apiKey"].apiKey = process.env.BREVO_API_KEY;

// 🧩 Helper function
function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

// ✅ TOTAL SEATS
export const getTotalSeats = async (req, res) => {
  try {
    const { movieName } = req.query;

    const matchStage = movieName ? { movieName } : {};

    const totalSeats = await Booking.aggregate([
      { $match: matchStage },
      {
        $group: {
          _id: null,
          totalSeats: { $sum: "$totalSeatsSelected" },
        },
      },
    ]);

    res.json({
      success: true,
      totalSeats: totalSeats[0]?.totalSeats || 0,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// ✅ PENDING MONEY (OR FILTERED MONEY)
export const pendingMoney = async (req, res) => {
  try {
    const { paymentStatus, movieName } = req.query;

    const filter = {};
    if (movieName) filter.movieName = movieName;
    if (paymentStatus) filter.paymentStatus = paymentStatus;

    if (Object.keys(filter).length === 0) {
      return res.status(400).json({
        success: false,
        message:
          "At least one filter parameter (movieName or paymentStatus) is required",
      });
    }

    const bookings = await Booking.find(filter);

    const totalAmount = bookings.reduce((sum, b) => sum + b.totalAmount, 0);

    res.json({
      success: true,
      message: "Bookings fetched successfully",
      data: bookings,
      totalAmount,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Error fetching bookings",
    });
  }
};

// ✅ UPDATE PAYMENT STATUS  (WITH COMMENT STORAGE)
export const updatePaymentStatus = async (req, res) => {
  try {
    const { bookingId } = req.params;

    let {
      paymentStatus,
      collectorType,
      collectorId,
      paymentComment, // ✅ NEW COMMENT FIELD
    } = req.body;

    if (!bookingId) {
      return res
        .status(400)
        .json({ success: false, message: "Booking ID is required" });
    }

    let collector = null;
    if (collectorId) {
      collector = await auth.findById(collectorId).select("name email");
    }

    // ✅ ADMIN CASE (force paid + store comment)
    if (collectorType === "Admin") {
      collectorType = "Admin";
      collectorId = "admin";

      const booking = await Booking.findOneAndUpdate(
        { bookingId },
        {
          paymentStatus: "paid",
          collectorType,
          collectorId,

          // ✅ Save latest comment
          paymentComment: paymentComment || "",

          // ✅ Push comment to history
          $push: {
            paymentCommentHistory: {
              comment: paymentComment || "",
              collectorType,
              collectorId,
              status: "paid",
              time: new Date(),
            },
          },
        },
        { new: true }
      );

      if (!booking) {
        return res
          .status(404)
          .json({ success: false, message: "Booking not found" });
      }

      // ✅ Generate QR
      const qrDataUrl = await QRCode.toDataURL(
        JSON.stringify({
          bookingId,
          movieName: booking.movieName,
          date: booking.date,
          timing: booking.timing,
          seatNumbers: booking.seatNumbers,
        })
      );
      const base64QR = qrDataUrl.split(",")[1];

      // ✅ Send email via Brevo
      try {
        await brevoClient.sendTransacEmail({
          sender: {
            name: "Sweden Tamil Flim",
            email: process.env.BREVO_EMAIL,
          },
          to: [{ email: booking.email }],
          subject: `✅ Payment Successful - ${booking.movieName}`,
          htmlContent: `
          <div style="font-family: 'Poppins', Arial, sans-serif; background: #f6f9fc; padding: 20px;">
            <div style="max-width: 620px; margin: 0 auto; background: #fff; border-radius: 10px; box-shadow: 0 3px 10px rgba(0,0,0,0.08); overflow: hidden;">
              
              <div style="background: linear-gradient(135deg, #007bff, #00c6ff); padding: 20px; text-align: center;">
                <h2 style="color: #fff; margin: 0;">🎉 Payment Successful</h2>
                <p style="color: #eaf6ff; margin: 5px 0;">Your booking is confirmed!</p>
              </div>

              <div style="padding: 25px;">
                <p style="font-size: 16px; color: #333;">Hi <strong>${booking.name}</strong>,</p>
                <p style="font-size: 16px; color: #333;">Booking ID: <strong>${booking.bookingId}</strong>,</p>

                <p style="color: #555;">We’ve received your payment for <strong>${booking.movieName}</strong>.</p>

                <div style="background-color: #f2f8ff; padding: 15px 20px; border-radius: 8px; margin: 15px 0; color: #333;">
                  <p><strong>🎬 Movie:</strong> ${booking.movieName}</p>
                  <p><strong>📅 Date:</strong> ${formatDate(booking.date)}</p>
                  <p><strong>⏰ Time:</strong> ${booking.timing}</p>
                  <p><strong>💺 Seats:</strong> ${
                    booking.seatNumbers?.length
                      ? booking.seatNumbers
                          .map((s) =>
                            s.row ? s.row + "-" + s.seat : String(s.seat)
                          )
                          .join(", ")
                      : "N/A"
                  }</p>
                  <p><strong>💰 Total:</strong> SEK ${booking.totalAmount}</p>
                  <p><strong>💳 Payment Mode:</strong> ${booking.ticketType}</p>
                  <p><strong>👤 Collected By:</strong> ${collectorType}</p>
                  <p><strong>✅ Status:</strong> Paid</p>
                </div>

                <p style="color: #333;">📱 Show this QR code at the theatre entrance.</p>

                <p style="margin-top: 20px; text-align:center; color:#666;">
                  Thank you for booking with <strong>Sweden Tamil Flim</strong>!<br/>
                  Enjoy your movie 🎥
                </p>
              </div>
            </div>
          </div>
          `,
          attachment: [{ name: "qrcode.png", content: base64QR }],
        });
      } catch (emailError) {
        console.error("Email sending failed:", emailError);
      }

      return res.status(200).json({
        success: true,
        message: "✅ Paid by Admin + comment stored",
        booking,
      });
    }

    // ✅ NORMAL COLLECTORS
    if (
      !paymentStatus ||
      !["pending", "paid", "failed"].includes(paymentStatus.toLowerCase())
    ) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid payment status" });
    }

    const booking = await Booking.findOneAndUpdate(
      { bookingId },
      {
        paymentStatus,
        collectorType,
        collectorId,

        // ✅ store latest comment
        paymentComment: paymentComment || "",

        // ✅ add comment to history
        $push: {
          paymentCommentHistory: {
            comment: paymentComment || "",
            collectorType,
            collectorId,
            status: paymentStatus,
            time: new Date(),
          },
        },
      },
      { new: true }
    );

    if (!booking) {
      return res
        .status(404)
        .json({ success: false, message: "Booking not found" });
    }

    // ✅ optional email send when paid (your existing logic can stay)
    if (paymentStatus.toLowerCase() === "paid") {
      const qrDataUrl = await QRCode.toDataURL(JSON.stringify({ bookingId }));
      const base64QR = qrDataUrl.split(",")[1];

      try {
        await brevoClient.sendTransacEmail({
          sender: {
            name: "Sweden Tamil Flim",
            email: process.env.BREVO_EMAIL,
          },
          to: [{ email: booking.email }],
          subject: `✅ Payment Successful - ${booking.movieName}`,
          htmlContent: `
          <div style="font-family: 'Poppins', Arial, sans-serif; background: #f6f9fc; padding: 20px;">
            <div style="max-width: 620px; margin: 0 auto; background: #fff; border-radius: 10px; box-shadow: 0 3px 10px rgba(0,0,0,0.08); overflow: hidden;">
              <div style="background: linear-gradient(135deg, #007bff, #00c6ff); padding: 20px; text-align: center;">
                <h2 style="color: #fff; margin: 0;">🎉 Payment Successful</h2>
                <p style="color: #eaf6ff; margin: 5px 0;">Your booking is confirmed!</p>
              </div>

              <div style="padding: 25px;">
                <p style="font-size: 16px; color: #333;">Hi <strong>${booking.name}</strong>,</p>
                <p style="color: #555;">We’ve received your payment for <strong>${booking.movieName}</strong>.</p>

                <div style="background-color: #f2f8ff; padding: 15px 20px; border-radius: 8px; margin: 15px 0; color: #333;">
                  <p><strong>🎬 Movie:</strong> ${booking.movieName}</p>
                  <p><strong>📅 Date:</strong> ${formatDate(booking.date)}</p>
                  <p><strong>⏰ Time:</strong> ${booking.timing}</p>
                  <p><strong>💺 Seats:</strong> ${
                    booking.seatNumbers?.length
                      ? booking.seatNumbers
                          .map((s) =>
                            s.row ? s.row + "-" + s.seat : String(s.seat)
                          )
                          .join(", ")
                      : "N/A"
                  }</p>
                  <p><strong>💰 Total:</strong> SEK ${booking.totalAmount}</p>
                  <p><strong>💳 Payment Mode:</strong> ${booking.ticketType}</p>
                  <p><strong>👤 Collected By:</strong> ${
                    booking.collectorType || "N/A"
                  }</p>
                  <p><strong>✅ Status:</strong> Paid</p>
                </div>

                <p style="margin-top: 20px; text-align:center; color:#666;">
                  Thank you for booking with <strong>Sweden Tamil Flim</strong>!<br/>
                  Enjoy your movie 🎥
                </p>
              </div>
            </div>
          </div>
          `,
          attachment: [{ name: "qrcode.png", content: base64QR }],
        });
      } catch (emailError) {
        console.error("Email sending failed:", emailError);
      }
    }

    return res.status(200).json({
      success: true,
      message: "✅ Payment updated + comment stored",
      booking,
    });
  } catch (error) {
    console.error("❌ Error in updatePaymentStatus:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// ✅ TOTAL SHOWS
export const getTotalShows = async (req, res) => {
  try {
    const { movieName } = req.query;
    if (!movieName) {
      return res
        .status(400)
        .json({ success: false, message: "movieName is required" });
    }

    const movie = await Movies.findOne({ title: movieName });

    if (!movie) {
      return res
        .status(404)
        .json({ success: false, message: "Movie not found" });
    }

    const totalShows = movie.shows?.length || 0;

    res.json({
      success: true,
      movieName: movie.title,
      totalShows,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// ✅ GET BOOKING BY ID
export const getBookingById = async (req, res) => {
  try {
    const { bookingId } = req.params;

    if (!bookingId) {
      return res.status(400).json({
        success: false,
        message: "bookingId parameter is required",
      });
    }

    const booking = await Booking.findOne({ bookingId });

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found",
      });
    }

    res.json({
      success: true,
      message: "Booking fetched",
      data: booking,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ✅ UPDATE BOOKING STATUS (OTHER FIELDS)
export const updateBookingStatus = async (req, res) => {
  try {
    const { bookingId } = req.params;
    const {
      paymentStatus,
      unPaidByID,
      collectorType,
      unPaidByName,
      updates,
    } = req.body;

    if (!bookingId || typeof bookingId !== "string") {
      return res.status(400).json({
        success: false,
        message: "Invalid or missing bookingId in request params.",
      });
    }

    const updateData = {
      ...(updates || {}),
      ...(paymentStatus ? { paymentStatus } : {}),
      ...(collectorType ? { collectorType } : {}),
      ...(unPaidByID ? { unPaidByID } : {}),
      ...(unPaidByName ? { unPaidByName } : {}),
    };

    updateData.updatedAt = new Date();

    const booking = await Booking.findOneAndUpdate(
      { bookingId },
      { $set: updateData },
      { new: true, runValidators: true }
    );

    if (!booking) {
      return res.status(404).json({
        success: false,
        message:` Booking with ID '${bookingId}' not found.`,
      });
    }

    return res.status(200).json({
      success: true,
      message: "✅ Booking updated successfully.",
      data: booking,
    });
  } catch (err) {
    console.error("❌ Booking update error:", err);

    if (err.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: "Schema validation failed.",
        errors: Object.keys(err.errors).map(
          (field) => `${field}: ${err.errors[field].message}`
        ),
      });
    }

    if (err.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: `Invalid data type for field '${err.path}'.`,
      });
    }

    return res.status(500).json({
      success: false,
      message: "Internal server error while updating booking.",
      error: err.message,
    });
  }
};

// ✅ BOOKING STATS API
export const getBookingStats = async (req, res) => {
  try {
    const { movieName } = req.query;

    const filter = movieName ? { movieName } : {};

    const stats = await Booking.aggregate([
      { $match: filter },
      {
        $group: {
          _id: null,
          totalBookings: { $sum: 1 },
          totalSeats: { $sum: "$totalSeatsSelected" },
          totalAdultTickets: { $sum: "$adult" },
          totalKidsTickets: { $sum: "$kids" },
          totalExtraTickets: { $sum: "$extra" },
          totalAmount: { $sum: "$totalAmount" },
          totalPaidAmount: {
            $sum: {
              $cond: [
                { $eq: ["$paymentStatus", "paid"] },
                "$totalAmount",
                0,
              ],
            },
          },
          totalPendingAmount: {
            $sum: {
              $cond: [
                { $eq: ["$paymentStatus", "pending"] },
                "$totalAmount",
                0,
              ],
            },
          },
        },
      },
    ]);

    const result = stats[0] || {
      totalBookings: 0,
      totalSeats: 0,
      totalAdultTickets: 0,
      totalKidsTickets: 0,
      totalExtraTickets: 0,
      totalAmount: 0,
      totalPaidAmount: 0,
      totalPendingAmount: 0,
    };

    res.json({
      success: true,
      data: result,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};