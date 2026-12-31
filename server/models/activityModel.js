import mongoose from 'mongoose'

const activitySchema = new mongoose.Schema({
    actor: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
        required: true
    },
    type: {
        type: String,
        required: true,
        enum: ['REVIEW']
    },
    mediaId: {
        type: String,
        required: true
    },
    mediaTitle: {
        type: String,
        required: true
    },
    posterPath: {
        type: String
    },
    rating: {
        type: Number
    },

},
{timestamps: true}
)

activitySchema.index({ actor: 1, createdAt: -1 });

const activityModel = mongoose.models.activity || mongoose.model("activity", activitySchema)
export default activityModel