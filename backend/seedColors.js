import mongoose from 'mongoose';
import dotenv from 'dotenv';
// import nearestColor from 'nearest-color';
import Color from './models/Color.js';
import nearestColor from 'nearest-color';

dotenv.config();

//Dictionary for naming convention (LATER)
// const colorDictionary = {};
// const namer = nearestColor.from(colorDictionary);

//Main Utilites:
function hslToHex(h, s, l){
    l /= 100;
    const a = s * Math.min(l, 1 - l)/100;
    const f = n => {
        const k = (n + h/30) % 12;
        const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
        return Math.round(255 * color).toString(16).padStart(2, '0');
    };
    return `#${f(0)}${f(8)}${f(4)}`.toUpperCase();
}

function getHueFamily(h, s, l){
    if (s <= 5 || l >= 95 | l <= 5) return 'achromatic';
    // if (h >= 345 || h < 15) return 'red';
    if (h >= 15 && h < 45) return 'orange';
    if (h >= 45 && h < 75) return 'yellow';
    if (h >= 75 && h < 165) return 'green';
    if (h >= 165 && h < 255) return 'blue';
    if (h >= 255 && h < 315) return 'purple';
    return 'red'
}

//Main Engine
const seedDatabase = async() => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connected to MongoDB...');

        //Clear out the old math collection to prevent duplication
        await Color.deleteMany({collection_type: 'mathematical'});
        console.log('Cleared existing colors...');

        const colorsToInsert = [];
        const seenHexes = new Set();
        const saturationSteps = [5, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100];

        const achromatics = new Set();
        const addColor = (h, s, l) => {
            const hex = hslToHex(h, s, l);
            if (!seenHexes.has(hex)){
                seenHexes.add(hex);
                colorsToInsert.push({
                    hex,
                    collection_type: 'HoC',
                    hue_family: getHueFamily(h, s, l),
                    name: hex,
                    h, s, l
                });
            }
        };


        for (let l = 0; l <= 100; l += 5){
            addColor(0, 0, l);
        }

        for(let h = 0; h < 360; h += 5){
            for (const s of saturationSteps){
                for (let l = 10; l <= 95; l += 5){
                    addColor(h, s, l);
                }
            }
        }

        await Color.insertMany(colorsToInsert);
        console.log(`Sucessfully seeded ${colorsToInsert.length} unique colors.`);
        process.exit();
    } catch(error){
        console.error('Error seeding data: ', error);
        process.exit(1);
    }
};

seedDatabase();