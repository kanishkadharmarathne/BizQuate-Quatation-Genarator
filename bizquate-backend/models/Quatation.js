const mongoose = require("mongoose");

const quotationSchema = new mongoose.Schema({
  clientName: { type: String, required: true },
  clientEmail: { type: String },
  clientPhone: { type: String },
  items: [
    {
      description: { type: String, required: true },
      quantity: { type: Number, required: true },
      price: { type: Number, required: true },
    },
  ],
  totalAmount: { type: Number, required: true },
  createdAt: { type: Date, default: Date.now }
});

// Export the model
module.exports = mongoose.model("Quotation", quotationSchema);
