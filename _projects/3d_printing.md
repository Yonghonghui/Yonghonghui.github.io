---
layout: page
title: Hook&Hair Structure 3D-Printing based on Path Control
description: Designed and implemented 3D-printed hook structures with path control optimization for various surface attachments
img: assets/img/projects/3d_hook/1.png
importance: 4
category: Embedded & Hardware Systems
---

## Overview

Developed an innovative approach to 3D-print hook structures with optimized path control, enabling effective attachment on both planar and spherical surfaces.

## Planar Surface Implementation

<div class="row">
    <div class="col-sm-6 mt-3 mt-md-0">
        {% include figure.liquid path="assets/img/projects/3d_hook/1.png" class="img-fluid rounded z-depth-1" %}
    </div>
    <div class="col-sm-6 mt-3 mt-md-0">
        {% include figure.liquid path="assets/img/projects/3d_hook/2.png" class="img-fluid rounded z-depth-1" %}
    </div>
</div>
<div class="caption">
    Left: First iteration of 3D printed hooks on planar surface. Right: Improved hook design with optimized attachment strength.
</div>

## Design Environment

<div class="row">
    <div class="col-sm mt-3 mt-md-0">
        {% include figure.liquid path="assets/img/projects/3d_hook/3.png" title="Rhino Design" class="img-fluid rounded z-depth-1" %}
    </div>
</div>
<div class="caption">
    Rhino GUI interface showing the code blocks and visualization tools used for hook structure design and path optimization.
</div>

## Spherical Surface Iterations

<div class="row">
    <div class="col-sm mt-3 mt-md-0">
        {% include figure.liquid path="assets/img/projects/3d_hook/ball1.png" title="Iteration Map" class="img-fluid rounded z-depth-1" %}
    </div>
</div>
<div class="caption">
    Iteration map showing the development of hook structures for spherical surface attachment, including key design modifications and improvements.
</div>

## Design Evolution

<div class="row">
    <div class="col-sm mt-3 mt-md-0">
        {% include figure.liquid path="assets/img/projects/3d_hook/ball2.png" title="Detailed Evolution" class="img-fluid rounded z-depth-1" %}
    </div>
</div>
<div class="caption">
    Detailed iteration flow showing three versions of hook designs optimized for spherical surface attachment, with improvements in structure and printing path.
</div>

## Technical Details

- Implemented advanced path control algorithms:
  - Surface curvature analysis
  - Hook geometry optimization
  - Print path planning
- Developed multiple design iterations:
  - Planar surface hooks
  - Spherical surface adaptations
  - Structure strength improvements
- Utilized various design tools:
  - Rhino 3D modeling
  - Grasshopper parametric design
  - Custom path control scripts

## Key Features

- Optimized hook geometry
- Surface-adaptive designs
- Path-controlled printing
- Multiple surface compatibility
- Structural strength testing
- Iterative improvement process

## Technical Stack

- Rhino 3D
- Grasshopper
- Python Scripting
- 3D Printing Technology
- Path Planning
- Structure Analysis
- CAD/CAM Tools

## Project Advisor
Prof. Guanyun Wang, Zhejiang University

## Project Demonstrations

### Planar Surface Hooks

<div class="row">
    <div class="col-sm mt-3 mt-md-0">
        {% include video.liquid path="assets/video/projects/3d_hook/plane_hook.mp4" 
                              class="img-fluid rounded z-depth-1" %}
    </div>
</div>
<div class="caption">
    Demonstration of 3D printed hooks attached on planar surfaces, showing the attachment strength and durability(right click to open video in new tab).
</div>

### Spherical Surface Applications

<div class="row">
    <div class="col-sm-6 mt-3 mt-md-0">
        {% include video.liquid path="assets/video/projects/3d_hook/ball_hook.mp4" 
                              class="img-fluid rounded z-depth-1" %}
    </div>
    <div class="col-sm-6 mt-3 mt-md-0">
        {% include video.liquid path="assets/video/projects/3d_hook/ball_hook_2.mp4" 
                              class="img-fluid rounded z-depth-1" %}
    </div>
</div>
<div class="caption">
    Left: Bottom view of 3D printing hooks on spherical surfaces; Right: Top view of the printing process(right click to open video in new tab).
</div>

### Toy Application Test

<div class="row">
    <div class="col-sm mt-3 mt-md-0">
        {% include video.liquid path="assets/video/projects/3d_hook/ball_test.mp4" 
                              class="img-fluid rounded z-depth-1" %}
    </div>
</div>
<div class="caption">
    Testing the hook-mitten ball toy application, demonstrating practical usage and durability of the hook structures(right click to open video in new tab).
</div> 