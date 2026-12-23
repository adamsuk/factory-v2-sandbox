# formatDuration

`formatDuration(seconds)` turns a number of seconds into readable text. It has
no dependencies.

```js
import { formatDuration } from './duration.mjs'; // path from the repo root

formatDuration(75); // '1m 15s'
```

## Examples

| Seconds | Result |
| --- | --- |
| `0` | `0s` |
| `75` | `1m 15s` |
| `3600` | `1h` |
| `86401` | `1d 1s` |
| `90061` | `1d 1h 1m 1s` |

## Rules

- Units that are zero are left out, except that `0` gives `0s`.
- Days are the largest unit, so ten days is `10d`.
- Any fraction of a second is dropped.
- Negative or non-finite input (`-1`, `NaN`, `Infinity`) throws a `RangeError`.
