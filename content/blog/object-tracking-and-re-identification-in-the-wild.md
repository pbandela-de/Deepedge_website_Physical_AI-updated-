---
title: "Object tracking and re-identification"
description: "Learn how object tracking and re-identification keep an object’s identity through occlusion, fast motion, and difficult images in sports and drone video."
category: "Computer Vision"
author: "DeepEdge AI"
cover: "/images/blog/gaming-arena.jpg"
readTime: "14 min read"
---

## Why tracking, not just detection

Imagine an autonomous vehicle navigating a busy intersection,
a sports analytics platform following every player on the field,
or a security system monitoring activity across multiple camera
feeds. In each of these scenarios, the ability to continuously
identify and follow objects as they move through space is critical.

That capability is **object tracking** — one of the most
impactful applications of modern computer vision and deep learning.
Object tracking is the process of detecting and monitoring the
movement of objects across a sequence of images or video frames.
Unlike traditional image analysis, which focuses on understanding
a single frame, tracking establishes **temporal continuity**:
it lets systems understand how objects move, interact, and behave
over time.

![Detection boxes on individual frames compared with tracking that keeps the same identity across frames](/images/blog/object-detection-vs-tracking.png)

*Detection locates objects in each frame. Tracking keeps the same identity for each object across frames.*

### Image tracking

Identifies object positions across individual frames based
on visual characteristics — each frame analyzed on its own terms.

### Video tracking

Uses temporal information from previous frames to maintain
object identities and trajectories in real time, combining
detection, motion estimation, and appearance modeling.

### Where it matters

### Security & monitoring

Following people, vehicles, and activities across multiple
camera feeds.

### Autonomous vehicles

Tracking pedestrians, vehicles, and road obstacles to ensure
safe navigation.

### Sports analytics

Analyzing player movements, ball trajectories, and team
performance.

### Retail analytics

Understanding customer behavior, movement patterns, and store
engagement.

### Robotics & automation

Enabling robots to identify and follow objects in dynamic
environments.

### Augmented reality

Tracking real-world objects to accurately overlay digital
content in gaming, navigation, education, and industrial training.

### Defense & aerospace

Tracking drones, aircraft, and potential threats in real time.

As industries generate ever-increasing volumes of visual data,
robust tracking has become essential for transforming raw video
streams into actionable insights.

## The hurdles of tracking

Despite significant advances in computer vision, object tracking
remains genuinely hard in real-world environments. Accuracy depends
not only on the target itself, but on environmental conditions,
camera configuration, and scene complexity. Six failure modes
account for most of the pain:

### Occlusion

Objects become partially or fully hidden behind others. In crowded
spaces — public areas, industrial facilities, sports arenas —
maintaining consistent identities through occlusion is especially
difficult.

### Fast motion

Rapid movement causes motion blur and abrupt position changes
between frames, complicating localization and trajectory estimation.
Prominent in gaming, sports, and defense, where objects move at
extreme speeds.

### Background clutter

Complex scenes contain visually similar objects and noisy
backgrounds that confuse tracking algorithms into swapping or
dropping identities.

### Illumination variation

Changes in lighting, shadows, and reflections alter object
appearance frame to frame, degrading the reliability of
appearance models.

### Scale variation

As objects move toward or away from the camera, their apparent
size changes — affecting both detection accuracy and tracking
consistency.

### Real-time constraints

Many applications demand high-speed processing without sacrificing
accuracy — a constant trade-off between speed and precision.

Addressing these challenges requires algorithms that combine
**motion prediction**, **appearance modeling**, and
**robust object association** — the three pillars of everything
that follows.

## Breaking the bottleneck

To overcome the limits of traditional approaches, modern systems
layer advanced detection, tracking, and re-identification techniques
that dramatically improve performance in complex environments.

### Joint optimization (FairMOT)

Integrates object detection and re-identification into a single
unified architecture. Treating both tasks simultaneously reduces
computational overhead while improving tracking consistency.

### Re-identification (ReID)

ReID models learn distinctive appearance features that let systems
recognize the same object across different camera views, viewpoints,
and lighting conditions — invaluable for multi-camera surveillance
and large-scale monitoring.

### Transformers (self-attention)

Self-attention captures long-range spatial relationships and
contextual information more effectively than traditional CNNs
(convolutional neural networks — deep learning models specialized
for grid-structured data like images and video), improving robustness
against occlusion, clutter, and appearance change.

### Motion prediction (Kalman filters)

Kalman filters estimate future object positions from historical
observations, letting trackers hold onto identities even through
temporary detection failures.

### Hybrid association (Deep SORT)

Combines motion information with appearance-based feature matching
to improve association accuracy, maintaining stable identities over
long periods and difficult conditions.

## Mastering high-speed hit detection

A gaming arena where players armed with blasters shoot balls
at one another. A hit is recorded when a ball strikes another
player or their blaster; otherwise it's a miss.

Each blaster carries an onboard camera — we process a single
blaster's stream and must decide, for every ball it fires:

**hit or miss?**

### Technical overview

The system performs real-time detection of three object classes —
**person**, **blaster**, and **ball** — then actively
tracks only the balls.

Each tracked ball's trajectory is recorded and analyzed for
sudden changes in direction: a significant deflection is treated
as a potential impact, since a ball changes course abruptly when
it collides with a player or a blaster.

Two different Kalman filters are used — one for balls released
from the streaming blaster (originating inside the region of
interest), another for all other balls — because the two exhibit
fundamentally different motion characteristics.

When a deflection is detected, the system checks whether the
ball's position intersects the polygonal regions of any detected
person or blaster.

An intersection at the moment of the **first** trajectory
deflection is classified as a hit; subsequent deflections of the
same ball are ignored, so only the initial impact counts.

### The extreme dynamics problem

Fired balls travel at high initial velocities, suffer severe
motion blur that stretches their appearance from circular to
elongated or cylindrical, undergo abrupt trajectory changes
on impact, and occupy only a handful of pixels per frame.

Conventional tracking simply falls apart — standard Kalman
filters can't hold a stable track.

Our answer:
**
two custom Kalman filter variants plus a novel track-rescue
mechanism
**

that keep tracking robust through rapid motion, appearance
change, and temporary detection failures.

### Why a standard Kalman filter fails here

A standard Kalman filter rests on a few core assumptions:
the object moves at roughly constant velocity, measurement
noise is small and Gaussian, and the initial state is close
enough to reality for smooth convergence.

For a person walking across a room, these hold beautifully.
For a ball fired from a blaster, almost every one of them
breaks down — simultaneously.

### The cold-start problem

A standard KF initializes velocity to zero and waits for observations
to accumulate. But a blaster-released ball enters the frame already
at peak velocity. For the first two or three frames the predicted
position is nowhere near reality, IoU with the new detection collapses
to zero, and the track is dropped before it starts. The filter never
gets the chance to learn.

### The motion-blur shape problem

The filter treats aspect ratio as just another state to estimate
smoothly — it has no concept of "this measurement is physically
unreliable right now." At full speed the detector sees a cylinder,
not a circle. The filter ingests the elongated box as valid signal,
the aspect-ratio estimate drifts, and when the ball slows and looks
circular again, the mismatch tanks IoU. The filter ends up chasing
its own noise.

### The impact trajectory reversal

Arguably the hardest single moment in the whole problem: a ball hits
an obstacle and, within one frame, its velocity reverses sign and
changes magnitude unpredictably. The KF's prediction lands on the
wrong side of the collision point entirely. No amount of tuning makes
a constant-velocity model compatible with the physics of a bounce.

### Scale-dependent noise

A standard KF uses fixed noise matrices, but the uncertainty of
detecting a ball smaller than a ping-pong ball is fundamentally
different from a large, clearly visible target. A fixed covariance
is either too jumpy on noisy small detections or too conservative
on big ones.

### Why the custom filter works

The custom filter succeeds because it **encodes physical knowledge**
about this specific object and scenario, instead of treating the ball
as a generic constant-velocity point.

A velocity prior seeds the filter inside the ball's real operating
regime from frame one. A decay factor handles the most uncertain phase
— the launch burst — without permanently damping velocity once things
settle.

Adaptive noise switching makes the filter humble when humility is
warranted and precise when precision is. And state clamping on height
and velocity acts as a hard physical prior: a ball cannot have negative
height, and a velocity beyond 30 px/frame is almost certainly a filter
artifact, not real motion.

### Kalman filter architecture

We run two separate filters for the ball class, selected by whether
the ball was released from the blaster. Both share the same state
vector:

Standard objects get a conventional Kalman filter; high-speed
projectiles get specialized initialization, motion constraints,
and adaptive confidence updates.

Since blaster-fired balls move far faster than ordinary objects,
the custom filter starts by assuming high velocity, then continuously
refines its predictions against observed motion — producing markedly
more stable and accurate tracking.

### Tracker architecture

The tracker runs a three-pass linear assignment on every frame.
Only after all three IoU-based passes are exhausted does the custom
appearance rescue fire, matching any still-unassigned detections
against the pool of lost and pending-lost tracks.

## Wartime drone detection & tracking in infrared

Detect and track very tiny drones —
**2–3 pixels** — in challenging infrared camera feeds
of the kind used in active conflict zones.

Tiny targets, occlusion, missed detections, and re-entry:
the failure modes here are common to any aerial-target tracking
system operating on streaming video.

### The pipeline

The system combines **YOLO** (You Only Look Once) for
detection, a **Kalman-filter SORT tracker** with a dedicated
infrared mode, a **two-stage Hungarian assignment**, and a
**short-term lost-track buffer** for re-identification.

Detection is the foundation: YOLO scans each frame and returns
bounding boxes, confidence scores, and class labels for every
drone it finds.

But because it sees every frame independently, it cannot tell
whether the drone in frame one and the drone in frame two are
the same physical object.

That gap is what makes tracking necessary.

A SORT-style tracker bridges detections across time, assigning
each object a consistent identity — answering questions no
single detection can: how fast is the drone moving? Did it cross
a perimeter? Is what just appeared a returning threat or a new one?

Under the hood, the tracker runs a Kalman filter to predict where
every known drone should be next, uses Hungarian assignment to
match predictions against fresh detections, and applies a lifecycle
policy to decide when to create new tracks and retire old ones.

This implementation extends classical SORT with an
**infrared-aware Kalman mode**,
**two-stage association**,
a **freeze-and-unfreeze mechanism** for graceful handling
of missed detections, and a **lost-track buffer** that restores
the original identity when a drone briefly disappears and returns.

### The Kalman filter at the heart of the tracker

Every track carries an eight-dimensional state vector:

**cx, cy** are the box centre coordinates;
**s** is the box area;
**r** the aspect ratio;
the last four are their velocities.

Tracking area and aspect ratio rather than raw width and height
is a classical SORT choice — area changes smoothly as a target
moves toward or away from the camera.

The filter alternates a **predict** step
(constant-velocity forward projection) with an
**update** step (correction by the current detection).

Two noise matrices govern the balance:
process noise **Q** encodes trust in the motion model;
measurement noise **R** encodes trust in the detector.

Tuning both for visible-light versus infrared imagery is one
of the most practically important parts of the implementation.

### Why infrared matters — and how the filter adapts

Optical cameras struggle in low-light, foggy, or cluttered
conditions. Thermal cameras sense heat instead of reflected light —
a drone's motor and battery appear as a bright spot against a
cooler sky regardless of ambient illumination.

But thermal imagery brings its own difficulties: lower resolution
and contrast, noisy detections, and flickering as the drone rotates.

The filter's explicit **infrared mode** reduces both Q and R,
applies motion smoothing to velocity estimates to suppress sudden
jumps, maintains a short velocity history to detect genuine
manoeuvres, and slightly damps interpolated displacements during
missed-detection recovery via a thermal-stability factor.

A single flag switches between the two configurations —
the code path is identical.

### The real challenges of drone tracking

Tracking degrades whenever the video becomes difficult — which is
routinely.

**Tiny targets** occupy only a handful of pixels, making overlap
metrics unreliable. **Occlusion** behind obstacles silences the
detector for several frames. **Random missed detections** arise
from motion blur or low contrast. **Camera motion** shifts the
entire scene and confuses the motion model. **Re-entry** occurs
when a drone leaves the frame and returns expecting the same
identity. **Dense multi-target scenes** produce crossing
trajectories and identity switches.

### Two-stage Hungarian association

After the Kalman predict step, the algorithm solves an assignment
problem: which new detection belongs to which existing track?
The solver is the Hungarian algorithm
(linear_sum_assignment).

**Stage one** considers only recently-updated tracks under a
strict threshold — strong detections pair cleanly with well-anchored
tracks; anything ambiguous is left over.

**Stage two** matches leftovers against all remaining tracks —
older, weaker, or recently missed — under a relaxed threshold.

This ordering prevents a stale track from stealing a good
detection from a fresh one, while still giving weaker tracks
the lenience they need to survive.

### The cost matrix: IoU and centroid distance

The Hungarian algorithm minimises a cost matrix whose entries
express how undesirable each detection–track pairing would be.

For large-enough targets the cost is **1 − IoU**.
For very small targets — where a single-pixel offset between two
five-pixel boxes collapses IoU to nearly zero — the algorithm
falls back to **normalised centroid distance**.

**A subtler refinement:** each track contributes
**two location hypotheses** to the cost matrix — its
Kalman-predicted box and its last confirmed bounding box —
and the cost uses whichever gives the better match.

When the prediction has drifted over several missed frames,
the last confirmed position acts as a safety net, and vice versa.
This two-hypothesis trick noticeably reduces spurious identity
switches after short gaps.

## State-of-the-art alternatives

Every component of these pipelines has a modern drop-in upgrade —
any of the below can be substituted without changing the surrounding
architecture.

### RT-DETR

Higher accuracy at the cost of throughput.

### SAHI & multi-scale heads

Slicing strategies that specifically address the small-target
regime; VisDrone and Anti-UAV provide domain-appropriate benchmarks.

### ByteTrack

Recovers targets by associating even low-confidence detections.

### BoT-SORT

Adds camera-motion compensation to the association pipeline.

### OC-SORT

The closest conceptual sibling to the freeze-and-unfreeze
mechanism described here.

### StrongSORT

Pairs a more robust Kalman implementation with modern appearance
features.

### TransReID

Transformer methods have largely superseded CNN-based ReID,
enabling recovery across much longer gaps than IoU-based buffering
allows.

## Video demonstrations

### Gaming arena hit detection

![Gaming arena hit detection demonstration](/images/blog/gaming-arena.jpg)

### Drone tracking — single target

![Infrared single drone detection and tracking](/images/blog/drone-tracking-single-target.jpg)

[Watch the full single-tracking demonstration](https://drive.google.com/file/d/1kaHXsUt3rLswYc-2LV9ipAQ47nFsB-vB/view?usp=drive_link)

### Drone tracking — multi target

![Dense multi-drone scene with multiple persistent tracked IDs](/images/blog/drone-tracking-multi-target.jpg)

[Watch the full multi-tracking demonstration](https://drive.google.com/file/d/1WmGygh9m1OLYrNpQotx991zlPLiTUCEz/view?usp=drive_link)
