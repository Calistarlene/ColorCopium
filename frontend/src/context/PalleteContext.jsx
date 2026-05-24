/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState, useEffect } from 'react';
const PaletteContext = createContext();


export function PaletteProvider({ children }){
    const [savedPalettes, setSavedPalettes] = useState(() => {
        const localData = localStorage.getItem('colorcopium_palettes');
        return localData ? JSON.parse(localData) : [];
    });

    useEffect(() => {
        localStorage.setItem('colorcopium_palettes', JSON.stringify(savedPalettes));
    }, [savedPalettes]);
    
    

    const savePalette = (name, colors) => {
        const newPalette = {
            id: Date.now().toString(),
            name: name || `Untitled palette ${savedPalettes.length + 1}`,
            colors: colors,
            createdAt: new Date().toLocaleDateString(),
        };
        setSavedPalettes((prev) => [newPalette, ...prev]);
    };


    const deletePalette = (id) => {
        setSavedPalettes((prev) => prev.filter((palette) => palette.id !== id));
    };

    return (
        <PaletteContext.Provider value={{ savedPalettes, savePalette, deletePalette}}> {children}</PaletteContext.Provider>
    );
}

export function usePalettes(){
    return useContext(PaletteContext);
}
