import Color from '../models/Color.js';

//Feature 1: Fetch & auto sort colors for HoC
export const getColorsHoC = async(req, res) => {
    try{
        const {collectionType, family} = req.params;
        const allColors = await Color.find({
            collection_type: collectionType,
            hue_family: family
        });

        const pastel = [];
        const vivid = [];
        const deep = [];

        allColors.forEach(color => {
            if (color.l > 60){
                pastel.push(color);
            } else if (color.l < 40){
                deep.push(color);
            } else {
                vivid.push(color);
            }
        });

        //X-Axis = Warm to Cool (Hue)
        //Y-Axis = Lighter to Deeper (Lightness)
        const sortBucket = (bucket) =>{
            return bucket.sort((a, b) =>{
                //If the hues are different, sort X-Axis
                if(a.h !== b.h){
                    return a.h - b.h;
                }
                //If hues are identical, sort Y-Axis
                return b.l - a.l;
            });
        };

        res.status(200).json({
            sucess: true, data: {
                pastel: sortBucket(pastel),
                vivid: sortBucket(vivid),
                deep: sortBucket(deep),
            }
        });       

    } catch(error){
        res.status(500).json({ success: false, error: error.message});
    }
};

//Feature 2: Search for Colors (Name or HEXCODE)
export const searchColors = async (req, res) => {
    try{
        const {searchKeyword} = req.query;

        if (!searchKeyword){
            return res.status(400).json({ success: false, error: "Please provide either the hexcode or the name!"});
        }

        const colors = await Color.find({
            $or: [
                {name: {$regex: searchKeyword, $options: 'i'}}, //'i' makes it case-insensitive
                { hex: {$regex: searchKeyword, $options: 'i'}}
            ]
        }).limit(10);
        res.status(200).json({ success: true, data: colors});
    } catch(error){
        res.status(500).json({success: false, error: error.message});
    }
};
