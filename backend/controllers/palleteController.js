import Pallete from '../models/Pallete.js';

//Feature 1: (CREATE) Save pallete
export const savePallete = async(req, res) => {
    try{
        const {name, colors, tags} = req.body;
        const newPallete = new Pallete({name, colors, tags});
        await newPallete.save();
        res.status(201).json({ success: true, data: newPallete});
    } catch (error){
        res.status(400).json({success: false, error: error.message});
    }
};

//Feature 2: (READ) Fetch all saved palletes
export const getPalletes = async(req, res) => {
    try{
        const palletes = await Pallete.find().sort({ createdAt: -1});
        res.status(200).json({success: true, data: palletes});
    } catch (error){
        res.status(500).json({sucess:false, error: error.message});
    }
};

//Feature 3: (UPDATE) Add/Remove colors from an existing pallete
export const updatePallete = async(req, res) => {
    try {
        const {id} = req.params;
        const {name, colors, tags} = req.body;

        const updatedPallete = await Pallete.findByIdAndUpdate(
            id, {name, colors, tags }, {new: true, runValidators: true}
        );

        if (!updatePallete){
            return res.status(404).json({success: true, error: "Pallete not found!"})
        }
        res.status(200).json({success: true, data: updatedPallete});
    } catch(error){
        res.status(400).json({success: false, error: error.message});
    }   
};

//Feature 4: (DELETE) Del a pallete
export const deletePallete = async(req, res) => {
    try {
        const {id} = req.params;
        const deletedPallete = await Pallete.findByIdAndDelete(id);

        if(!deletePallete){
            return res.status(404).json({success: false, error: "Pallete not found!"});
        }
        res.status(200).json({success:true, message: "Pallete deleted successfully!"});

    } catch(error){
        res.status(500).json({success: false, error: error.message});
    }
};