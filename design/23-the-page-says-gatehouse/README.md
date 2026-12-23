# The name bar: the approved drawing

The owner said yes to this drawing on 2026-12-23. It is the spec for
[brief 23](../../corpus/briefs/done/23-the-page-says-gatehouse.md). Nobody edits these files; they record what was approved.

| Path | What it is |
| --- | --- |
| `bar.css` | The styles laid over the page of that day to draw it. It shows sizes, tokens and offsets. The build writes its own, without `!important` |
| `shots/<look>-light-1280-top.webp` | The top of the page at 1280 x 800, light |
| `shots/<look>-light-1280-scrolled.webp` | Scrolled, with the section row stuck under the bar |
| `shots/<look>-dark-390-scrolled.webp` | The phone, dark, with the section links stuck under the slim bar |

The drawn element is `<p class="nb"><span>Gatehouse</span></p>`, before the header.

## Contrast of the name on its tag

| Look | Light | Dark |
| --- | --- | --- |
| Profile | 5.26 | 8.73 |
| Terminal | 17.12 | 10.98 |
| Ninety-six | 15.09 | 6.97 |

Measured on the drawing. The build measures them again.
