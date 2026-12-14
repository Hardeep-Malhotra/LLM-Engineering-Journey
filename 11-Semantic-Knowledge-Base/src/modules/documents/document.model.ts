import mongoose, { Schema, Document as MongooseDocument } from "mongoose";

export interface IDocument extends MongooseDocument {
  title: string;
  fileName: string;
  content: string;
  fileType: "pdf" | "txt" | "docx";
}

const documentSchema = new Schema<IDocument>(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    fileName: {
      type: String,
      required: true,
      trim: true,
    },

    content: {
      type: String,
      required: true,
    },

    fileType: {
      type: String,
      enum: ["pdf", "txt", "docx"],
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

export const DocumentModel = mongoose.model<IDocument>(
  "Document",
  documentSchema,
);
