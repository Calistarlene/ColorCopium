export default function TooltipButton({ icon, label, isPrimary, onClick }){
    return(
        <button
            onClick={onClick}
            className={`group relative p-2.5 border rounded-lg transition-all flex items-center justify-center ${
                isPrimary
                    ? 'bg-[--bg-surface] hover:brightness-110 border-[--border-color] text-[--text-primary] shadow-md'
                    : 'bg-transparent hover:bg-[--bg-surface] border-transparent hover:border-[--border-color] text-[--text-secondary] hover:text-[--text-primary]'
            }`}>

            {/* Icon */}
            <span className="flex items-center justify-center">
                {icon}
            </span>
            {/* Floating Tooltip */}
            <span className="absolute -bottom-10 left-1/2 -translate-x-1/2 px-2.5 py-1.5 bg-[--bg-surface] backdrop-blur-md border border-[--border-color] text-[--text-primary] text-xs font-medium rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap pointer-events-none shadow-xl z-50">
                {label}
            </span>
        </button>
    );
}