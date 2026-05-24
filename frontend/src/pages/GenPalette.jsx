import { useState } from 'react';
import Layout from '../components/Layout.jsx';
import GenToolbar from '../components/GenPalette/GenToolbar.jsx';
import { PlusIcon } from '../components/reusable/Icons.jsx';
import { getMidpointColor } from '../utils/colorMath';

export default function GenPallete(){

    const [colors, setColors] = useState(['#FAFAFA', '#1E1E1E', '#A37A55', '#4A90E2']);
    const addColorBetween = (index) => {
        const newColors = [...colors];
        const midpoint = getMidpointColor(colors[index], colors[index + 1]);
        newColors.splice(index + 1, 0, midpoint);
        setColors(newColors);
    };


    return (
        <Layout navVariant="sidebar">
            <div className="h-screen flex flex-col pt-16">
                <GenToolbar/>
                <div className="flex w-full h-[calc(100vh-64px)]">
                    {colors.map((color, index) => (
                    <div key={index} className="flex-1 flex flex-col justify-end items-center pb-12 relative group transition-all" style={{ backgroundColor: color }}>
            
                    {/* Plus button visibility logic */}
                    {index < colors.length - 1 && (
                      <button 
                        onClick={() => addColorBetween(index)}
                        className="absolute right-0 top-0 bottom-0 w-8 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-20"
                      >
                        <div className="bg-white/20 p-1 rounded-full backdrop-blur-sm shadow-sm"><PlusIcon /></div>
                      </button>
                    )}

                    <span className="font-mono font-bold tracking-widest text-white/80 transition-transform">
                      {color}
                    </span>
            </div>
        ))}
      </div>
            </div>    
        </Layout>
    );
}