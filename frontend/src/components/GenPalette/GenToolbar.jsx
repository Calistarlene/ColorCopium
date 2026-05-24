import {useState} from 'react';
import TooltipButton from '../reusable/TooltipButton.jsx';
import { SparklesIcon, ImageIcon, EyeIcon, SlidersIcon, SaveIcon, ExportIcon } from '../reusable/Icons.jsx';

export default function WorkspaceToolbar(){
    const [keyword, setkeyword] = useState('');
    const handleSubmission = (e) => {
        e.preventDefault();
        if (!keyword.trim()) return;

        console.log(`Generating ${keyword} palette`);
        setkeyword('');
    };

    return(
        <div className="floaty-glass-panel flex justify-between items-center p-4 mb-6 mx-6 mt-6 rounded-2xl z-10 relative min-h-18">

            <div className="flex gap-4 w-1/3"></div>
            <div className="absolute left-1/2 -translate-x-1/2 flex items-center justify-center w-2/5">
                <form onSubmit={handleSubmission} className="w-full relative group">
                    <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none text-[--text-secondary]">
                        <SparklesIcon className="w-4 h-4" />
                    </div>
                    <input type="text"
                        value={keyword}
                        onChange={(e) => setkeyword(e.target.value)}
                        placeholder="Enter the vibes you want to generate..."
                        className="w-full bg-[--bg-surface] hover:brightness-110 focus:brightness-110 border border-[--border-color] focus:border-purple-500/50 rounded-full py-2.5 pl-11 pr-4 text-sm font-medium text-[--text-primary] placeholder-[--text-secondary] transition-all outline-none shadow-sm focus:shadow-[0_0_20px_rgba(168,85,247,0.15)]"
                    />
                </form>
            </div>

            <div className="flex gap-2.5 items-center justify-end w-1/3">
                <TooltipButton icon={<ImageIcon/>}label="Extract Color From Image" />
                <TooltipButton icon={<EyeIcon/>} label="Vision Simulator" />
                <TooltipButton icon={<SlidersIcon/>} label="Adjust Palette" />
                
                <div className="w-px h-6 bg-white/20 mx-1"></div>
                
                <TooltipButton icon={<SaveIcon/>} label="Save to Archive" />
                <TooltipButton icon={<ExportIcon/>} label="Export Options" isPrimary={true} />
            </div>
        </div>

    );
}