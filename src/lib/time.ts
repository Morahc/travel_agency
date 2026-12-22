import { useSyncExternalStore } from 'react';

// One shared clock for every local-time readout, ticking on the minute.
let now = new Date();
const listeners = new Set<() => void>();
let timer: ReturnType<typeof setTimeout> | undefined;

function tick() {
  now = new Date();
  listeners.forEach((listener) => listener());
  timer = setTimeout(tick, 60_000 - (now.getTime() % 60_000));
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (listeners.size === 1) tick();
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) clearTimeout(timer);
  };
}

export function useNow() {
  return useSyncExternalStore(subscribe, () => now);
}

const timeFormatters = new Map<string, Intl.DateTimeFormat>();

export function formatLocalTime(timeZone: string, date: Date) {
  let formatter = timeFormatters.get(timeZone);
  if (!formatter) {
    formatter = new Intl.DateTimeFormat('en-GB', { timeZone, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
    timeFormatters.set(timeZone, formatter);
  }
  return formatter.format(date);
}

function utcOffsetMinutes(timeZone: string, date: Date) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone,
    hourCycle: 'h23',
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
    hour: 'numeric',
    minute: 'numeric',
  }).formatToParts(date);
  const part = (type: Intl.DateTimeFormatPartTypes) => Number(parts.find((p) => p.type === type)?.value);
  const wallClock = Date.UTC(part('year'), part('month') - 1, part('day'), part('hour'), part('minute'));
  return Math.round((wallClock - date.getTime()) / 60_000 / 30) * 30;
}

/** "8 hours ahead of London", "5 hours behind London" or "Same time as London". */
export function differenceFromLondon(timeZone: string, date: Date) {
  const minutes = utcOffsetMinutes(timeZone, date) - utcOffsetMinutes('Europe/London', date);
  if (minutes === 0) return 'Same time as London';
  const hours = Math.abs(minutes) / 60;
  const amount = Number.isInteger(hours) ? `${hours}` : hours.toFixed(1);
  return `${amount} ${hours === 1 ? 'hour' : 'hours'} ${minutes > 0 ? 'ahead of' : 'behind'} London`;
}
