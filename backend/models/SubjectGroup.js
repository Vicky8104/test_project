
import mongoose from "mongoose";

const subjectGroupSchema = new mongoose.Schema(
  {
    groupName: {
      type: String,
      required: true,
      unique: true,
      trim: true
    },

    subjects: [
      {
        type: String,
        required: true,
        trim: true
      }
    ],

    isActive: {
      type: Boolean,
      default: true
    }
  },
  { timestamps: true }
);

const SubjectGroup = mongoose.model(
  "SubjectGroup",
  subjectGroupSchema
);

export default SubjectGroup;
