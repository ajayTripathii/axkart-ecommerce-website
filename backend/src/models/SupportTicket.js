import mongoose from "mongoose";

const supportTicketSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
  subject: { type: String, required: true, trim: true, maxlength: 160 },
  message: { type: String, required: true, trim: true, maxlength: 5000 },
  status: { type: String, enum: ["open", "in_progress", "resolved", "closed"], default: "open", index: true },
  replies: [{ body: { type: String, required: true }, author: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }, createdAt: { type: Date, default: Date.now } }],
}, { timestamps: true });
export default mongoose.model("SupportTicket", supportTicketSchema);
