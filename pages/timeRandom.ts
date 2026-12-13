/**
 * Small seeded pseudo-random number generator (mulberry32).
 * By default it is seeded from the current time, so each instance
 * produces a different sequence; pass a seed to get a repeatable one.
 */
export class TimeRandom {
    private state: number;

    constructor(seed: number = Date.now()) {
        this.state = seed >>> 0;
    }

    /** Returns a float in [0, 1). */
    next(): number {
        this.state = (this.state + 0x6d2b79f5) >>> 0;
        let t = this.state;
        t = Math.imul(t ^ (t >>> 15), t | 1);
        t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    }

    /** Returns an integer in [min, max], inclusive. */
    int(min: number, max: number): number {
        return Math.floor(this.next() * (max - min + 1)) + min;
    }

}

/**
 * Rolls a die `rolls` times and returns how often each face came up,
 * as a comma-separated string (e.g. "10012,9988,10021,9979,10003,9997").
 */
export function getDiceDistribution({ rolls = 60000, sides = 6 }: { rolls?: number; sides?: number; } = {}): string {
    const rng = new TimeRandom();                  // seeded from the current time
    const counts: number[] = new Array(sides).fill(0);

    for (let i = 0; i < rolls; i++) {
        counts[rng.int(1, sides) - 1]++;           // roll 1–6 and count it
    }

    return counts.join(",");
}

/**
 * Builds a random numeric employee ID by rolling a 10-sided die (0–9) once per digit.
 * OrangeHRM allows Employee Id up to 10 characters.
 */
export function randomEmployeeId(length = 6, rng = new TimeRandom()): string {
    let id = "";
    for (let i = 0; i < length; i++) {
        id += rng.int(0, 9);
    }
    return id;
}

