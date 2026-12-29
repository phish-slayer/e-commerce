import { X } from 'lucide-react';
import { useLayoutEffect, useRef, type ReactNode } from 'react';

interface DialogProps {
  title: string;
  /** "side" slides in from the right and fills the height */
  place?: 'centre' | 'side';
  onClose: () => void;
  children: ReactNode;
}

const places = {
  centre: 'm-auto w-[min(56rem,calc(100vw-2rem))] max-h-[calc(100dvh-2rem)] rounded-3xl',
  side: 'ml-auto h-dvh max-h-none w-[min(30rem,100vw)] max-w-none [--arrive-from:translateX(60px)]',
};

// The browser's own dialog keeps the focus inside, closes on Escape and gives the focus back
export function Dialog({ title, place = 'centre', onClose, children }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);

  // A layout effect, because the dialog has to close before it leaves the page to give the focus back
  useLayoutEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-label={title}
      className={`overflow-y-auto bg-white ${places[place]}`}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      // A click on the dialog itself, not on something in it, is a click on the backdrop
      onMouseDown={(event) => event.target === event.currentTarget && onClose()}
    >
      <div className="relative min-h-full">
        <button
          type="button"
          aria-label="Close"
          onClick={onClose}
          className="absolute right-4 top-4 z-10 rounded-full p-2 hover:bg-petal"
        >
          <X aria-hidden />
        </button>
        {children}
      </div>
    </dialog>
  );
}
