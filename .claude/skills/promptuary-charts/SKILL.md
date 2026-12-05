---
name: promptuary-charts
description: Build charts, dashboards, KPI tiles and data visualisations in Promptuary apps and sites with Apache ECharts and the Promptuary ECharts theme (light and dark). Use for any chart, graph, plot, stat tile, sparkline, heatmap, analytics view or newsletter stats page in the Promptuary family.
---

# Promptuary charts (Apache ECharts)

Theme file: `brand/tokens/echarts-theme.js` in the Promptuary root. Copy it into the app (`src/lib/echarts-theme.js`). Library guide: `docs/UI-LIBRARIES.md` → ECharts.

## Setup

```bash
npm i echarts
```

```js
// src/lib/charts.js: modular import keeps the bundle small; lazy-load this module
import * as echarts from 'echarts/core'
import { LineChart, BarChart, PieChart, HeatmapChart } from 'echarts/charts'
import { GridComponent, TooltipComponent, LegendComponent, TitleComponent, DatasetComponent, AriaComponent, VisualMapComponent, DataZoomComponent } from 'echarts/components'
import { SVGRenderer, CanvasRenderer } from 'echarts/renderers'
import { registerPromptuaryThemes } from './echarts-theme'
echarts.use([LineChart, BarChart, PieChart, HeatmapChart, GridComponent, TooltipComponent, LegendComponent, TitleComponent, DatasetComponent, AriaComponent, VisualMapComponent, DataZoomComponent, SVGRenderer, CanvasRenderer])
registerPromptuaryThemes(echarts)
export { echarts }
```

```jsx
// useECharts: init, resize, re-theme, dispose
import { useEffect, useRef } from 'react'
import { echarts } from '@/lib/charts'
import { baseOption } from '@/lib/echarts-theme'

export function useECharts(option, { dark, renderer = 'svg' } = {}) {
  const ref = useRef(null)
  const chart = useRef(null)
  useEffect(() => {
    chart.current = echarts.init(ref.current, dark ? 'promptuary-dark' : 'promptuary', { renderer })
    const ro = new ResizeObserver(() => chart.current?.resize())
    ro.observe(ref.current)
    return () => { ro.disconnect(); chart.current?.dispose(); chart.current = null }
  }, [dark, renderer])
  useEffect(() => { chart.current?.setOption({ ...baseOption(), ...option }, { notMerge: true }) }, [option, dark])
  return ref
}
// <div ref={useECharts(option, { dark })} role="img" aria-label="Weekly words written, up 12%" style={{ height: 280 }} />
```

Watch theme changes: observe the `<html>` class with a `MutationObserver` or the app's theme context, and pass `dark`.

## Design rules

- **Colour by meaning, not decoration.** One series uses the app's facet colour. Several series use the theme's categorical order (violet, teal, magenta, amber, coral). **At most 5 series**; group the rest into "Other" in `--text-4` grey.
- Sequential data (heatmaps) uses `SEQUENTIAL`. Above/below a target uses `DIVERGING` (teal = good, coral = bad).
- **Choose the simplest form:** a line for change over time, a bar for comparing categories (sorted), a stacked bar or treemap for parts of a whole (a donut only for 2–4 parts), a calendar heatmap for activity, a sankey for flows, a gauge or progress bar only for a single value against a known maximum.
- Every chart has a **title stating the takeaway** ("Focus time up 18% this week"), a unit in the axis or tooltip, and no 3D, no shadows and no gradients on bars.
- Numbers use tabular figures. Format with `Intl.NumberFormat` (compact for axis labels).
- `aria: { enabled: true }` plus an `aria-label` summary on the container. Key dashboards offer "View as table".
- `svg` renderer for under about 1k points; `canvas` beyond that. Turn on `dataZoom` for long time series.
- Animation comes from `baseOption()`, which is off under reduced motion.

## KPI tiles

`bg-surface border border-line rounded-card p-5`. Label: 12px UPPERCASE in `--text-3`. Value: Inter Display 32px with tabular numerals, animated with `countUp` from `motion.js`. Delta: a pill in `--success-soft` / `--danger-soft` with an arrow icon. Optional sparkline (an ECharts line with no axes, 40px tall, in the facet colour). Kokonut **Metric Card** is a good base, restyled to tokens.

## Data honesty

- Value axes start at zero for bars.
- Don't truncate axes to exaggerate change.
- State where the data comes from and its period under the chart, in `--text-3`.
- Show empty states (the shared `EmptyState` component) rather than an empty chart.

## Pair with

`dataviz` (chart-form and colour method; keep the Promptuary palette) and `vercel-react-best-practices` (lazy-load the chart module). Promptuary rules win on any conflict (see `docs/SKILLS.md`).
