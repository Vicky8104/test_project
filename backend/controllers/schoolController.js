// import School from "../models/School.js";
// import SubjectGroup from "../models/SubjectGroup.js";

// // export const getSchools = async (req, res) => {
// //   try {
// //     const { post, area, subject } = req.query;

// //     // console.log("QUERY RECEIVED:", post, area, subject);

// //     // ✅ Validation
// //     if (!post || !area || !subject) {
// //       return res.status(400).json({ message: "Missing query params" });
// //     }

// //     // ✅ Case-insensitive filter (IMPORTANT FIX)
// //     const schools = await School.find({
// //       post: { $regex: `^${post}$`, $options: "i" },
// //       area: { $regex: `^${area}$`, $options: "i" },
// //       subject: { $regex: `^${subject}$`, $options: "i" }
// //     });

// //     // console.log("FILTERED SCHOOLS:", schools);

// //     res.json(schools);

// //   } catch (err) {
// //     // console.log("ERROR:", err);
// //     res.status(500).json({ message: err.message });
// //   }
// // };


// export const getSchools = async (req, res) => {
//   try {
//     const { post, area, subject } = req.query;

//     if (!post || !area || !subject) {
//       return res.status(400).json({
//         message: "Missing query params"
//       });
//     }

//     // Step 1: Find subject group
//     const subjectGroup = await SubjectGroup.findOne({
//       subjects: {
//         $regex: `^${subject}$`,
//         $options: "i"
//       },
//       isActive: true
//     });

//     if (!subjectGroup) {
//       return res.status(404).json({
//         message: "Subject group not found"
//       });
//     }

//     // Step 2: Find schools of that group
//     const schools = await School.find({
//       post: { $regex: `^${post}$`, $options: "i" },
//       area: { $regex: `^${area}$`, $options: "i" },
//       subjectGroup: subjectGroup.groupName
//     });

//     res.json(schools);

//   } catch (err) {
//     res.status(500).json({
//       message: err.message
//     });
//   }
// };



import School from "../models/School.js";
import SubjectGroup from "../models/SubjectGroup.js";

export const getSchools = async (req, res) => {
  try {
    const { post, area, subject } = req.query;

    // Validation
    if (!post || !area || !subject) {
      return res.status(400).json({
        message: "Post, Area and Subject are required"
      });
    }

    // Step 1: Find subject group
    const groups = await SubjectGroup.find({
      isActive: true
    });

    const candidateSubject = subject.trim().toUpperCase();

    const subjectGroup = groups.find(group =>
      group.subjects.some(
        s => s.trim().toUpperCase() === candidateSubject
      )
    );

    if (!subjectGroup) {
      return res.status(404).json({
        message: "Subject group not found"
      });
    }

    // Step 2: Find schools using Post, Area and Group
    const schools = await School.find({
      post: { $regex: `^${post.trim()}$`, $options: "i" },
      area: { $regex: `^${area.trim()}$`, $options: "i" },
      subjectGroup: subjectGroup.groupName
    });

    return res.status(200).json(schools);

  } catch (err) {
    return res.status(500).json({
      message: err.message
    });
  }
};


