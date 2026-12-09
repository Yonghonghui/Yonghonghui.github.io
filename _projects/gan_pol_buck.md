---
layout: page
title: 12 V → 1 V, 100 A Point-of-Load Converter (3-Phase Interleaved GaN Buck)
description: 3-phase interleaved synchronous GaN buck at 1.5 MHz per phase. 86.4% efficient at 100 A, $20.82 BOM, 334 W/cm³ passives, with closed-loop control for fast load steps.
img: assets/img/projects/dcdc/waveforms_100A.png
importance: 2
category: Analog/Digital/Mixed Integrated Circuit Design
---

## Overview

**Course:** ECE C215P (Power Electronics), UCLA. Two-person team project.

We designed a **12 V → 1.00 V, 100 A point-of-load (PoL) converter**, the kind of supply that feeds processors and AI accelerators. It is a **3-phase interleaved synchronous buck** built from **EPC2067 GaN FETs**, and was simulated with the official EPC PLECS models under the course's **Standard Loss-Calculation Procedure**. The design meets every specification and also optimizes cost and power density.

<div class="rocket-stages">
  <div><span>η @ 100 A</span><strong>86.40 %</strong>15.74 W total loss</div>
  <div><span>Cost</span><strong>$20.82</strong>limit $50</div>
  <div><span>Power density</span><strong>334 W/cm³</strong>299.7 mm³ of passives</div>
  <div><span>Output ripple</span><strong>6.54 mVpp</strong>limit 10 mVpp</div>
  <div><span>Load step</span><strong>−6.2 / +4.5 %</strong>settles in 16.3 µs</div>
</div>

**My contributions:** the open-loop PLECS model, the load-point automation script (`run_all_loads`), the Standard Loss-Calculation runs and the analytical loss budget. My teammate built an independent 3-phase reproduction as a cross-check, ran the FET/passive comparison and designed the closed-loop controller. We made the topology decision and did the design review together.

## Design Summary

| Item | Value |
|---|---|
| Topology | 3-phase interleaved synchronous buck, phases 120° apart |
| Switching frequency | 1.5 MHz per phase (4.5 MHz effective output ripple) |
| FETs | 3 × EPC2067 high side + 3 × EPC2067 low side |
| Inductors | 9 × XGL4015-101 (80 nH, 2.2 mΩ), 3 in parallel per phase |
| Output capacitors | 12 × 18 µF (0805, 4 mΩ), no input capacitors |
| Efficiency at 10 / 25 / 50 / 75 / 100 A | 59.6 / 77.7 / 84.8 / 86.3 / **86.4 %** |
| Peak inductor current | 15.19 A per part (I<sub>sat</sub> = 16 A) |

## Architecture & Switching Scheme

With an ideal 12 V source and no isolation needed, a buck uses the fewest switches, and the **FETs are 66 % of the bill of materials**, so switch count sets the cost. Inductor saturation sets the part count: the smallest inductor (27.7 mm³, I<sub>sat</sub> 16 A) needs **9 parts** to carry 100 A plus ripple, and its 80 nH needs f<sub>s</sub> ≥ 1.5 MHz to stay below saturation. Grouping the 9 parts as **3 phases × 3 parallel inductors** keeps the FET count at 6. Nine single-inductor phases would have needed 18 FETs ($41).

<div class="row">
  <div class="col-sm mt-3 mt-md-0">
    {% include figure.liquid path="assets/img/projects/dcdc/schematic.png" title="PLECS schematic" class="img-fluid rounded z-depth-1" %}
  </div>
</div>
<div class="row">
  <div class="col-sm mt-3 mt-md-0">
    {% include figure.liquid path="assets/img/projects/dcdc/switching_sequence.png" title="Switching sequence" class="img-fluid rounded z-depth-1" %}
  </div>
</div>
<div class="caption">
  Top: one phase of the PLECS model, an EPC2067 half-bridge feeding three parallel inductors (phases 2 and 3 are identical and delayed by T<sub>s</sub>/3 and 2T<sub>s</sub>/3). Bottom: high-side gates 120° apart, each on for D·T<sub>s</sub> ≈ 59 ns.
</div>

## Component Trade-offs

- **FETs:** EPC2067 in both positions is 0.28 points less efficient than using an EPC2066 low side, but **$2.10 cheaper**, and it scores higher overall. At D ≈ 0.089 the high side conducts only 9 % of the time, so a lower R<sub>ds(on)</sub> saves almost nothing, while larger E<sub>on</sub>/E<sub>off</sub>/Q<sub>oss</sub> add about 2.4 W.
- **Inductors:** moving from a 0.9 MHz XGL4030 design (90.03 %) to XGL4015 at 1.5 MHz costs 3.6 percentage points of efficiency but **cuts the passive volume from 558 to 300 mm³** and the cost from $24.90 to $20.82, a net gain under the scoring rubric.
- **Capacitors:** the first 30 × 10 µF bank met the open-loop ripple limit but dipped 8.9 % under a soft load step, so the final design uses **12 × 18 µF**: cheaper, with margin for ideal current steps.

## Steady-State Waveforms at 100 A

<div class="row">
  <div class="col-sm-8 mx-auto mt-3 mt-md-0">
    {% include figure.liquid path="assets/img/projects/dcdc/waveforms_100A.png" title="Steady-state waveforms at 100 A" class="img-fluid rounded z-depth-1" %}
  </div>
</div>
<div class="caption">
  Output voltage (6.54 mVpp ripple around 1.0000 V), the nine inductor currents (three groups 120° apart, 15.19 A peak) and the 4.5 MHz output-capacitor current.
</div>

## Loss Budget & Efficiency

At 100 A, the Standard Loss-Calculation Procedure gives **15.74 W of loss (η = 86.40 %)**. My hand-calculated budget gives 14.84 W, and six of its seven loss categories agree within 1.5 %. I traced the remaining gap to FET switching. With ideal switches and no dead time, the outgoing current briefly flows through the incoming FET's reverse-conduction path, so the vendor model evaluates switching energy at **V<sub>in</sub> + V<sub>sd</sub> = 13.2 V instead of 12 V**. Re-reading the loss tables at 13.2 V reproduces PLECS **within 0.7 %**.

| I<sub>o</sub> (A) | FET cond. | FET sw. | Gate | L DCR | L core + AC | P<sub>loss</sub> (W) | η (%) |
|---|---|---|---|---|---|---|---|
| 10 | 0.22 | 4.52 | 0.77 | 0.12 | 1.16 | 6.79 | 59.57 |
| 50 | 1.27 | 4.99 | 0.77 | 0.71 | 1.22 | 8.97 | 84.80 |
| 100 | 4.54 | 6.57 | 0.77 | 2.55 | 1.30 | 15.74 | **86.40** |

Losses in W; output-capacitor ESR loss (about 0.01 W) is included in P<sub>loss</sub>.

<div class="row">
  <div class="col-sm mt-3 mt-md-0">
    {% include figure.liquid path="assets/img/projects/dcdc/efficiency_vs_load.png" title="Efficiency vs. load" class="img-fluid rounded z-depth-1" %}
  </div>
</div>
<div class="caption">
  Calculated efficiency vs. load (solid) against the analytical estimate (dashed). About 5.3 W of switching and gate loss does not scale with load, so it dominates at light load.
</div>

## Closed-Loop Control & Load Transients

**Average-current-mode control with load-current feedforward** regulates the converter to 1 V without per-load tuning. An outer PI voltage loop (47 kHz crossover, 67° phase margin) sets the total current reference, which is split equally across three inner PI current loops (301 kHz, 48° phase margin). A **valley-sampled peak-current limit** guarantees that no single on-time can push an inductor past saturation.

<div class="row">
  <div class="col-sm mt-3 mt-md-0">
    {% include figure.liquid path="assets/img/projects/dcdc/control_loop.png" title="Control structure" class="img-fluid rounded z-depth-1" %}
  </div>
</div>
<div class="row">
  <div class="col-sm mt-3 mt-md-0">
    {% include figure.liquid path="assets/img/projects/dcdc/step_up.png" title="50 to 100 A step" class="img-fluid rounded z-depth-1" %}
  </div>
  <div class="col-sm mt-3 mt-md-0">
    {% include figure.liquid path="assets/img/projects/dcdc/step_down.png" title="100 to 50 A step" class="img-fluid rounded z-depth-1" %}
  </div>
</div>
<div class="caption">
  Ideal 50 → 100 A and 100 → 50 A load steps: −62.2 / +44.7 mV peak deviation (limit 10 %), settling in 16.3 / 15.8 µs (limit 100 µs), peak inductor current 15.61 A (I<sub>sat</sub> = 16 A) and zero steady-state error.
</div>

## Takeaways

- Let **cost and saturation constraints drive the architecture**: interleaving 3 phases × 3 inductors minimized switch count and BOM.
- **Validated simulation against first-principles analysis**, and explained the one category that disagreed (switching loss at V<sub>in</sub> + V<sub>sd</sub>) down to sub-percent accuracy.
- Combined **power-stage design with control design** to meet both steady-state and transient specs.
