---
title: The name gets smaller when text is made larger
created: 2026-12-24
status: promoted
---

Promoted on 2026-12-24 to [task 29](../briefs/blocked/29-larger-text-never-makes-the-name-smaller.md) (waits for its
drawing).

Seen by the builder of [task 26](../briefs/done/26-the-wordmark-stays-clear-of-the-buttons-on-a-narrow-phone.md) and
left as that task was written.

At 390 px, in the Ninety-six look, the wordmark is 40 px high at the normal text size, 26 px at 130%, 30 px at 150% and
40 px again at 200%. A person who makes text larger gets a smaller name. Nothing overlaps and no button is cut, so task
26's Acceptance holds.

**Why:** the middle term of `--text-wordmark` in `web/src/styles/index.css` is `26vw - 3.8rem`. The `rem` part grows
with the text size, so the result shrinks until the floor of `1.25rem` takes over.

**To decide when it is picked up:** whether the name may grow with the text and wrap the buttons under it sooner, or
stays as it is. A change in how the header looks is drawn first.

**Not tried by tasks 25 to 27:** task 25's keyboard walk was not run again after the format change in its commit; no
real phone.
