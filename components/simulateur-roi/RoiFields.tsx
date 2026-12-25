'use client';

import { useId } from 'react';
import { parseNombreFr } from '@/lib/simulateur-roi/parse';

type NumberFieldProps = {
  label: string;
  unit: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  hint?: string;
  error?: string;
  slider?: boolean;
};

export function RoiNumberField({
  label,
  unit,
  value,
  onChange,
  min = 0,
  max,
  step = 1,
  hint,
  error,
  slider = false,
}: NumberFieldProps) {
  const id = useId();
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;

  return (
    <div className="min-w-0">
      <label htmlFor={id} className="block text-sm font-semibold text-[#0b1f4d]">
        {label}
        <span className="ml-1 font-normal text-[#64748b]">({unit})</span>
      </label>
      <div className="mt-1 flex items-center gap-3">
        {slider && max != null ? (
          <input
            type="range"
            min={min}
            max={max}
            step={step}
            value={Number.isFinite(value) ? value : min}
            onChange={(event) => onChange(Number(event.target.value))}
            className="h-2 w-full min-w-0 accent-[#377CF3]"
            aria-label={`${label} — curseur`}
          />
        ) : null}
        <input
          id={id}
          type="text"
          inputMode="decimal"
          value={Number.isFinite(value) ? String(value).replace('.', ',') : ''}
          onChange={(event) => {
            const parsed = parseNombreFr(event.target.value);
            if (parsed == null) {
              if (event.target.value.trim() === '') onChange(min);
              return;
            }
            onChange(Math.max(min, parsed));
          }}
          aria-describedby={[hintId, errorId].filter(Boolean).join(' ') || undefined}
          aria-invalid={error ? true : undefined}
          className="min-h-11 w-full rounded-lg border border-[#d7e5f7] bg-white px-3 text-sm text-[#0b1f4d] outline-none focus-visible:ring-2 focus-visible:ring-[#377CF3]"
        />
      </div>
      {hint ? (
        <p id={hintId} className="mt-1 text-xs leading-relaxed text-[#64748b]">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={errorId} role="alert" className="mt-1 text-xs text-[#b42318]">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function RoiEuroField({
  label,
  centimes,
  onChange,
  hint,
}: {
  label: string;
  centimes: number;
  onChange: (centimes: number) => void;
  hint?: string;
}) {
  return (
    <RoiNumberField
      label={label}
      unit="€"
      value={centimes / 100}
      onChange={(euros) => onChange(Math.round(euros * 100))}
      min={0}
      step={1}
      hint={hint}
      error={centimes < 0 ? 'Un coût ne peut pas être négatif.' : undefined}
    />
  );
}
