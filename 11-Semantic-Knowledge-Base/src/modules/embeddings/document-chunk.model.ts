
import mongoose, {
  Schema,
  Document as MongooseDocument,
} from "mongoose";

export interface IDocumentChunk extends MongooseDocument {
  documentId: mongoose.Types.ObjectId;
  content: string;
  chunkIndex: number;
  embedding: number[];
}

const documentChunkSchema = new Schema<IDocumentChunk>(
  {
    documentId: {
      type: Schema.Types.ObjectId,
      ref: "Document",
      required: true,
    },

    content: {
      type: String,
      required: true,
    },

    chunkIndex: {
      type: Number,
      required: true,
    },

    embedding: {
      type: [Number],
      required: true,
      validate: {
        validator: (value: number[]) => value.length === 1536,
        message: "Embedding must contain 1536 dimensions",
      },
    },
  },
  {
    timestamps: true,
  },
);

documentChunkSchema.index(
  { documentId: 1, chunkIndex: 1 },
  { unique: true },
);

export const DocumentChunkModel = mongoose.model<IDocumentChunk>(
  "DocumentChunk",
  documentChunkSchema,
);
