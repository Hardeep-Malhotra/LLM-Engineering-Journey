import { Request, Response } from "express";
import { DocumentModel } from "../modules/documents/document.model.js";

export const createDocument = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const { title, fileName, content, fileType } = req.body;

    if (!title || !fileName || !content || !fileType) {
      throw Error("All field are required");
    }
    // Create document in MongoDB
    const document = await DocumentModel.create({
      title,
      fileName,
      content,
      fileType,
    });

    res.status(201).json({
      success: true,
      message: "Document created successfully!",
      data: document,
    });
  } catch (error) {
    console.error("Document creation failed:", error);

    res.status(500).json({
      success: false,
      message: "Failed to create document",
    });
  }
};

export const getDocument = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const document = await DocumentModel.find().sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      count: document.length,
      data: document,
    });
  } catch (error) {
    console.log("Fetching Documents failed:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch documents",
    });
  }
};
