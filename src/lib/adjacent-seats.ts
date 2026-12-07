export interface SeatPosition {
  id: string;
  group: string;
  row: string;
  x: number;
  width: number;
  unavailable: boolean;
}

export function findAdjacentSeats(
  seats: SeatPosition[],
  quantity: number,
  selected: string[] = [],
): SeatPosition[] | undefined {
  if (!Number.isInteger(quantity) || quantity < 1) return;
  const rows = new Map<string, SeatPosition[]>();
  for (const seat of seats) {
    const key = `${seat.group}:${seat.row}`;
    const row = rows.get(key) || [];
    row.push(seat);
    rows.set(key, row);
  }
  let best: SeatPosition[] | undefined;
  let bestOverlap = -1;
  for (const row of rows.values()) {
    row.sort((a, b) => a.x - b.x);
    for (let start = 0; start <= row.length - quantity; start++) {
      const group = row.slice(start, start + quantity);
      const adjacent = group.every((seat, index) => {
        if (seat.unavailable) return false;
        if (index === 0) return true;
        const previous = group[index - 1];
        const distance = seat.x - previous.x;
        // The source map uses 28px seats on a 54px pitch; larger gaps separate blocks.
        return distance > 0 && distance <= Math.max(previous.width, seat.width) * 2;
      });
      if (!adjacent) continue;
      const overlap = group.filter((seat) => selected.includes(seat.id)).length;
      if (overlap > bestOverlap) {
        best = group;
        bestOverlap = overlap;
      }
    }
  }
  return best;
}
