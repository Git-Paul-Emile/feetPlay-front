import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { AlertCircle, AlertTriangle, CheckCircle } from 'lucide-react';

/**
 * Remplace les fenêtres natives du navigateur (confirm / alert) par une interface intégrée au design.
 *
 *   const { confirm, notify } = useFeedback();
 *   if (!(await confirm({ title: 'Supprimer ?', message: '…', confirmLabel: 'Supprimer', tone: 'danger' }))) return;
 *   notify('Impossible de supprimer.', 'error');
 */

type Tone = 'danger' | 'default';

export interface ConfirmOptions {
  title: string;
  message?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  /** « danger » : action destructrice (bouton rouge, focus sur Annuler). */
  tone?: Tone;
}

type NotifyType = 'success' | 'error' | 'info';

interface ToastItem {
  id: number;
  message: string;
  type: NotifyType;
}

interface FeedbackContextType {
  confirm: (options: ConfirmOptions) => Promise<boolean>;
  notify: (message: string, type?: NotifyType) => void;
}

const FeedbackContext = createContext<FeedbackContextType | null>(null);

const TOAST_DURATION_MS = 5000;

export function FeedbackProvider({ children }: { children: ReactNode }) {
  const [dialog, setDialog] = useState<ConfirmOptions | null>(null);
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const resolver = useRef<((value: boolean) => void) | null>(null);
  const nextToastId = useRef(1);
  const cancelRef = useRef<HTMLButtonElement>(null);
  const confirmRef = useRef<HTMLButtonElement>(null);

  const confirm = useCallback((options: ConfirmOptions) => {
    // Une confirmation déjà ouverte est annulée avant d'en ouvrir une autre.
    resolver.current?.(false);
    return new Promise<boolean>((resolve) => {
      resolver.current = resolve;
      setDialog(options);
    });
  }, []);

  const close = useCallback((result: boolean) => {
    resolver.current?.(result);
    resolver.current = null;
    setDialog(null);
  }, []);

  const notify = useCallback((message: string, type: NotifyType = 'info') => {
    const id = nextToastId.current++;
    setToasts((current) => [...current, { id, message, type }]);
    window.setTimeout(() => setToasts((current) => current.filter((t) => t.id !== id)), TOAST_DURATION_MS);
  }, []);

  // Échap annule ; le focus démarre sur « Annuler » pour une action destructrice (évite le « Entrée » accidentel).
  useEffect(() => {
    if (!dialog) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    (dialog.tone === 'danger' ? cancelRef : confirmRef).current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      previouslyFocused?.focus?.();
    };
  }, [dialog, close]);

  const value = useMemo(() => ({ confirm, notify }), [confirm, notify]);
  const isDanger = dialog?.tone === 'danger';

  return (
    <FeedbackContext.Provider value={value}>
      {children}

      <AnimatePresence>
        {dialog && (
          <motion.div
            key="feedback-confirm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] flex items-center justify-center bg-black/70 p-4"
            onClick={() => close(false)}
          >
            <motion.div
              role="alertdialog"
              aria-modal="true"
              aria-labelledby="feedback-title"
              aria-describedby={dialog.message ? 'feedback-message' : undefined}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-sm rounded-[16px] border border-white/10 bg-[#111] p-6"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="mb-3 flex items-center gap-3">
                {isDanger && <AlertTriangle className="h-6 w-6 flex-shrink-0 text-[#DE0035]" />}
                <h3 id="feedback-title" className="font-['DM_Sans',sans-serif] text-lg font-bold text-white">
                  {dialog.title}
                </h3>
              </div>
              {dialog.message && (
                <p id="feedback-message" className="mb-6 text-sm text-white/60">
                  {dialog.message}
                </p>
              )}
              <div className="flex gap-3">
                <button
                  ref={cancelRef}
                  type="button"
                  onClick={() => close(false)}
                  className="flex-1 rounded-lg bg-white/5 py-2.5 text-white transition-colors hover:bg-white/10"
                >
                  {dialog.cancelLabel ?? 'Annuler'}
                </button>
                <button
                  ref={confirmRef}
                  type="button"
                  onClick={() => close(true)}
                  className={`flex-1 rounded-lg py-2.5 font-semibold transition-colors ${
                    isDanger
                      ? 'bg-[#DE0035] text-white hover:bg-[#DE0035]/90'
                      : 'bg-[#cdff71] text-black hover:bg-[#cdff71]/90'
                  }`}
                >
                  {dialog.confirmLabel ?? 'Confirmer'}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div
        className="pointer-events-none fixed right-4 top-4 z-[210] flex w-full max-w-sm flex-col gap-2"
        aria-live="polite"
      >
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              role={toast.type === 'error' ? 'alert' : 'status'}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className={`pointer-events-auto flex items-center gap-2 rounded-lg px-4 py-3 text-sm backdrop-blur ${
                toast.type === 'success'
                  ? 'border border-green-500/30 bg-green-500/10 text-green-400'
                  : toast.type === 'error'
                    ? 'border border-[#DE0035]/30 bg-[#DE0035]/10 text-white'
                    : 'border border-white/10 bg-[#111] text-white'
              }`}
            >
              {toast.type === 'success' ? (
                <CheckCircle className="h-4 w-4 flex-shrink-0" />
              ) : (
                <AlertCircle className="h-4 w-4 flex-shrink-0" />
              )}
              {toast.message}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </FeedbackContext.Provider>
  );
}

export function useFeedback(): FeedbackContextType {
  const context = useContext(FeedbackContext);
  if (!context) throw new Error('useFeedback must be used within FeedbackProvider');
  return context;
}
