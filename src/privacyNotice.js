// The day the notice goes live. The current policy promises 30 days' notice of
// material changes, so the effective date is worked out from this one.
const POSTED = '2026-12-27'
const NOTICE_DAYS = 30

const effective = new Date(`${POSTED}T00:00:00Z`)
effective.setUTCDate(effective.getUTCDate() + NOTICE_DAYS)

const format = (date) =>
  date.toLocaleDateString('en-US', { dateStyle: 'long', timeZone: 'UTC' })

export const postedDate = format(new Date(`${POSTED}T00:00:00Z`))
export const effectiveDate = format(effective)

/** False once the new policy applies, which takes the banner down. */
export const isPending = () => Date.now() < effective.getTime()
