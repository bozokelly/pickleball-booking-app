export async function publicLookup<T>(id: string, load: () => Promise<T | null>) {
  if (!/^[\da-f]{8}-(?:[\da-f]{4}-){3}[\da-f]{12}$/i.test(id)) {
    return { data: null, retry: false };
  }
  try {
    return { data: await load(), retry: false };
  } catch {
    return { data: null, retry: true };
  }
}

export function venueTime(instant: string, zone: string | null) {
  if (!zone || !/(?:Z|[+-]\d\d:\d\d)$/i.test(instant)) return null;
  try {
    return new Intl.DateTimeFormat('en-AU', {
      timeZone: zone, timeZoneName: 'short', weekday: 'short', day: 'numeric',
      month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit',
    }).format(new Date(instant));
  } catch {
    return null;
  }
}

export function availableSpots(value: unknown) {
  return typeof value === 'number' && Number.isSafeInteger(value) && value >= 0 ? value : null;
}
