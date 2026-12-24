'use client';

import dynamic from 'next/dynamic';
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { buildPrendreRdvHref } from '@/lib/prendre-rdv-href';

const BookingModal = dynamic(
  () => import('@/components/booking/BookingModal').then((mod) => ({ default: mod.BookingModal })),
  { ssr: false },
);

type BookingModalContextValue = {
  nativeReady: boolean;
  openBooking: (opts?: { src?: string; startAt?: string }) => void;
};

const BookingModalContext = createContext<BookingModalContextValue | null>(null);

export function BookingModalProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [src, setSrc] = useState('modal');
  const [startAt, setStartAt] = useState<string | undefined>();
  const [nativeReady, setNativeReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch('/api/booking/ready')
      .then((r) => r.json())
      .then((json: { nativeReady?: boolean }) => {
        if (!cancelled) setNativeReady(Boolean(json.nativeReady));
      })
      .catch(() => {
        if (!cancelled) setNativeReady(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const openBooking = useCallback(
    (opts?: { src?: string; startAt?: string }) => {
      const trackingSrc = opts?.src?.trim() || 'modal';
      if (!nativeReady) {
        window.location.assign(buildPrendreRdvHref(trackingSrc));
        return;
      }
      setSrc(trackingSrc);
      setStartAt(opts?.startAt);
      setOpen(true);
    },
    [nativeReady],
  );

  const value = useMemo(() => ({ openBooking, nativeReady }), [openBooking, nativeReady]);

  return (
    <BookingModalContext.Provider value={value}>
      {children}
      {open ? (
        <BookingModal open={open} src={src} presetStartAt={startAt} onClose={() => setOpen(false)} />
      ) : null}
    </BookingModalContext.Provider>
  );
}

export function useBookingModal(): BookingModalContextValue | null {
  return useContext(BookingModalContext);
}
