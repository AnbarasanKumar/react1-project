const NeoPopButton = ({
  children,
  onClick,
  variant = 'primary',
  className = '',
  type = 'button'
}) => {
  const variants = {
    primary: {
      base: 'bg-white text-black border-2 border-black',
      shadow: '4px 4px 0px 0px #000000',
      hoverShadow: '6px 6px 0px 0px #000000',
    },
    teal: {
      base: 'bg-cred-accentTeal text-black border-2 border-black',
      shadow: '4px 4px 0px 0px #000000',
      hoverShadow: '6px 6px 0px 0px #000000',
    },
    pink: {
      base: 'bg-cred-accentPink text-white border-2 border-black',
      shadow: '4px 4px 0px 0px #000000',
      hoverShadow: '6px 6px 0px 0px #000000',
    },
    green: {
      base: 'bg-cred-accentGreen text-black border-2 border-black',
      shadow: '4px 4px 0px 0px #000000',
      hoverShadow: '6px 6px 0px 0px #000000',
    },
    dark: {
      base: 'bg-[#111] text-white border-2 border-[#333]',
      shadow: '4px 4px 0px 0px #000000',
      hoverShadow: '6px 6px 0px 0px #000000',
    },
    flatWhite: {
      base: 'bg-transparent text-white border-2 border-white',
      shadow: '4px 4px 0px 0px #ffffff',
      hoverShadow: '6px 6px 0px 0px #ffffff',
    },
    outline: {
      base: 'bg-transparent text-white border border-white/20',
      shadow: 'none',
      hoverShadow: 'none',
    },
  };

  const v = variants[variant] || variants.primary;

  return (
    <button
      type={type}
      onClick={onClick}
      className={`
        relative inline-flex items-center justify-center gap-2
        px-8 py-3.5
        font-sans font-bold text-[11px] tracking-[0.2em] uppercase
        transition-all duration-150 ease-out
        cursor-pointer select-none
        hover:-translate-x-0.5 hover:-translate-y-0.5
        active:translate-x-1 active:translate-y-1
        ${v.base}
        ${className}
      `}
      style={{
        boxShadow: v.shadow !== 'none' ? v.shadow : undefined,
      }}
      onMouseEnter={(e) => {
        if (v.hoverShadow !== 'none') e.currentTarget.style.boxShadow = v.hoverShadow;
      }}
      onMouseLeave={(e) => {
        if (v.shadow !== 'none') e.currentTarget.style.boxShadow = v.shadow;
        else e.currentTarget.style.boxShadow = '';
      }}
      onMouseDown={(e) => {
        e.currentTarget.style.boxShadow = 'none';
      }}
      onMouseUp={(e) => {
        if (v.shadow !== 'none') e.currentTarget.style.boxShadow = v.hoverShadow;
      }}
    >
      {children}
    </button>
  );
};

export default NeoPopButton;
