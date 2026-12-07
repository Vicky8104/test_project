// import FinalSubmission from "../models/FinalSubmission.js";
// import { createPDF } from "../utils/pdfGenerator.js";
// import cloudinary from "../config/cloudinary.js";
// import streamifier from "streamifier";
// import CounselingConfig from "../models/CounselingConfig.js";
// import Selection from "../models/Selections.js";
// import mongoose from "mongoose";



// // ========================================
// // ✅ CHECK API
// // ========================================
// export const checkSubmission = async (req, res) => {
//   try {
//     const { employeeId, post, area, subject } = req.body;

//     // const endDate = new Date(process.env.FORM_END);
//     // const now = new Date();
//     // const isClosed = now > endDate;

//     const config = await CounselingConfig.findOne({
//       post,
//       area,
//       subject
//     });
//     const now = new Date();
//     const isClosed =
//       !config ||
//       !config.isActive ||
//       now < new Date(config.startDate) ||
//       now > new Date(config.endDate);

//     const exists = await FinalSubmission.findOne({
//       employeeId,
//       post,
//       area,
//       subject,
//     });

//     return res.json({
//       success: true,
//       submitted: !!exists,
//       pdfUrl: exists?.pdfUrl || null,
//       isClosed,
//     });

//   } catch (err) {
//     res.status(500).json({
//       success: false,
//       message: "Check failed",
//     });
//   }
// };



// export const finalSubmit = async (req, res) => {
//   try {
//     const { selectionId, candidate, selectionData, schools, choices } = req.body;

//     // console.log("BODY:", req.body);
//     // console.log("selectionId:", selectionId);

//     // ========================================
//     // ✅ BASIC VALIDATION
//     // ========================================
//     if (!selectionId) {
//       return res.status(400).json({
//         success: false,
//         message: "Selection ID missing",
//       });
//     }

//     if (!mongoose.Types.ObjectId.isValid(selectionId)) {
//       return res.status(400).json({
//         success: false,
//         message: "Invalid Selection ID",
//       });
//     }

//     if (!candidate || !selectionData || !choices) {
//       return res.status(400).json({
//         success: false,
//         message: "Incomplete data",
//       });
//     }

//     // ========================================
//     // ✅ CHECK SELECTION EXISTS
//     // ========================================
//     const existingSelection = await Selection.findById(selectionId);

//     if (!existingSelection) {
//       return res.status(404).json({
//         success: false,
//         message: "Selection not found",
//       });
//     }

//     // ========================================
//     // ✅ DATE / CONFIG CHECK
//     // ========================================
//     const config = await CounselingConfig.findOne({
//       post: selectionData?.post,
//       area: selectionData?.area,
//       subject: selectionData?.subject,
//     });

//     if (
//       !config ||
//       !config.isActive ||
//       new Date() < new Date(config.startDate) ||
//       new Date() > new Date(config.endDate)
//     ) {
//       return res.status(403).json({
//         success: false,
//         message: "Form date closed",
//       });
//     }

//     // ========================================
//     // ✅ DUPLICATE CHECK
//     // ========================================
//     const exists = await FinalSubmission.findOne({
//       employeeId: candidate?.employeeId,
//       post: selectionData?.post,
//       area: selectionData?.area,
//       subject: selectionData?.subject,
//     });

//     if (exists) {
//       return res.status(400).json({
//         success: false,
//         message: "Already submitted",
//         pdfUrl: exists.pdfUrl,
//       });
//     }

//     // ========================================
//     // ✅ PDF GENERATE
//     // ========================================
//     const pdfBuffer = await createPDF({
//       candidate,
//       selectionData,
//       schools,
//       choices,
//     });

//     // ========================================
//     // ✅ CLOUDINARY UPLOAD
//     // ========================================
//     // const upload = await new Promise((resolve, reject) => {
//     //   const stream = cloudinary.uploader.upload_stream(
//     //     {
//     //       resource_type: "raw",
//     //       folder: "pdfs",
//     //       public_id: `${selectionData.post}${selectionData.area}${selectionData.subject}${selectionData.rollNo}180711.pdf`,
//     //     },
//     //     (err, result) => {
//     //       if (err) reject(err);
//     //       else resolve(result);
//     //     }
//     //   );

//     //   streamifier.createReadStream(pdfBuffer).pipe(stream);
//     // });
//     const pdfPublicId =
//   `submission_${candidate.employeeId}_${selectionId}_${Date.now()}.pdf`;

// const upload = await new Promise((resolve, reject) => {
//   const stream = cloudinary.uploader.upload_stream(
//     {
//       resource_type: "raw",
//       folder: "pdfs",
//       public_id: pdfPublicId,
//       overwrite: false,
//     },
//     (err, result) => {
//       if (err) {
//         reject(err);
//       } else {
//         resolve(result);
//       }
//     }
//   );

//   streamifier.createReadStream(pdfBuffer).pipe(stream);
// });

//     // ========================================
//     // ✅ SAVE FINAL SUBMISSION
//     // ========================================
//     const saved = await FinalSubmission.create({
//       selectionId,

//       // candidate
//       candidateId: candidate?._id,
//       name: candidate?.name,
//       fatherName: candidate?.fatherName,
//       dob: candidate?.dob,
//       gender: candidate?.gender,
//       maritalStatus: candidate?.maritalStatus,
//       homeDistrict: candidate?.homeDistrict,
//       category: candidate?.category,
//       employeeId: candidate?.employeeId,
//       mobile: candidate?.mobile,
//       ifOther: candidate?.ifOther,

//       // selection
//       post: selectionData?.post,
//       area: selectionData?.area,
//       subject: selectionData?.subject,
//       rollNo: selectionData?.rollNo,
//       meritNo: selectionData?.meritNo,
//       selCategory: selectionData?.selCategory,
//       splCategory: selectionData?.splCategory,

//       // choices
//       choices,

//       // pdf
//       pdfUrl: upload.secure_url,

//       status: "submitted",
//     });

//     // ========================================
//     // ✅ UPDATE SELECTION STATUS
//     // ========================================
//     const updatedSelection = await Selection.findByIdAndUpdate(
//       selectionId,
//       { $set: { status: "Submitted" } },
//       {
//         // returnDocument: "after",
//         new:true,
//         runValidators: true,
//       }
//     );

//     // console.log("Updated Selection:", updatedSelection);

//     // ========================================
//     // ✅ FINAL RESPONSE
//     // ========================================
//     return res.json({
//       success: true,
//       message: "Form submitted successfully",
//       pdfUrl: upload.secure_url,
//       data: saved,
//     });

//   } catch (err) {
//     // console.log("FINAL ERROR:", err);

//     return res.status(500).json({
//       success: false,
//       message: err.message || "Error in final submit",
//     });
//   }
// };



// import FinalSubmission from "../models/FinalSubmission.js";
// import { createPDF } from "../utils/pdfGenerator.js";
// import cloudinary from "../config/cloudinary.js";
// import streamifier from "streamifier";
// import CounselingConfig from "../models/CounselingConfig.js";
// import Selection from "../models/Selections.js";
// import School from "../models/School.js";
// import mongoose from "mongoose";


// // ========================================
// // CHECK SUBMISSION API
// // ========================================
// export const checkSubmission = async (req, res) => {
//   try {
//     const { employeeId, post, area, subject } = req.body;

//     const config = await CounselingConfig.findOne({
//       post,
//       area,
//       subject,
//     });

//     const now = new Date();

//     const isClosed =
//       !config ||
//       !config.isActive ||
//       now < new Date(config.startDate) ||
//       now > new Date(config.endDate);

//     const exists = await FinalSubmission.findOne({
//       employeeId,
//       post,
//       area,
//       subject,
//     });

//     return res.json({
//       success: true,
//       submitted: !!exists,
//       pdfUrl: exists?.pdfUrl || null,
//       isClosed,
//     });

//   } catch (err) {
//     console.error("CHECK SUBMISSION ERROR:", err);

//     return res.status(500).json({
//       success: false,
//       message: "Check failed",
//     });
//   }
// };


// // ========================================
// // FINAL SUBMIT API
// // ========================================
// export const finalSubmit = async (req, res) => {
//   try {
//     const {
//       selectionId,
//       candidate,
//       selectionData,
//       choices,
//     } = req.body;


//     // ========================================
//     // BASIC VALIDATION
//     // ========================================

//     if (!selectionId) {
//       return res.status(400).json({
//         success: false,
//         message: "Selection ID missing",
//       });
//     }

//     if (!mongoose.Types.ObjectId.isValid(selectionId)) {
//       return res.status(400).json({
//         success: false,
//         message: "Invalid Selection ID",
//       });
//     }

//     if (
//       !candidate ||
//       !selectionData ||
//       !Array.isArray(choices)
//     ) {
//       return res.status(400).json({
//         success: false,
//         message: "Incomplete data",
//       });
//     }

//     // कम से कम 1 स्कूल जरूरी है
//     if (choices.length < 1) {
//       return res.status(400).json({
//         success: false,
//         message: "Please select at least one school",
//       });
//     }


//     // ========================================
//     // REMOVE DUPLICATE SCHOOL IDs
//     // ========================================

//     // const selectedSchoolIds = [
//     //   ...new Set(
//     //     choices.map((id) => String(id))
//     //   ),
//     // ];

//     // // Validate School IDs
//     // if (
//     //   selectedSchoolIds.some(
//     //     (id) => !mongoose.Types.ObjectId.isValid(id)
//     //   )
//     // ) {
//     //   return res.status(400).json({
//     //     success: false,
//     //     message: "Invalid school ID",
//     //   });
//     // }

//     // ========================================
// // GET AND VALIDATE SCHOOL IDs
// // ========================================

// const selectedSchoolIds = [
//   ...new Set(
//     choices.map((choice) => {
//       // Agar choice object hai
//       if (typeof choice === "object" && choice !== null) {
//         return String(choice._id || choice.id || "");
//       }

//       // Agar choice direct ID hai
//       return String(choice);
//     })
//   ),
// ];

// // Invalid IDs check
// const invalidIds = selectedSchoolIds.filter(
//   (id) => !mongoose.Types.ObjectId.isValid(id)
// );

// if (invalidIds.length > 0) {
//   console.log("Invalid School IDs:", invalidIds);

//   return res.status(400).json({
//     success: false,
//     message: "Invalid school ID",
//     invalidIds,
//   });
// }

//     // ========================================
//     // CHECK SELECTION EXISTS
//     // ========================================

//     const existingSelection = await Selection.findById(
//       selectionId
//     );

//     if (!existingSelection) {
//       return res.status(404).json({
//         success: false,
//         message: "Selection not found",
//       });
//     }


//     // ========================================
//     // DATE / CONFIG CHECK
//     // ========================================

//     const config = await CounselingConfig.findOne({
//       post: selectionData?.post,
//       area: selectionData?.area,
//       subject: selectionData?.subject,
//     });

//     const now = new Date();

//     if (
//       !config ||
//       !config.isActive ||
//       now < new Date(config.startDate) ||
//       now > new Date(config.endDate)
//     ) {
//       return res.status(403).json({
//         success: false,
//         message: "Form date closed",
//       });
//     }


//     // ========================================
//     // DUPLICATE SUBMISSION CHECK
//     // ========================================

//     const exists = await FinalSubmission.findOne({
//       employeeId: candidate?.employeeId,
//       post: selectionData?.post,
//       area: selectionData?.area,
//       subject: selectionData?.subject,
//     });

//     if (exists) {
//       return res.status(400).json({
//         success: false,
//         message: "Already submitted",
//         pdfUrl: exists.pdfUrl,
//       });
//     }


//     // ========================================
//     // GET ONLY SELECTED SCHOOLS
//     // ========================================

//     const foundSchools = await School.find({
//       _id: {
//         $in: selectedSchoolIds,
//       },
//     }).lean();

//     const schoolMap = new Map(
//       foundSchools.map((school) => [
//         String(school._id),
//         school,
//       ])
//     );

//     // Maintain candidate's selected preference order
//     const selectedSchools = selectedSchoolIds.map(
//       (id) => schoolMap.get(id)
//     );

//     // Check all selected schools exist
//     if (selectedSchools.some((school) => !school)) {
//       return res.status(400).json({
//         success: false,
//         message: "One or more selected schools not found",
//       });
//     }


//     // ========================================
//     // GENERATE PDF
//     // ========================================

//     const pdfBuffer = await createPDF({
//       candidate,
//       selectionData,
//       schools: selectedSchools,
//     });


//     // ========================================
//     // CLOUDINARY UPLOAD
//     // ========================================

//     const pdfPublicId =
//       `submission_${candidate.employeeId}_${selectionId}_${Date.now()}.pdf`;

//     const upload = await new Promise((resolve, reject) => {

//       const stream = cloudinary.uploader.upload_stream(
//         {
//           resource_type: "raw",
//           folder: "pdfs",
//           public_id: pdfPublicId,
//           overwrite: false,
//         },
//         (err, result) => {
//           if (err) {
//             reject(err);
//           } else {
//             resolve(result);
//           }
//         }
//       );

//       streamifier
//         .createReadStream(pdfBuffer)
//         .pipe(stream);
//     });


//     // ========================================
//     // SAVE FINAL SUBMISSION
//     // ========================================

//     const saved = await FinalSubmission.create({

//       selectionId,

//       // Candidate details
//       candidateId: candidate?._id,
//       name: candidate?.name,
//       fatherName: candidate?.fatherName,
//       dob: candidate?.dob,
//       gender: candidate?.gender,
//       maritalStatus: candidate?.maritalStatus,
//       homeDistrict: candidate?.homeDistrict,
//       category: candidate?.category,
//       employeeId: candidate?.employeeId,
//       mobile: candidate?.mobile,
//       ifOther: candidate?.ifOther,

//       // Selection details
//       post: selectionData?.post,
//       area: selectionData?.area,
//       subject: selectionData?.subject,
//       rollNo: selectionData?.rollNo,
//       meritNo: selectionData?.meritNo,
//       selCategory: selectionData?.selCategory,
//       splCategory: selectionData?.splCategory,

//       // Only selected school IDs
//       choices: selectedSchoolIds,

//       // PDF
//       pdfUrl: upload.secure_url,

//       status: "submitted",
//     });


//     // ========================================
//     // UPDATE SELECTION STATUS
//     // ========================================

//     await Selection.findByIdAndUpdate(
//       selectionId,
//       {
//         $set: {
//           status: "Submitted",
//         },
//       },
//       {
//         returnDocument: "after",
//         runValidators: true,
//       }
//     );


//     // ========================================
//     // FINAL RESPONSE
//     // ========================================

//     return res.json({
//       success: true,
//       message: "Form submitted successfully",
//       pdfUrl: upload.secure_url,
//       data: saved,
//     });

//   } catch (err) {

//     console.error("FINAL SUBMIT ERROR:", err);

//     return res.status(500).json({
//       success: false,
//       message: err.message || "Error in final submit",
//     });
//   }
// };


// import FinalSubmission from "../models/FinalSubmission.js";
// import { createPDF } from "../utils/pdfGenerator.js";
// import cloudinary from "../config/cloudinary.js";
// import streamifier from "streamifier";
// import CounselingConfig from "../models/CounselingConfig.js";
// import Selection from "../models/Selections.js";
// import School from "../models/School.js";
// import mongoose from "mongoose";


// // ========================================
// // CHECK SUBMISSION API
// // ========================================

// export const checkSubmission = async (req, res) => {
//   try {
//     const { employeeId, post, area, subject } = req.body;

//     const config = await CounselingConfig.findOne({
//       post,
//       area,
//       subject,
//     });

//     const now = new Date();

//     const isClosed =
//       !config ||
//       !config.isActive ||
//       now < new Date(config.startDate) ||
//       now > new Date(config.endDate);

//     const exists = await FinalSubmission.findOne({
//       employeeId,
//       post,
//       area,
//       subject,
//     });

//     return res.json({
//       success: true,
//       submitted: !!exists,
//       pdfUrl: exists?.pdfUrl || null,
//       isClosed,
//     });

//   } catch (err) {
//     console.error("CHECK SUBMISSION ERROR:", err);

//     return res.status(500).json({
//       success: false,
//       message: "Check failed",
//     });
//   }
// };


// // ========================================
// // FINAL SUBMIT API
// // ========================================

// export const finalSubmit = async (req, res) => {
//   let uploadedPublicId = null;

//   try {

//     const {
//       selectionId,
//       candidate,
//       selectionData,
//       choices,
//     } = req.body;


//     // ========================================
//     // DEBUG REQUEST DATA
//     // ========================================

//     console.log("========== FINAL SUBMIT DEBUG ==========");

//     console.log(
//       "Selection ID:",
//       selectionId
//     );

//     console.log(
//       "Raw Choices:",
//       JSON.stringify(choices, null, 2)
//     );

//     console.log("========================================");


//     // ========================================
//     // BASIC VALIDATION
//     // ========================================

//     if (!selectionId) {
//       return res.status(400).json({
//         success: false,
//         message: "Selection ID missing",
//       });
//     }

//     if (!mongoose.Types.ObjectId.isValid(selectionId)) {
//       return res.status(400).json({
//         success: false,
//         message: "Invalid Selection ID",
//       });
//     }

//     if (
//       !candidate ||
//       !selectionData ||
//       !Array.isArray(choices)
//     ) {
//       return res.status(400).json({
//         success: false,
//         message: "Incomplete data",
//       });
//     }

//     if (choices.length < 1) {
//       return res.status(400).json({
//         success: false,
//         message: "Please select at least one school",
//       });
//     }


//     // ========================================
//     // EXTRACT SCHOOL IDs
//     // ========================================

//     const getSchoolId = (choice) => {

//       if (typeof choice === "string") {
//         return choice.trim();
//       }

//       if (typeof choice === "object" && choice !== null) {

//         const id =
//           choice._id ??
//           choice.id ??
//           choice.schoolId ??
//           choice.school_id;

//         if (id && typeof id === "object") {
//           return String(id._id ?? id.id ?? "");
//         }

//         return id ? String(id).trim() : "";
//       }

//       return "";
//     };


//     const extractedIds = choices.map(getSchoolId);


//     // ========================================
//     // REMOVE DUPLICATE IDs
//     // ========================================

//     const selectedSchoolIds = [
//       ...new Set(extractedIds),
//     ];


//     // ========================================
//     // VALIDATE SCHOOL IDs
//     // ========================================

//     console.log("Extracted School IDs:", extractedIds);

//     console.log("Unique School IDs:", selectedSchoolIds);

//     const invalidIds = selectedSchoolIds.filter(
//       (id) => !mongoose.Types.ObjectId.isValid(id)
//     );

//     if (invalidIds.length > 0) {

//       console.log("INVALID SCHOOL IDs:", invalidIds);

//       return res.status(400).json({
//         success: false,
//         message: "Invalid school ID",
//         invalidIds,
//         receivedChoices: choices,
//         normalizedIds: selectedSchoolIds,
//       });
//     }


//     // ========================================
//     // CHECK SELECTION EXISTS
//     // ========================================

//     const existingSelection = await Selection.findById(
//       selectionId
//     );

//     if (!existingSelection) {
//       return res.status(404).json({
//         success: false,
//         message: "Selection not found",
//       });
//     }


//     // ========================================
//     // DATE / CONFIG CHECK
//     // ========================================

//     const config = await CounselingConfig.findOne({
//       post: selectionData?.post,
//       area: selectionData?.area,
//       subject: selectionData?.subject,
//     });

//     const now = new Date();

//     if (
//       !config ||
//       !config.isActive ||
//       now < new Date(config.startDate) ||
//       now > new Date(config.endDate)
//     ) {
//       return res.status(403).json({
//         success: false,
//         message: "Form date closed",
//       });
//     }


//     // ========================================
//     // DUPLICATE SUBMISSION CHECK
//     // ========================================

//     const exists = await FinalSubmission.findOne({
//       employeeId: candidate?.employeeId,
//       post: selectionData?.post,
//       area: selectionData?.area,
//       subject: selectionData?.subject,
//     });

//     if (exists) {
//       return res.status(400).json({
//         success: false,
//         message: "Already submitted",
//         pdfUrl: exists.pdfUrl,
//       });
//     }


//     // ========================================
//     // GET SELECTED SCHOOLS
//     // ========================================

//     const foundSchools = await School.find({
//       _id: {
//         $in: selectedSchoolIds.map(
//           (id) => new mongoose.Types.ObjectId(id)
//         ),
//       },
//     }).lean();

//     const schoolMap = new Map(
//       foundSchools.map((school) => [
//         String(school._id),
//         school,
//       ])
//     );


//     // Maintain selected preference order

//     const selectedSchools = selectedSchoolIds.map(
//       (id) => schoolMap.get(id)
//     );

//     const selectedSchoolNames = selectedSchools.map(
//   (school) => school.schoolName
// );


//     // Check all selected schools exist

//     if (selectedSchools.some((school) => !school)) {

//       const missingIds = selectedSchoolIds.filter(
//         (id) => !schoolMap.has(id)
//       );

//       return res.status(400).json({
//         success: false,
//         message: "One or more selected schools not found",
//         missingIds,
//       });
//     }


//     // ========================================
//     // GENERATE PDF
//     // ========================================

//     const pdfBuffer = await createPDF({
//       candidate,
//       selectionData,
//       schools: selectedSchools,
//     });



//     // ========================================
//     // CLOUDINARY UPLOAD
//     // ========================================

//     const pdfPublicId =
//       `submission_${candidate.employeeId}_${selectionId}_${Date.now()}.pdf`;

//     const upload = await new Promise((resolve, reject) => {

//       const stream = cloudinary.uploader.upload_stream(
//         {
//           resource_type: "raw",
//           folder: "pdfs",
//           public_id: pdfPublicId,
//           overwrite: false,
//         },
//         (err, result) => {

//           if (err) {
//             reject(err);
//           } else {
//             resolve(result);
//           }

//         }
//       );

//       streamifier
//         .createReadStream(pdfBuffer)
//         .pipe(stream);

//     });

//     uploadedPublicId = upload.public_id;


//     // ========================================
//     // SAVE FINAL SUBMISSION
//     // ========================================

//     const saved = await FinalSubmission.create({

//       selectionId,

//       // Candidate details

//       candidateId: candidate?._id,
//       name: candidate?.name,
//       fatherName: candidate?.fatherName,
//       dob: candidate?.dob,
//       gender: candidate?.gender,
//       maritalStatus: candidate?.maritalStatus,
//       homeDistrict: candidate?.homeDistrict,
//       category: candidate?.category,
//       employeeId: candidate?.employeeId,
//       mobile: candidate?.mobile,
//       ifOther: candidate?.ifOther,

//       // Selection details

//       post: selectionData?.post,
//       area: selectionData?.area,
//       subject: selectionData?.subject,
//       rollNo: selectionData?.rollNo,
//       meritNo: selectionData?.meritNo,
//       selCategory: selectionData?.selCategory,
//       splCategory: selectionData?.splCategory,

//       // School IDs

//       // choices: selectedSchoolIds,
//       choices: selectedSchoolNames,

//       // PDF

//       pdfUrl: upload.secure_url,

//       status: "submitted",

//     });


//     // ========================================
//     // UPDATE SELECTION STATUS
//     // ========================================

//     await Selection.findByIdAndUpdate(
//       selectionId,
//       {
//         $set: {
//           status: "Submitted",
//         },
//       },
//       {
//         returnDocument: "after",
//         runValidators: true,
//       }
//     );


//     // ========================================
//     // FINAL RESPONSE
//     // ========================================

//     return res.json({
//       success: true,
//       message: "Form submitted successfully",
//       pdfUrl: upload.secure_url,
//       data: saved,
//     });


//   } catch (err) {

//     console.error("FINAL SUBMIT ERROR:", err);

//     // Cleanup uploaded PDF if database operation fails

//     if (uploadedPublicId) {
//       try {
//         await cloudinary.uploader.destroy(
//           uploadedPublicId,
//           {
//             resource_type: "raw",
//           }
//         );
//       } catch (cleanupError) {
//         console.error(
//           "CLOUDINARY CLEANUP ERROR:",
//           cleanupError
//         );
//       }
//     }

//     return res.status(500).json({
//       success: false,
//       message: err.message || "Error in final submit",
//     });

//   }
// };






import FinalSubmission from "../models/FinalSubmission.js";
import { createPDF } from "../utils/pdfGenerator.js";
import cloudinary from "../config/cloudinary.js";
import streamifier from "streamifier";
import CounselingConfig from "../models/CounselingConfig.js";
import Selection from "../models/Selections.js";
import School from "../models/School.js";
import mongoose from "mongoose";


// ========================================
// CHECK SUBMISSION API
// ========================================

export const checkSubmission = async (req, res) => {
  try {
    const { employeeId, post, area, subject } = req.body;

    const config = await CounselingConfig.findOne({
      post,
      area,
      subject,
    });

    const now = new Date();

    const isClosed =
      !config ||
      !config.isActive ||
      now < new Date(config.startDate) ||
      now > new Date(config.endDate);

    const exists = await FinalSubmission.findOne({
      employeeId,
      post,
      area,
      subject,
    });

    return res.json({
      success: true,
      submitted: !!exists,
      pdfUrl: exists?.pdfUrl || null,
      isClosed,
    });

  } catch (err) {
    console.error("CHECK SUBMISSION ERROR:", err);

    return res.status(500).json({
      success: false,
      message: "Check failed",
    });
  }
};


// ========================================
// FINAL SUBMIT API
// ========================================

export const finalSubmit = async (req, res) => {
  let uploadedPublicId = null;

  try {

    const {
      selectionId,
      candidate,
      selectionData,
      choices,
    } = req.body;


    // ========================================
    // DEBUG REQUEST DATA
    // ========================================

    // console.log("========== FINAL SUBMIT DEBUG ==========");

    // console.log(
    //   "Selection ID:",
    //   selectionId
    // );

    // console.log(
    //   "Raw Choices:",
    //   JSON.stringify(choices, null, 2)
    // );

    // console.log("========================================");


    // ========================================
    // BASIC VALIDATION
    // ========================================

    if (!selectionId) {
      return res.status(400).json({
        success: false,
        message: "Selection ID missing",
      });
    }

    if (!mongoose.Types.ObjectId.isValid(selectionId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid Selection ID",
      });
    }

    if (
      !candidate ||
      !selectionData ||
      !Array.isArray(choices)
    ) {
      return res.status(400).json({
        success: false,
        message: "Incomplete data",
      });
    }

    if (choices.length < 1) {
      return res.status(400).json({
        success: false,
        message: "Please select at least one school",
      });
    }


    // ========================================
    // EXTRACT SCHOOL IDs
    // ========================================

    const getSchoolId = (choice) => {

      if (typeof choice === "string") {
        return choice.trim();
      }

      if (typeof choice === "object" && choice !== null) {

        const id =
          choice._id ??
          choice.id ??
          choice.schoolId ??
          choice.school_id;

        if (id && typeof id === "object") {
          return String(id._id ?? id.id ?? "");
        }

        return id ? String(id).trim() : "";
      }

      return "";
    };


    const extractedIds = choices.map(getSchoolId);


    // ========================================
    // REMOVE DUPLICATE IDs
    // ========================================

    const selectedSchoolIds = [
      ...new Set(extractedIds),
    ];


    // ========================================
    // VALIDATE SCHOOL IDs
    // ========================================

    // console.log("Extracted School IDs:", extractedIds);

    // console.log("Unique School IDs:", selectedSchoolIds);

    const invalidIds = selectedSchoolIds.filter(
      (id) => !mongoose.Types.ObjectId.isValid(id)
    );

    if (invalidIds.length > 0) {

      // console.log("INVALID SCHOOL IDs:", invalidIds);

      return res.status(400).json({
        success: false,
        message: "Invalid school ID",
        invalidIds,
        receivedChoices: choices,
        normalizedIds: selectedSchoolIds,
      });
    }


    // ========================================
    // CHECK SELECTION EXISTS
    // ========================================

    const existingSelection = await Selection.findById(
      selectionId
    );

    if (!existingSelection) {
      return res.status(404).json({
        success: false,
        message: "Selection not found",
      });
    }


    // ========================================
    // DATE / CONFIG CHECK
    // ========================================

    const config = await CounselingConfig.findOne({
      post: selectionData?.post,
      area: selectionData?.area,
      subject: selectionData?.subject,
    });

    const now = new Date();

    if (
      !config ||
      !config.isActive ||
      now < new Date(config.startDate) ||
      now > new Date(config.endDate)
    ) {
      return res.status(403).json({
        success: false,
        message: "Form date closed",
      });
    }


    // ========================================
    // DUPLICATE SUBMISSION CHECK
    // ========================================

    const exists = await FinalSubmission.findOne({
      employeeId: candidate?.employeeId,
      post: selectionData?.post,
      area: selectionData?.area,
      subject: selectionData?.subject,
    });

    if (exists) {
      return res.status(400).json({
        success: false,
        message: "Already submitted",
        pdfUrl: exists.pdfUrl,
      });
    }


    // ========================================
    // GET SELECTED SCHOOLS
    // ========================================

    const foundSchools = await School.find({
      _id: {
        $in: selectedSchoolIds.map(
          (id) => new mongoose.Types.ObjectId(id)
        ),
      },
    }).lean();

    const schoolMap = new Map(
      foundSchools.map((school) => [
        String(school._id),
        school,
      ])
    );


    // Maintain selected preference order

    const selectedSchools = selectedSchoolIds.map(
      (id) => schoolMap.get(id)
    );


    // Check all selected schools exist

    if (selectedSchools.some((school) => !school)) {

      const missingIds = selectedSchoolIds.filter(
        (id) => !schoolMap.has(id)
      );

      return res.status(400).json({
        success: false,
        message: "One or more selected schools not found",
        missingIds,
      });
    }


    // ========================================
    // GET SCHOOL NAMES
    // ========================================

    const selectedSchoolNames = selectedSchools.map(
      (school) => school.schoolName
    );


    // ========================================
    // GENERATE PDF
    // ========================================

    const pdfBuffer = await createPDF({
      candidate,
      selectionData,
      schools: selectedSchools,
    });



    // ========================================
    // CLOUDINARY UPLOAD
    // ========================================

    const pdfPublicId =
      `submission_${candidate.employeeId}_${selectionId}_${Date.now()}.pdf`;

    const upload = await new Promise((resolve, reject) => {

      const stream = cloudinary.uploader.upload_stream(
        {
          resource_type: "raw",
          folder: "pdfs",
          public_id: pdfPublicId,
          overwrite: false,
        },
        (err, result) => {

          if (err) {
            reject(err);
          } else {
            resolve(result);
          }

        }
      );

      streamifier
        .createReadStream(pdfBuffer)
        .pipe(stream);

    });

    uploadedPublicId = upload.public_id;


    // ========================================
    // SAVE FINAL SUBMISSION
    // ========================================

    const saved = await FinalSubmission.create({

      selectionId,

      // Candidate details

      candidateId: candidate?._id,
      name: candidate?.name,
      fatherName: candidate?.fatherName,
      dob: candidate?.dob,
      gender: candidate?.gender,
      maritalStatus: candidate?.maritalStatus,
      homeDistrict: candidate?.homeDistrict,
      category: candidate?.category,
      employeeId: candidate?.employeeId,
      mobile: candidate?.mobile,
      ifOther: candidate?.ifOther,

      // Selection details

      post: selectionData?.post,
      area: selectionData?.area,
      subject: selectionData?.subject,
      rollNo: selectionData?.rollNo,
      meritNo: selectionData?.meritNo,
      selCategory: selectionData?.selCategory,
      splCategory: selectionData?.splCategory,

      // School Names

      choices: selectedSchoolNames,

      // PDF

      pdfUrl: upload.secure_url,

      status: "submitted",

    });


    // ========================================
    // UPDATE SELECTION STATUS
    // ========================================

    await Selection.findByIdAndUpdate(
      selectionId,
      {
        $set: {
          status: "Submitted",
        },
      },
      {
        returnDocument: "after",
        runValidators: true,
      }
    );


    // ========================================
    // FINAL RESPONSE
    // ========================================

    return res.json({
      success: true,
      message: "Form submitted successfully",
      pdfUrl: upload.secure_url,
      data: saved,
    });


  } catch (err) {

    // console.error("FINAL SUBMIT ERROR:", err);

    // Cleanup uploaded PDF if database operation fails

    if (uploadedPublicId) {
      try {
        await cloudinary.uploader.destroy(
          uploadedPublicId,
          {
            resource_type: "raw",
          }
        );
      } catch (cleanupError) {
        console.error(
          "CLOUDINARY CLEANUP ERROR:",
          cleanupError
        );
      }
    }

    return res.status(500).json({
      success: false,
      message: err.message || "Error in final submit",
    });

  }
};




