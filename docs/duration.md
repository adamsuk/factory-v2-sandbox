# formatDuration

`formatDuration(seconds)` turns a whole number of seconds into a short string. It has no dependencies.

Units are days (`d`), hours (`h`), minutes (`m`), and seconds (`s`). A unit that is zero is left out. Zero seconds is `0s`. The largest unit is days, so longer spans stay in days (for example `8d`).

The argument must be a finite integer greater than or equal to zero. Negative numbers, fractional seconds, and non-finite values such as `NaN` and `Infinity` throw a `RangeError`.

```js
import { formatDuration } from './duration.mjs';

formatDuration(75);    // "1m 15s"
formatDuration(90061); // "1d 1h 1m 1s"
```

## Examples

| Seconds | Result |
| --- | --- |
| 0 | 0s |
| 1 | 1s |
| 75 | 1m 15s |
| 3600 | 1h |
| 3601 | 1h 1s |
| 3661 | 1h 1m 1s |
| 86400 | 1d |
| 86461 | 1d 1m 1s |
| 90061 | 1d 1h 1m 1s |
| 183845 | 2d 3h 4m 5s |
