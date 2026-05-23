const GlassCard = ({
  children,
  className = '',
  glowColor = '',
  hoverEffect = true,
  onClick
}) => {
  const glowMap = {
    teal:  'rgba(0, 229, 255, 0.06)',
    pink:  'rgba(255, 0, 127, 0.06)',
    green: 'rgba(57, 255, 20, 0.06)',
    gold:  'rgba(255, 214, 0, 0.06)',
    white: 'rgba(255, 255, 255, 0.04)',
  };

  const borderMap = {
    teal:  'rgba(0, 229, 255, 0.12)',
    pink:  'rgba(255, 0, 127, 0.12)',
    green: 'rgba(57, 255, 20, 0.12)',
    gold:  'rgba(255, 214, 0, 0.12)',
    white: 'rgba(255, 255, 255, 0.12)',
  };

  const glowBg = glowMap[glowColor] || 'transparent';
  const borderColor = borderMap[glowColor] || 'rgba(255,255,255,0.05)';

  return (
    <div
      onClick={onClick}
      className={`
        relative p-6 transition-all duration-300 ease-out
        ${hoverEffect ? 'hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/60' : ''}
        ${onClick ? 'cursor-pointer' : ''}
        ${className}
      `}
      style={{
        backgroundColor: glowBg,
        border: `1px solid ${borderColor}`,
      }}
    >
      {/* Subtle top shine */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'linear-gradient(180deg, rgba(255,255,255,0.02) 0%, transparent 50%)',
        }}
      />
      {children}
    </div>
  );
};

export default GlassCard;
