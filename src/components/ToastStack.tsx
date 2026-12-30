import { CheckCircle2, Info, Sparkles, X } from 'lucide-react';

export type ToastVariant = 'info' | 'success' | 'prism';

export interface GlassToastItem {
  id: string;
  title: string;
  description: string;
  variant: ToastVariant;
}

interface ToastStackProps {
  toasts: GlassToastItem[];
  onDismiss: (id: string) => void;
}

export function ToastStack({ toasts, onDismiss }: ToastStackProps) {
  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      aria-label="Notifications"
      className="pointer-events-none fixed right-3 bottom-3 z-[70] flex w-[calc(100%-1.5rem)] max-w-xs sm:right-6 sm:bottom-6 sm:max-w-sm flex-col gap-2"
    >
      {toasts.map((toast) => {
        const Icon =
          toast.variant === 'success'
            ? CheckCircle2
            : toast.variant === 'prism'
              ? Sparkles
              : Info;

        return (
          <div
            key={toast.id}
            role="status"
            className="b2-toast b2-glass-obsidian b2-reactive b2-toast-enter pointer-events-auto"
          >
            <Icon
              className={`h-4 w-4 shrink-0 ${
                toast.variant === 'prism' ? 'text-[#C2ADFF]' : 'text-[#6CE8FF]'
              }`}
              aria-hidden="true"
            />
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs sm:text-sm font-medium text-white">{toast.title}</p>
              <p className="mt-0.5 line-clamp-2 text-[11px] sm:text-xs text-[#A3B0C6]">
                {toast.description}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onDismiss(toast.id)}
              aria-label={`Dismiss ${toast.title}`}
              className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-[#8D9CB5] transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-[#6CE8FF]"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>

            {/* Silky countdown progress hairline */}
            <span
              aria-hidden="true"
              className="b2-toast-progress pointer-events-none absolute right-0 bottom-0 left-0 h-[2px] bg-gradient-to-r from-[#6CE8FF] via-[#A78BFA] to-[#FFC98B] opacity-75"
            />
          </div>
        );
      })}
    </div>
  );
}
