import React, { useState, useEffect, useRef, useId } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search as SearchIcon, X, ChevronDown, ChevronLeft, ChevronRight, 
  AlertCircle, CheckCircle2, AlertTriangle, Info, Loader2, HelpCircle,
  TrendingUp, BarChart3, PieChart, List
} from 'lucide-react';

/* ==========================================================================
   DESIGN TOKENS & TRANSITIONS (UNIFIED SYSTEM)
   ========================================================================== */

const FOCUS_RING = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-color)] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0F19]";
const RADIUS_MD = "rounded-xl"; // 12px for buttons, inputs, tabs
const RADIUS_LG = "rounded-2xl"; // 16px for cards, dialogs, drawers
const RADIUS_FULL = "rounded-full"; // for badges, search capsules, toggles

const BG_GLASS_SURFACE = "bg-slate-900/80 backdrop-blur-md";
const BORDER_MUTED = "border border-slate-800/80";
const SHADOW_ELEVATED = "shadow-[0_12px_40px_-12px_rgba(0,0,0,0.8)]";

const SPRING_TRANSITION = { type: "spring", stiffness: 380, damping: 30 };

/* ==========================================================================
   1. BUTTONS (With custom glowing shadows, loading, and scale states)
   ========================================================================== */

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'warning' | 'ghost' | 'link';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(({
  className = "",
  variant = "primary",
  size = "md",
  loading = false,
  iconLeft,
  iconRight,
  children,
  disabled,
  ...props
}, ref) => {
  const getVariantStyles = () => {
    switch (variant) {
      case 'primary':
        return "bg-gradient-to-r from-[var(--primary-color)] to-[var(--primary-hover-color)] hover:brightness-110 text-white font-extrabold shadow-[0_4px_20px_var(--accent-glow)] hover:shadow-[0_0_25px_var(--primary-color)] border border-white/10";
      case 'secondary':
        return "bg-slate-800/80 hover:bg-slate-700/80 text-slate-100 border border-slate-700/60 shadow-sm";
      case 'danger':
        return "bg-rose-600/95 hover:bg-rose-500 text-white font-semibold border border-rose-500/20 shadow-md";
      case 'warning':
        return "bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold border border-amber-400/20 shadow-md";
      case 'ghost':
        return "hover:bg-slate-800/60 text-slate-300 hover:text-white border border-transparent";
      case 'link':
        return "bg-transparent hover:underline text-[var(--primary-color)] p-0 border-none shadow-none hover:translate-y-0 active:scale-100";
      default:
        return "";
    }
  };

  const getSizeStyles = () => {
    switch (size) {
      case 'sm':
        return "px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider";
      case 'md':
        return "px-5 py-2.5 text-xs font-black uppercase tracking-widest";
      case 'lg':
        return "px-7 py-3 text-sm font-black uppercase tracking-widest";
      default:
        return "";
    }
  };

  return (
    <motion.button
      ref={ref}
      whileHover={disabled || loading || variant === 'link' ? {} : { y: -1.5 }}
      whileTap={disabled || loading || variant === 'link' ? {} : { scale: 0.98 }}
      disabled={disabled || loading}
      className={`inline-flex items-center justify-center gap-2 cursor-pointer font-sans transition-all duration-300 ${RADIUS_MD} ${FOCUS_RING} ${getVariantStyles()} ${getSizeStyles()} ${disabled || loading ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}
      {...props}
    >
      {loading && <Loader2 className="h-4 w-4 animate-spin text-current" />}
      {!loading && iconLeft && <span className="flex-shrink-0">{iconLeft}</span>}
      <span>{children}</span>
      {!loading && iconRight && <span className="flex-shrink-0">{iconRight}</span>}
    </motion.button>
  );
});

Button.displayName = 'Button';

/* ==========================================================================
   2. INPUTS, TEXTAREAS & FIELDS (Consistent floating helper labels & glows)
   ========================================================================== */

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  helperText?: string;
  error?: boolean;
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(({
  className = "",
  label,
  helperText,
  error,
  iconLeft,
  iconRight,
  id,
  type = "text",
  ...props
}, ref) => {
  const generatedId = useId();
  const inputId = id || generatedId;

  return (
    <div className="w-full space-y-1.5 text-left font-sans">
      {label && (
        <label htmlFor={inputId} className="block text-[11px] font-black uppercase tracking-widest text-slate-400">
          {label}
        </label>
      )}
      <div className="relative flex items-center">
        {iconLeft && (
          <div className="absolute left-3.5 text-slate-400 pointer-events-none flex items-center justify-center">
            {iconLeft}
          </div>
        )}
        <input
          ref={ref}
          id={inputId}
          type={type}
          className={`w-full bg-slate-900/50 backdrop-blur-sm text-[#FAF7F2] text-sm ${RADIUS_MD} ${iconLeft ? 'pl-11' : 'pl-4'} ${iconRight ? 'pr-11' : 'pr-4'} py-2.5 border transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)]/50 focus:border-[var(--primary-color)] placeholder-slate-500 font-medium ${
            error 
              ? 'border-rose-500/50 focus:border-rose-500 focus:ring-rose-500/20' 
              : 'border-slate-800/80 hover:border-slate-700/80 focus:border-[var(--primary-color)]'
          } ${className}`}
          {...props}
        />
        {iconRight && (
          <div className="absolute right-3.5 text-slate-400 pointer-events-none flex items-center justify-center">
            {iconRight}
          </div>
        )}
      </div>
      {helperText && (
        <p className={`text-[11px] font-medium leading-normal ${error ? 'text-rose-400' : 'text-slate-500'}`}>
          {helperText}
        </p>
      )}
    </div>
  );
});

Input.displayName = 'Input';

interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  helperText?: string;
  error?: boolean;
}

export const TextArea = React.forwardRef<HTMLTextAreaElement, TextAreaProps>(({
  className = "",
  label,
  helperText,
  error,
  id,
  rows = 4,
  ...props
}, ref) => {
  const generatedId = useId();
  const inputId = id || generatedId;

  return (
    <div className="w-full space-y-1.5 text-left font-sans">
      {label && (
        <label htmlFor={inputId} className="block text-[11px] font-black uppercase tracking-widest text-slate-400">
          {label}
        </label>
      )}
      <textarea
        ref={ref}
        id={inputId}
        rows={rows}
        className={`w-full bg-slate-900/50 backdrop-blur-sm text-[#FAF7F2] text-sm ${RADIUS_MD} px-4 py-3 border transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)]/50 focus:border-[var(--primary-color)] placeholder-slate-500 font-medium leading-relaxed resize-none ${
          error 
            ? 'border-rose-500/50 focus:border-rose-500 focus:ring-rose-500/20' 
            : 'border-slate-800/80 hover:border-slate-700/80 focus:border-[var(--primary-color)]'
        } ${className}`}
        {...props}
      />
      {helperText && (
        <p className={`text-[11px] font-medium leading-normal ${error ? 'text-rose-400' : 'text-slate-500'}`}>
          {helperText}
        </p>
      )}
    </div>
  );
});

TextArea.displayName = 'TextArea';

/* ==========================================================================
   3. CHECKBOX, RADIO & TOGGLE (Prism visual animations)
   ========================================================================== */

interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string | React.ReactNode;
}

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(({
  className = "",
  label,
  id,
  checked,
  onChange,
  ...props
}, ref) => {
  const generatedId = useId();
  const boxId = id || generatedId;

  return (
    <label htmlFor={boxId} className="inline-flex items-center gap-3 cursor-pointer select-none group font-sans text-left">
      <div className="relative">
        <input
          ref={ref}
          id={boxId}
          type="checkbox"
          checked={checked}
          onChange={onChange}
          className="sr-only"
          {...props}
        />
        <motion.div
          animate={{
            backgroundColor: checked ? 'var(--primary-color)' : 'rgba(15, 23, 42, 0.4)',
            borderColor: checked ? 'var(--primary-color)' : 'rgba(148, 163, 184, 0.2)'
          }}
          transition={{ duration: 0.15 }}
          className={`h-5 w-5 rounded-lg border-2 flex items-center justify-center transition-all ${FOCUS_RING} group-hover:border-[var(--primary-color)]`}
        >
          {checked && (
            <motion.svg 
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.15 }}
              className="w-3 h-3 text-white stroke-[3px]" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
            </motion.svg>
          )}
        </motion.div>
      </div>
      {label && <span className="text-sm font-semibold text-slate-300 group-hover:text-white transition-colors">{label}</span>}
    </label>
  );
});

Checkbox.displayName = 'Checkbox';

interface ToggleProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  id?: string;
}

export const Toggle = ({ checked, onChange, label, id }: ToggleProps) => {
  const generatedId = useId();
  const toggleId = id || generatedId;

  return (
    <label htmlFor={toggleId} className="inline-flex items-center gap-3.5 cursor-pointer select-none group font-sans">
      <div className="relative">
        <input
          id={toggleId}
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          className="sr-only"
        />
        <motion.div
          animate={{
            backgroundColor: checked ? 'var(--primary-color)' : 'rgba(15, 23, 42, 0.5)',
            borderColor: checked ? 'var(--primary-color)' : 'rgba(148, 163, 184, 0.15)'
          }}
          className={`w-11 h-6 rounded-full border flex items-center p-0.5 transition-all ${FOCUS_RING}`}
        >
          <motion.div
            layout
            transition={SPRING_TRANSITION}
            className={`w-4.5 h-4.5 rounded-full shadow-md ${checked ? 'bg-white' : 'bg-slate-400'}`}
            style={{ x: checked ? 20 : 0 }}
          />
        </motion.div>
      </div>
      {label && <span className="text-xs font-black uppercase tracking-widest text-slate-300 group-hover:text-white transition-colors">{label}</span>}
    </label>
  );
};

/* ==========================================================================
   4. DROPDOWNS (Glass listbox with search support)
   ========================================================================== */

interface DropdownProps {
  label?: string;
  options: { value: string; label: string; icon?: React.ComponentType<{ className?: string }> }[];
  value: string;
  onChange: (value: string) => void;
  className?: string;
  placeholder?: string;
}

export const Dropdown = ({
  label,
  options,
  value,
  onChange,
  className = "",
  placeholder = "Select Option"
}: DropdownProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const selectedOption = options.find(opt => opt.value === value);

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  return (
    <div className={`w-full text-left font-sans relative ${className}`} ref={containerRef}>
      {label && (
        <label className="block text-[11px] font-black uppercase tracking-widest text-slate-400 mb-1.5">
          {label}
        </label>
      )}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full flex items-center justify-between bg-slate-900/50 backdrop-blur-sm text-[#FAF7F2] text-sm ${RADIUS_MD} px-4 py-2.5 border border-slate-800/80 hover:border-slate-700/80 focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)]/50 focus:border-[var(--primary-color)] transition-all cursor-pointer`}
      >
        <span className="flex items-center gap-2 font-medium">
          {selectedOption?.icon && <selectedOption.icon className="h-4 w-4 text-slate-400" />}
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <ChevronDown className={`h-4 w-4 text-slate-400 transition-transform duration-300 ${isOpen ? 'rotate-180 text-white' : ''}`} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className={`absolute z-50 mt-2 w-full bg-slate-950/95 backdrop-blur-xl border border-slate-800/90 rounded-2xl shadow-2xl p-1.5 overflow-hidden max-h-60 overflow-y-auto`}
          >
            {options.map((option) => {
              const isSelected = option.value === value;
              const Icon = option.icon;
              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => {
                    onChange(option.value);
                    setIsOpen(false);
                  }}
                  className={`w-full flex items-center gap-2.5 px-3 py-2 text-sm font-semibold rounded-xl text-left cursor-pointer transition-all ${
                    isSelected 
                      ? 'bg-[var(--primary-color)] text-white shadow-md' 
                      : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {Icon && <Icon className={`h-4 w-4 ${isSelected ? 'text-white' : 'text-slate-400'}`} />}
                  <span>{option.label}</span>
                  {isSelected && (
                    <span className="ml-auto w-1.5 h-1.5 rounded-full bg-white shadow-glow" />
                  )}
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

/* ==========================================================================
   5. CARDS (With unified glassmorphic depth & accent glow)
   ========================================================================== */

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  glow?: boolean;
  children?: React.ReactNode;
  className?: string;
}

export const Card = ({
  className = "",
  glow = true,
  children,
  ...props
}: CardProps) => {
  const glowStyles = glow 
    ? "hover:-translate-y-1 hover:border-white/[0.09] hover:shadow-[0_20px_45px_rgba(0,0,0,0.6),_0_0_25px_var(--accent-glow)]" 
    : "hover:-translate-y-0.5 hover:border-white/[0.07] hover:shadow-[0_15px_35px_rgba(0,0,0,0.5)]";

  return (
    <div
      className={`bg-gradient-to-b from-slate-900/40 via-slate-900/55 to-slate-950/65 backdrop-blur-xl border border-white/[0.04] text-[#FAF7F2] ${RADIUS_LG} shadow-[0_8px_32px_0_rgba(0,0,0,0.4)] transition-all duration-500 ease-out ${glowStyles} p-5 sm:p-6 ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export const CardHeader = ({ className = "", children }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={`border-b border-slate-800/40 pb-4 mb-4 ${className}`}>
    {children}
  </div>
);

export const CardBody = ({ className = "", children }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={`${className}`}>{children}</div>
);

export const CardFooter = ({ className = "", children }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={`border-t border-slate-800/40 pt-4 mt-4 flex items-center justify-end gap-3 ${className}`}>
    {children}
  </div>
);

/* ==========================================================================
   6. DIALOGS & MODALS (AnimatePresence backed cinematic frames)
   ========================================================================== */

interface DialogProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export const Dialog = ({
  isOpen,
  onClose,
  title,
  children,
  footer,
  size = "md"
}: DialogProps) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    }
  }, [isOpen]);

  const sizeClasses = {
    sm: "max-w-md",
    md: "max-w-lg",
    lg: "max-w-2xl",
    xl: "max-w-4xl"
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 z-[150] backdrop-blur-sm flex items-center justify-center p-4"
          >
            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={SPRING_TRANSITION}
              onClick={(e) => e.stopPropagation()}
              className={`w-full ${sizeClasses[size]} bg-slate-900/95 border border-slate-800 rounded-3xl ${SHADOW_ELEVATED} overflow-hidden max-h-[90vh] flex flex-col`}
            >
              {/* Header */}
              <div className="p-5 border-b border-slate-800/70 flex items-center justify-between">
                <h3 className="font-sans font-black text-lg tracking-tight text-white">{title}</h3>
                <button
                  onClick={onClose}
                  className="p-1.5 rounded-xl hover:bg-white/10 text-slate-400 hover:text-white transition-all cursor-pointer"
                  title="Close Dialog"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Body */}
              <div className="p-6 overflow-y-auto flex-1 text-slate-300 font-sans text-sm leading-relaxed text-left">
                {children}
              </div>

              {/* Footer */}
              {footer && (
                <div className="p-5 border-t border-slate-800/70 bg-black/15 flex items-center justify-end gap-3">
                  {footer}
                </div>
              )}
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

/* ==========================================================================
   7. DRAWERS (Prismatic slideouts from left/right)
   ========================================================================== */

interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  position?: 'right' | 'left';
}

export const Drawer = ({
  isOpen,
  onClose,
  title,
  children,
  position = "right"
}: DrawerProps) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const slideVariants = {
    hidden: { x: position === 'right' ? '100%' : '-100%' },
    visible: { x: 0 },
    exit: { x: position === 'right' ? '100%' : '-100%' }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 z-[150] backdrop-blur-sm"
          />

          {/* Drawer Box */}
          <motion.div
            variants={slideVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={{ type: "spring", damping: 28, stiffness: 220 }}
            className={`fixed ${position === 'right' ? 'right-0' : 'left-0'} top-0 bottom-0 w-[90%] max-w-md h-screen bg-slate-900 border-${position === 'right' ? 'l' : 'r'} border-slate-800 shadow-2xl z-[151] flex flex-col text-white`}
          >
            <div className="p-5 border-b border-slate-800 flex items-center justify-between">
              <h3 className="font-sans font-black text-lg tracking-tight">{title}</h3>
              <button
                onClick={onClose}
                className="p-1.5 rounded-xl hover:bg-white/10 text-slate-400 hover:text-white transition-all cursor-pointer"
                title="Close Drawer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-4 text-left">
              {children}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

/* ==========================================================================
   8. TABLES (Refined row highlighting, responsive wrapping)
   ========================================================================== */

interface TableColumn<T> {
  header: string;
  accessor: keyof T | ((row: T) => React.ReactNode);
  className?: string;
}

interface TableProps<T> {
  columns: TableColumn<T>[];
  data: T[];
  emptyMessage?: string;
  onRowClick?: (row: T) => void;
}

export function Table<T extends { id: string | number }>({
  columns,
  data,
  emptyMessage = "No records found.",
  onRowClick
}: TableProps<T>) {
  return (
    <div className="w-full overflow-hidden border border-slate-800/60 bg-slate-900/40 rounded-2xl">
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left font-sans">
          <thead>
            <tr className="bg-slate-950/60 border-b border-slate-800">
              {columns.map((col, idx) => (
                <th
                  key={idx}
                  className={`py-3.5 px-4 text-[10px] font-black uppercase tracking-wider text-slate-400 select-none ${col.className || ""}`}
                >
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-900">
            {data.length > 0 ? (
              data.map((row, rIdx) => (
                <motion.tr
                  key={row.id}
                  whileHover={onRowClick ? { backgroundColor: "rgba(255,255,255,0.025)" } : {}}
                  onClick={() => onRowClick && onRowClick(row)}
                  className={`transition-colors duration-150 ${onRowClick ? 'cursor-pointer' : ''}`}
                >
                  {columns.map((col, cIdx) => {
                    const content = typeof col.accessor === 'function' 
                      ? col.accessor(row) 
                      : (row[col.accessor] as React.ReactNode);
                    return (
                      <td key={cIdx} className="py-4 px-4 text-xs font-semibold text-slate-300">
                        {content}
                      </td>
                    );
                  })}
                </motion.tr>
              ))
            ) : (
              <tr>
                <td colSpan={columns.length} className="py-12 px-4 text-center text-sm font-medium text-slate-500 leading-relaxed">
                  {emptyMessage}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ==========================================================================
   9. CHARTS (Responsive interactive visual graph nodes)
   ========================================================================== */

interface ChartProps {
  title?: string;
  data: { label: string; value: number }[];
  color?: string;
  type?: 'bar' | 'line' | 'donut' | 'horizontal-bar';
}

export const Chart = ({ title, data, color = "var(--primary-color)", type = "line" }: ChartProps) => {
  const [chartType, setChartType] = useState<'bar' | 'line' | 'donut' | 'horizontal-bar'>(type);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [tooltipPos, setTooltipPos] = useState<{ x: number; y: number } | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Sync prop changes
  useEffect(() => {
    setChartType(type);
  }, [type]);

  if (!data || data.length === 0) {
    return (
      <div className="w-full bg-slate-950/40 border border-slate-800/80 rounded-2xl p-6 flex items-center justify-center text-xs text-slate-500 font-medium">
        No chart data available.
      </div>
    );
  }

  const maxVal = Math.max(...data.map(d => d.value), 1);
  const totalVal = data.reduce((sum, d) => sum + d.value, 0);

  // SVG parameters
  const viewWidth = 500;
  const viewHeight = 220;
  const paddingLeft = 45;
  const paddingRight = 15;
  const paddingTop = 25;
  const paddingBottom = 35;
  const graphWidth = viewWidth - paddingLeft - paddingRight;
  const graphHeight = viewHeight - paddingTop - paddingBottom;

  // Palette colors for multi-series / donut representation
  const colorsPalette = [
    color,
    "#F59E0B", // Harvest Amber
    "#10B981", // Emerald Teal
    "#60A5FA", // Sky Blue
    "#EC4899", // Rose Pink
    "#8B5CF6"  // Purple Indigo
  ];

  // Mouse tracking inside SVG
  const handleSvgMouseMove = (e: React.MouseEvent<SVGSVGElement>, index: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setHoveredIdx(index);
    setTooltipPos({ x, y });
  };

  const handleSvgMouseLeave = () => {
    setHoveredIdx(null);
    setTooltipPos(null);
  };

  // Helper to render type selector buttons
  const renderSelector = () => (
    <div className="flex bg-slate-950/60 p-0.5 rounded-xl border border-white/5 self-center shrink-0">
      <button
        type="button"
        onClick={() => setChartType('line')}
        className={`p-1.5 rounded-lg transition-all cursor-pointer ${chartType === 'line' ? 'bg-white/10 text-white shadow-sm' : 'text-slate-500 hover:text-slate-300'}`}
        title="Line Trend"
      >
        <TrendingUp className="h-3.5 w-3.5" />
      </button>
      <button
        type="button"
        onClick={() => setChartType('bar')}
        className={`p-1.5 rounded-lg transition-all cursor-pointer ${chartType === 'bar' ? 'bg-white/10 text-white shadow-sm' : 'text-slate-500 hover:text-slate-300'}`}
        title="Bar Chart"
      >
        <BarChart3 className="h-3.5 w-3.5" />
      </button>
      <button
        type="button"
        onClick={() => setChartType('donut')}
        className={`p-1.5 rounded-lg transition-all cursor-pointer ${chartType === 'donut' ? 'bg-white/10 text-white shadow-sm' : 'text-slate-500 hover:text-slate-300'}`}
        title="Distribution Donut"
      >
        <PieChart className="h-3.5 w-3.5" />
      </button>
      <button
        type="button"
        onClick={() => setChartType('horizontal-bar')}
        className={`p-1.5 rounded-lg transition-all cursor-pointer ${chartType === 'horizontal-bar' ? 'bg-white/10 text-white shadow-sm' : 'text-slate-500 hover:text-slate-300'}`}
        title="Progress Bars"
      >
        <List className="h-3.5 w-3.5" />
      </button>
    </div>
  );

  return (
    <div ref={containerRef} className="relative w-full bg-slate-950/30 border border-white/[0.04] rounded-2xl p-4 sm:p-5 font-sans overflow-visible transition-all duration-300 hover:border-white/[0.08] hover:shadow-[0_12px_40px_rgba(0,0,0,0.5)]">
      {/* Header section with optional Title and dynamic interactive selector */}
      <div className="flex flex-row justify-between items-center gap-4 mb-4 select-none pb-3 border-b border-white/[0.03]">
        {title ? (
          <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400">
            {title}
          </h4>
        ) : (
          <div />
        )}
        {renderSelector()}
      </div>

      {/* Render Chart Area dynamically */}
      <div className="relative w-full overflow-visible">
        
        {/* LINE & BAR SVG CHARTS */}
        {(chartType === 'line' || chartType === 'bar') && (
          <svg viewBox={`0 0 ${viewWidth} ${viewHeight}`} className="w-full h-auto overflow-visible select-none">
            {/* Grid Lines */}
            {[0, 0.25, 0.5, 0.75, 1].map((ratio, i) => {
              const yVal = paddingTop + graphHeight - ratio * graphHeight;
              const textVal = Math.round(ratio * maxVal);
              return (
                <g key={i} className="opacity-40">
                  <line
                    x1={paddingLeft}
                    y1={yVal}
                    x2={viewWidth - paddingRight}
                    y2={yVal}
                    stroke="rgba(255,255,255,0.04)"
                    strokeDasharray="3 3"
                    strokeWidth={1}
                  />
                  <text
                    x={paddingLeft - 8}
                    y={yVal + 3}
                    textAnchor="end"
                    className="font-mono text-[9px] fill-slate-500 font-bold"
                  >
                    {textVal}
                  </text>
                </g>
              );
            })}

            {/* LINE CHART IMPLEMENTATION */}
            {chartType === 'line' && (() => {
              const points = data.map((d, idx) => {
                const x = paddingLeft + (idx / Math.max(1, data.length - 1)) * graphWidth;
                const y = paddingTop + graphHeight - (d.value / maxVal) * graphHeight;
                return { x, y };
              });

              const lineD = points.map((p, idx) => idx === 0 ? `M ${p.x} ${p.y}` : `L ${p.x} ${p.y}`).join(' ');
              const areaD = `M ${points[0].x} ${paddingTop + graphHeight} ${points.map(p => `L ${p.x} ${p.y}`).join(' ')} L ${points[points.length - 1].x} ${paddingTop + graphHeight} Z`;

              return (
                <g>
                  {/* Glowing Area Fill */}
                  <defs>
                    <linearGradient id={`areaGlow-${title?.replace(/\s/g, '-')}`} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={color} stopOpacity={0.35} />
                      <stop offset="100%" stopColor={color} stopOpacity={0.0} />
                    </linearGradient>
                  </defs>
                  
                  <motion.path
                    d={areaD}
                    fill={`url(#areaGlow-${title?.replace(/\s/g, '-')})`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1 }}
                  />

                  {/* Main stroke line */}
                  <motion.path
                    d={lineD}
                    fill="none"
                    stroke={color}
                    strokeWidth={2.5}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.8, ease: "easeInOut" }}
                  />

                  {/* Interactive tracking lines & interactive points */}
                  {points.map((p, idx) => {
                    const isHovered = hoveredIdx === idx;
                    return (
                      <g key={idx}>
                        {/* Hover Vertical Guide-rule line */}
                        {isHovered && (
                          <line
                            x1={p.x}
                            y1={paddingTop}
                            x2={p.x}
                            y2={paddingTop + graphHeight}
                            stroke="rgba(255,255,255,0.12)"
                            strokeDasharray="4 4"
                          />
                        )}

                        {/* Outer Glow Ring on Hover */}
                        <circle
                          cx={p.x}
                          cy={p.y}
                          r={isHovered ? 11 : 6}
                          fill={color}
                          fillOpacity={isHovered ? 0.22 : 0}
                          className="transition-all duration-300 animate-pulse"
                        />

                        {/* Solid Center Node */}
                        <circle
                          cx={p.x}
                          cy={p.y}
                          r={isHovered ? 4.5 : 3.5}
                          fill="#FAF7F2"
                          stroke={color}
                          strokeWidth={2}
                          className="transition-all duration-200"
                        />

                        {/* Transparent mouse catcher circle overlay */}
                        <circle
                          cx={p.x}
                          cy={p.y}
                          r={24}
                          fill="transparent"
                          className="cursor-pointer pointer-events-auto"
                          onMouseMove={(e) => handleSvgMouseMove(e, idx)}
                          onMouseLeave={handleSvgMouseLeave}
                        />

                        {/* X-Axis labels */}
                        <text
                          x={p.x}
                          y={viewHeight - 15}
                          textAnchor="middle"
                          className="font-sans text-[9px] fill-slate-400 font-bold"
                        >
                          {data[idx].label}
                        </text>
                      </g>
                    );
                  })}
                </g>
              );
            })()}

            {/* BAR CHART IMPLEMENTATION */}
            {chartType === 'bar' && (() => {
              const cellWidth = graphWidth / data.length;
              const barWidth = cellWidth * 0.5;

              return (
                <g>
                  {data.map((item, idx) => {
                    const x = paddingLeft + idx * cellWidth + (cellWidth - barWidth) / 2;
                    const h = (item.value / maxVal) * graphHeight;
                    const y = paddingTop + graphHeight - h;
                    const isHovered = hoveredIdx === idx;

                    return (
                      <g key={idx}>
                        {/* Interactive Bar shape */}
                        <motion.rect
                          x={x}
                          y={y}
                          width={barWidth}
                          height={Math.max(h, 2)}
                          rx={4}
                          fill={isHovered ? "url(#barGlowHover)" : `url(#barGlow-${idx})`}
                          initial={{ scaleY: 0, originY: 1 }}
                          animate={{ scaleY: 1 }}
                          transition={{ duration: 0.6, delay: idx * 0.05, ease: "easeOut" }}
                          onMouseMove={(e) => handleSvgMouseMove(e, idx)}
                          onMouseLeave={handleSvgMouseLeave}
                          className="cursor-pointer transition-all duration-300"
                        />

                        {/* Define rounded vertical color gradient fill */}
                        <defs>
                          <linearGradient id={`barGlow-${idx}`} x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor={colorsPalette[idx % colorsPalette.length]} stopOpacity={0.9} />
                            <stop offset="100%" stopColor={colorsPalette[idx % colorsPalette.length]} stopOpacity={0.4} />
                          </linearGradient>
                          <linearGradient id="barGlowHover" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#FFFFFF" stopOpacity={0.95} />
                            <stop offset="100%" stopColor={color} stopOpacity={0.7} />
                          </linearGradient>
                        </defs>

                        {/* X-Axis labels centered to bar */}
                        <text
                          x={x + barWidth / 2}
                          y={viewHeight - 15}
                          textAnchor="middle"
                          className="font-sans text-[9px] fill-slate-400 font-bold"
                        >
                          {item.label}
                        </text>
                      </g>
                    );
                  })}
                </g>
              );
            })()}
          </svg>
        )}

        {/* DONUT PIE CHART IMPLEMENTATION */}
        {chartType === 'donut' && (() => {
          const cx = 140;
          const cy = 110;
          const r = 60;
          const C = 2 * Math.PI * r; // ~376.99
          
          let accumulatedPercent = 0;

          return (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
              {/* Left Segment: SVG Circle donut wheel */}
              <div className="md:col-span-6 flex justify-center relative">
                <svg viewBox="0 0 280 220" className="w-full max-w-[220px] h-auto overflow-visible select-none">
                  <g transform="rotate(-90 140 110)">
                    {data.map((item, idx) => {
                      const percent = item.value / totalVal;
                      const strokeDasharray = `${percent * C} ${C}`;
                      const strokeDashoffset = -accumulatedPercent * C;
                      accumulatedPercent += percent;

                      const isHovered = hoveredIdx === idx;
                      const segmentColor = colorsPalette[idx % colorsPalette.length];

                      return (
                        <circle
                          key={idx}
                          cx={cx}
                          cy={cy}
                          r={r}
                          fill="none"
                          stroke={segmentColor}
                          strokeWidth={isHovered ? 20 : 15}
                          strokeDasharray={strokeDasharray}
                          strokeDashoffset={strokeDashoffset}
                          strokeLinecap={percent > 0.04 ? "round" : "butt"}
                          onMouseEnter={() => setHoveredIdx(idx)}
                          onMouseLeave={handleSvgMouseLeave}
                          className="cursor-pointer transition-all duration-300"
                        />
                      );
                    })}
                  </g>

                  {/* Hole Center Label Text */}
                  <g className="pointer-events-none">
                    <text x={cx} y={cy - 6} textAnchor="middle" className="text-[9px] font-black uppercase tracking-widest fill-slate-500">
                      {hoveredIdx !== null ? data[hoveredIdx].label : "Aggregate"}
                    </text>
                    <text x={cx} y={cy + 12} textAnchor="middle" className="text-sm font-mono font-black fill-white">
                      {hoveredIdx !== null ? data[hoveredIdx].value : totalVal}
                    </text>
                    <text x={cx} y={cy + 24} textAnchor="middle" className="text-[9px] font-bold fill-slate-400">
                      {hoveredIdx !== null ? `${Math.round((data[hoveredIdx].value / totalVal) * 100)}%` : "100% Volume"}
                    </text>
                  </g>
                </svg>
              </div>

              {/* Right Segment: Grid legend items list */}
              <div className="md:col-span-6 space-y-2 select-none">
                {data.map((item, idx) => {
                  const isHovered = hoveredIdx === idx;
                  const segmentColor = colorsPalette[idx % colorsPalette.length];
                  const percentageShare = Math.round((item.value / totalVal) * 100);

                  return (
                    <div
                      key={idx}
                      onMouseEnter={() => setHoveredIdx(idx)}
                      onMouseLeave={handleSvgMouseLeave}
                      className={`flex items-center justify-between p-2 rounded-xl border transition-all cursor-pointer ${isHovered ? 'bg-white/5 border-white/10' : 'bg-transparent border-transparent'}`}
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="w-2.5 h-2.5 rounded-full shrink-0 shadow-inner" style={{ backgroundColor: segmentColor }} />
                        <span className="text-xs text-slate-300 font-semibold truncate">{item.label}</span>
                      </div>
                      <div className="flex items-center gap-2 font-mono text-xs font-bold shrink-0">
                        <span className="text-slate-500">{item.value}</span>
                        <span className="text-white bg-white/5 px-1.5 py-0.5 rounded border border-white/5 text-[10px]">{percentageShare}%</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })()}

        {/* HORIZONTAL PROGRESS CHART IMPLEMENTATION (LIST COMPONENT) */}
        {chartType === 'horizontal-bar' && (
          <div className="space-y-3.5 select-none py-1.5">
            {data.map((item, idx) => {
              const percentage = (item.value / maxVal) * 100;
              const isHovered = hoveredIdx === idx;
              const segmentColor = colorsPalette[idx % colorsPalette.length];

              return (
                <div
                  key={idx}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={handleSvgMouseLeave}
                  className={`space-y-1.5 transition-all p-1.5 rounded-xl border ${isHovered ? 'bg-white/5 border-white/5 shadow-inner' : 'bg-transparent border-transparent'}`}
                >
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="text-slate-300 truncate">{item.label}</span>
                    <span className="text-white font-mono bg-black/20 px-2 py-0.5 rounded border border-white/5">
                      {item.value} <span className="text-[10px] text-slate-500">({Math.round((item.value / totalVal) * 100)}%)</span>
                    </span>
                  </div>
                  <div className="h-2 w-full bg-slate-900 rounded-full overflow-hidden border border-slate-800/60 p-0.5">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${percentage}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                      className="h-full rounded-full"
                      style={{ backgroundColor: segmentColor }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* FLOATING TEXT TOOLTIP OVERLAY */}
        {hoveredIdx !== null && tooltipPos && (chartType === 'line' || chartType === 'bar') && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 5 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="absolute bg-slate-900/95 border border-white/10 p-2.5 rounded-xl shadow-2xl z-[120] font-sans pointer-events-none text-left backdrop-blur-md"
            style={{
              left: `${tooltipPos.x + 12}px`,
              top: `${tooltipPos.y - 45}px`,
            }}
          >
            <p className="text-[9px] font-black uppercase tracking-wider text-slate-400">
              {data[hoveredIdx].label}
            </p>
            <div className="flex items-baseline gap-2 mt-0.5">
              <span className="text-xs font-mono font-black text-white">
                {data[hoveredIdx].value}
              </span>
              <span className="text-[10px] font-bold text-slate-400">
                ({Math.round((data[hoveredIdx].value / totalVal) * 100)}%)
              </span>
            </div>
          </motion.div>
        )}

      </div>
    </div>
  );
};

/* ==========================================================================
   10. BADGES (Pills with matching glowing rings)
   ========================================================================== */

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'success' | 'warning' | 'error' | 'info' | 'primary' | 'muted';
}

export const Badge = ({ children, variant = "primary" }: BadgeProps) => {
  const getBadgeColors = () => {
    switch (variant) {
      case 'success':
        return "bg-emerald-950/30 border border-emerald-500/20 text-emerald-400";
      case 'warning':
        return "bg-amber-950/30 border border-amber-500/20 text-amber-400";
      case 'error':
        return "bg-rose-950/30 border border-rose-500/20 text-rose-400";
      case 'info':
        return "bg-sky-950/30 border border-sky-500/20 text-sky-400";
      case 'muted':
        return "bg-slate-800/40 border border-slate-700/20 text-slate-400";
      case 'primary':
      default:
        return "bg-[var(--accent-glow)] border border-[var(--primary-color)]/20 text-white";
    }
  };

  return (
    <span className={`inline-flex items-center justify-center font-sans px-2.5 py-1 text-[10px] font-black uppercase tracking-wider rounded-full ${getBadgeColors()}`}>
      {children}
    </span>
  );
};

/* ==========================================================================
   11. ALERTS (Inline status message panels)
   ========================================================================== */

interface AlertProps {
  type?: 'success' | 'warning' | 'error' | 'info';
  title?: string;
  children: React.ReactNode;
  onClose?: () => void;
}

export const Alert = ({
  type = "info",
  title,
  children,
  onClose
}: AlertProps) => {
  const config = {
    success: {
      bg: "bg-emerald-950/35 border-emerald-500/20",
      text: "text-emerald-300",
      icon: CheckCircle2,
      iconColor: "text-emerald-400"
    },
    warning: {
      bg: "bg-amber-950/35 border-amber-500/20",
      text: "text-amber-300",
      icon: AlertTriangle,
      iconColor: "text-amber-400"
    },
    error: {
      bg: "bg-rose-950/35 border-rose-500/20",
      text: "text-rose-300",
      icon: AlertCircle,
      iconColor: "text-rose-400"
    },
    info: {
      bg: "bg-sky-950/35 border-sky-500/20",
      text: "text-sky-300",
      icon: Info,
      iconColor: "text-sky-400"
    }
  }[type];

  const Icon = config.icon;

  return (
    <div className={`w-full flex items-start gap-3.5 p-4 rounded-2xl border ${config.bg} ${config.text} text-left font-sans text-xs sm:text-sm`}>
      <Icon className={`h-5 w-5 shrink-0 ${config.iconColor}`} />
      <div className="flex-1 space-y-1">
        {title && <p className="font-black text-white uppercase tracking-wider text-xs">{title}</p>}
        <div className="font-semibold leading-relaxed">{children}</div>
      </div>
      {onClose && (
        <button 
          onClick={onClose} 
          className="p-1 rounded-lg hover:bg-white/5 text-slate-400 hover:text-white transition-all cursor-pointer"
          title="Dismiss Alert"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
};

/* ==========================================================================
   12. TOOLTIPS (Micro layout informative popovers)
   ========================================================================== */

interface TooltipProps {
  content: string;
  children: React.ReactNode;
  position?: 'top' | 'bottom' | 'left' | 'right';
}

export const Tooltip = ({
  content,
  children,
  position = 'top'
}: TooltipProps) => {
  const [visible, setVisible] = useState(false);

  const posClasses = {
    top: "bottom-full left-1/2 -translate-x-1/2 mb-2.5",
    bottom: "top-full left-1/2 -translate-x-1/2 mt-2.5",
    left: "right-full top-1/2 -translate-y-1/2 mr-2.5",
    right: "left-full top-1/2 -translate-y-1/2 ml-2.5"
  };

  return (
    <div 
      className="relative inline-block"
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
      onFocus={() => setVisible(true)}
      onBlur={() => setVisible(false)}
    >
      {children}
      <AnimatePresence>
        {visible && (
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            className={`absolute z-[200] px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-[10px] font-bold uppercase tracking-widest text-slate-200 shadow-2xl pointer-events-none whitespace-nowrap ${posClasses[position]}`}
          >
            {content}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

/* ==========================================================================
   13. TABS (Clean slide-underlined and segmented capsules)
   ========================================================================== */

interface TabItem {
  id: string;
  label: string;
  icon?: React.ComponentType<{ className?: string }>;
}

interface TabsProps {
  items: TabItem[];
  activeId: string;
  onChange: (id: string) => void;
  variant?: 'underline' | 'pill';
}

export const Tabs = ({
  items,
  activeId,
  onChange,
  variant = 'underline'
}: TabsProps) => {
  return (
    <div className={`flex items-center gap-1.5 p-1 ${variant === 'pill' ? 'bg-slate-950/65 border border-slate-900 p-1.5 rounded-2xl shadow-inner' : 'border-b border-slate-800/60 pb-px'}`}>
      {items.map((tab) => {
        const isActive = tab.id === activeId;
        const Icon = tab.icon;
        
        return (
          <button
            key={tab.id}
            onClick={() => onChange(tab.id)}
            className={`relative flex items-center gap-2 px-4 py-2.5 text-xs font-bold uppercase tracking-wider rounded-xl transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-[var(--primary-color)] ${
              variant === 'pill' 
                ? isActive ? 'text-white bg-[var(--primary-color)] shadow-md' : 'text-slate-400 hover:text-white hover:bg-white/5'
                : isActive ? 'text-white bg-white/5' : 'text-slate-400 hover:text-white hover:bg-white/[0.02]'
            }`}
          >
            {Icon && <Icon className="h-4 w-4" />}
            <span className="relative z-10">{tab.label}</span>
            {variant === 'underline' && isActive && (
              <motion.span
                layoutId="tabs-active-bar"
                className="absolute bottom-0 left-2 right-2 h-[3px] bg-[var(--primary-color)] rounded-full shadow-[0_0_8px_var(--primary-color)]"
              />
            )}
          </button>
        );
      })}
    </div>
  );
};

/* ==========================================================================
   14. PAGINATION (Modern slider capsule controls)
   ========================================================================== */

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export const Pagination = ({
  currentPage,
  totalPages,
  onPageChange
}: PaginationProps) => {
  const getPageNumbers = () => {
    const pages = [];
    for (let i = 1; i <= totalPages; i++) {
      pages.push(i);
    }
    return pages;
  };

  return (
    <div className="flex items-center justify-center gap-1.5 font-sans">
      <Button
        variant="secondary"
        size="sm"
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
        iconLeft={<ChevronLeft className="h-4 w-4" />}
        className="!p-2.5"
      />
      {getPageNumbers().map((num) => {
        const isActive = num === currentPage;
        return (
          <button
            key={num}
            onClick={() => onPageChange(num)}
            className={`h-9 w-9 flex items-center justify-center text-xs font-extrabold rounded-xl border transition-all cursor-pointer ${
              isActive 
                ? 'bg-[var(--primary-color)] border-[var(--primary-color)] text-white shadow-md' 
                : 'bg-slate-900/50 border-slate-800/80 text-slate-400 hover:text-white hover:border-slate-700'
            }`}
          >
            {num}
          </button>
        );
      })}
      <Button
        variant="secondary"
        size="sm"
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
        iconLeft={<ChevronRight className="h-4 w-4" />}
        className="!p-2.5"
      />
    </div>
  );
};

/* ==========================================================================
   15. BREADCRUMBS (Prism structural paths)
   ========================================================================== */

interface BreadcrumbItem {
  label: string;
  onClick?: () => void;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

export const Breadcrumbs = ({ items }: BreadcrumbsProps) => {
  return (
    <nav className="flex items-center gap-2 py-2 text-left font-sans text-xs font-semibold uppercase tracking-wider text-slate-400">
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <React.Fragment key={idx}>
            {idx > 0 && <span className="text-slate-600">/</span>}
            {isLast ? (
              <span className="text-white font-extrabold select-none">{item.label}</span>
            ) : (
              <button
                type="button"
                onClick={item.onClick}
                className="hover:text-white transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
};

/* ==========================================================================
   16. SEARCH (Integrated text capsule with quick clears)
   ========================================================================== */

interface SearchProps {
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  onClear?: () => void;
}

export const Search = ({
  value,
  onChange,
  placeholder = "Search records...",
  onClear
}: SearchProps) => {
  return (
    <div className="relative flex items-center w-full max-w-md font-sans">
      <SearchIcon className="absolute left-3.5 h-4.5 w-4.5 text-slate-400 pointer-events-none" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={`w-full bg-slate-900/55 backdrop-blur-sm text-slate-100 text-sm ${RADIUS_FULL} pl-11 pr-11 py-2.5 border border-slate-800/80 hover:border-slate-700/80 focus:border-[var(--primary-color)] focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)]/25 placeholder-slate-500 font-medium transition-all duration-300`}
      />
      {value && (
        <button
          type="button"
          onClick={() => {
            onChange('');
            onClear?.();
          }}
          className="absolute right-3.5 p-1 rounded-full hover:bg-white/10 text-slate-400 hover:text-white transition-all cursor-pointer"
          title="Clear Search"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      )}
    </div>
  );
};
