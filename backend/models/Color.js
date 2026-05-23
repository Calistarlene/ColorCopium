import mongoose from 'mongoose';

const colorSchema = new mongoose.Schema({
    hex: {type: String, required: true, unique: true},
    collection_type: {type: String, required: true},
    hue_family: {type: String, required: true},
    name: {type: String, required: true},

    h: {type: Number, required: true},
    s: {type: Number, required: true},
    l: {type: Number, required: true}
});

//Index
colorSchema.index({collection_type: 1, hue_family: 1, h: -1, s:-1, s:-1});

export default mongoose.model('Color', colorSchema);