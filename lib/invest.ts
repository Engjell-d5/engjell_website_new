/**
 * Closing date for the first batch of applications. Stated as a fixed date
 * rather than computed against today, because the page is statically built:
 * a date check here would freeze at build time. After the date the copy stays
 * true, since late applications are read and roll into the next batch. Update
 * or remove this when the second batch gets its own date.
 */
export const FIRST_BATCH_DEADLINE = '31 January 2027';
