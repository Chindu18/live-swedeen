// // // import mongoose from "mongoose";

// // // const userSchema = new mongoose.Schema(
// // //   {
// // //     username: {
// // //       type: String,
// // //       required: true,
// // //       unique: true,
// // //       trim: true,
// // //     },

// // //     password: {
// // //       type: String,
// // //       required: true,
// // //     },

// // //     // ✅ NOT required anymore
// // //     phone: { type: String, default: "0000000000" },
// // //     email: { type: String, default: "" },
// // //     address: { type: String, default: "N/A" },
// // //     collectorType: { type: String, default: "video speed" },

// // //     access: { type: String, default: "admin" },
// // //   },
// // //   { timestamps: true }
// // // );

// // // const adminUser = mongoose.model("User", userSchema);
// // // export default adminUser;


// // import mongoose from "mongoose";

// // const adminUserSchema = new mongoose.Schema(
// //   {
// //     username: {
// //       type: String,
// //       required: true,
// //       unique: true,
// //       trim: true,
// //     },
// //     password: {
// //       type: String,
// //       required: true,
// //     },

// //     // optional metadata
// //     role: { type: String, default: "admin" },
// //     access: { type: String, default: "admin" },
// //   },
// //   { timestamps: true }
// // );

// // const AdminUser = mongoose.model("AdminUser", adminUserSchema);
// // export default AdminUser;



// import mongoose from "mongoose";

// const adminUserSchema = new mongoose.Schema(
//   {
//     username: {
//       type: String,
//       required: true,
//       unique: true,
//       trim: true,
//     },

//     email: {
//       type: String,
//       required: true,        // ✅ now required in Manage registration
//       trim: true,
//       lowercase: true,
//     },

//     password: {
//       type: String,
//       required: true,
//     },

//     // ✅ permissions for agency users
//     // admin will still get all permissions from controller
//     permissions: {
//       type: [String],
//       default: [],
//       enum: ["movie", "revenue", "scanner"],
//     },

//     // ✅ role decides full access
//     // "admin" -> full access
//     // "agency" -> permission based
//     // "scanner" -> optional if you want separate scanner users via Manage
//     role: {
//       type: String,
//       enum: ["admin", "agency", "scanner"],
//       default: "agency",
//     },

//     // ---- keep your old optional fields so other pages don't crash ----
//     phone: { type: String, default: "0000000000" },
//     address: { type: String, default: "N/A" },
//     collectorType: { type: String, default: "video speed" },

//     // access kept for backward compatibility
//     access: { type: String, default: "admin" },
//   },
//   { timestamps: true }
// );

// const AdminUser = mongoose.model("AdminUser", adminUserSchema);
// export default AdminUser;



// import mongoose from "mongoose";

// const adminUserSchema = new mongoose.Schema(
//   {
//     username: {
//       type: String,
//       required: true,
//       unique: true,
//       trim: true,
//     },

//     email: {
//       type: String,
//       required: true,        // ✅ now required in Manage registration
//       trim: true,
//       lowercase: true,
//     },

//     password: {
//       type: String,
//       required: true,
//     },

//     // ✅ permissions for agency users
//     // admin will still get all permissions from controller
//     permissions: {
//       type: [String],
//       default: [],
//       enum: ["movie", "revenue", "scanner"],
//     },

//     // ✅ role decides full access
//     // "admin" -> full access
//     // "agency" -> permission based
//     // "scanner" -> optional if you want separate scanner users via Manage
//     role: {
//       type: String,
//       enum: ["admin", "agency", "scanner"],
//       default: "agency",
//     },

//     // ---- keep your old optional fields so other pages don't crash ----
//     phone: { type: String, default: "0000000000" },
//     address: { type: String, default: "N/A" },
//     collectorType: { type: String, default: "video speed" },

//     // access kept for backward compatibility
//     access: { type: String, default: "admin" },
//   },
//   { timestamps: true }
// );

// const AdminUser = mongoose.model("AdminUser", adminUserSchema);
// export default AdminUser;


import mongoose from "mongoose";

const adminUserSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },

    password: {
      type: String,
      required: true,
    },

    permissions: {
      type: [String],
      default: [],
      enum: ["movie", "revenue", "scanner"],
    },

    role: {
      type: String,
      enum: ["admin", "agency", "scanner"],
      default: "agency",
    },

    // ✅ NEW FIELD
    status: {
      type: String,
      enum: ["active", "inactive"],
      default: "active",
    },

    phone: { type: String, default: "0000000000" },
    address: { type: String, default: "N/A" },
    collectorType: { type: String, default: "video speed" },

    access: { type: String, default: "agency" },
  },
  { timestamps: true }
);

const AdminUser = mongoose.model("AdminUser", adminUserSchema);
export default AdminUser;