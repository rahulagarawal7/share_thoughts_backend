const mongoose = require("mongoose");

const PostSchema = new mongoose.Schema({
  name: { type: String, required: true },
  content: { type: String, required: true },
  showName: { type: Boolean, default: true },
  timestamp: { type: Date, default: Date.now },
});

// To return "Anonymous" when showName is false
PostSchema.methods.getPublicData = function () {
  return {
    _id: this._id,
    name: this.showName ? this.name : "Anonymous",
    content: this.content,
    showName: this.showName,
    timestamp: this.timestamp,
  };
};

module.exports = mongoose.model("Post", PostSchema);
