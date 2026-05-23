import mongoose from 'mongoose';

const palleteSchema = new mongoose.Schema({
    name: {type: String, required: true},
    colors: {
        type: [String],
        required: true,
        validate: {
            validator: function(array){
                return array.length >= 2 && array.length <= 20;
            },
            message: 'Make sure it has 2 - 20 colors!'
        }
    },
    tags: [{type: String}],
    createdAt: {type: Date, default: Date.now}
});

export default mongoose.model('Pallete', palleteSchema);