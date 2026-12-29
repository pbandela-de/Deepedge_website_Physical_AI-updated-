---
title: "Person tracking across multiple cameras"
description: "Learn how person tracking links the same person across cameras with separate views by comparing appearance features and assigning one global identity."
category: "Computer Vision"
author: "DeepEdge AI"
cover: "/images/blog/person-tracking-cover.jpg"
readTime: "11 min read"
---

Modern surveillance systems operate as networks of independent cameras distributed across large environments — campuses, airports, railway stations, shopping centers, corporate facilities. Each camera observes only a limited field of view, and as people move through the environment they continuously enter and exit different camera streams.
The fundamental challenge is maintaining a person's identity across these **non-overlapping views**. Traditional CCTV systems treat detections in different cameras as independent events, forcing operators to manually inspect footage and reconstruct movement patterns by hand.

Track 343 in CAM1, Track 9 in CAM0, and Track 959 in CAM3 can all resolve to **Global ID 1** — the same real-world individual.

This project builds a **multi-camera person re-identification and surveillance analytics system** that links observations of the same individual across camera fields of view. The system detects people, tracks them locally within each camera, associates observations across cameras using appearance similarity, assigns a single Global ID, and reconstructs the target's movement throughout the network. The final output is an interactive dashboard that combines all camera streams into one visualization while generating structured analytics and searchable movement logs.

The surveillance network in this study consists of four independent camera streams — **CAM0, CAM1, CAM2, and CAM3** — each processed independently. For the demonstrated target, the reconstructed movement path is:

**CAM1 (origin) → CAM0 (transition 1) → CAM3 (transition 2) → CAM2 (transition 3)**

![Four camera views in which different local track IDs are linked to Global ID 1, following the path from CAM1 to CAM0 to CAM3 to CAM2](/images/blog/multi-camera-person-tracking.png)

*Track 343 in CAM1, Track 9 in CAM0, and Track 959 in CAM3 are linked to Global ID 1. The target is shown in red, and other detected people are shown in green.*

## When a person walks off one screen and onto another

Tracking a person inside a single camera is comparatively straightforward: the tracker predicts where the person should appear in the next frame and updates its estimate with new detections. Multi-camera tracking is considerably harder, because identity continuity must survive the person **completely disappearing** from one camera and reappearing in another.

## Why multi-camera tracking is difficult

Four assumptions that make single-camera tracking work begin to fail:

**Appearance variation.** The same person can look dramatically different across cameras — viewing angle, distance, illumination, camera resolution, pose and orientation all shift between views.

**Non-overlapping views.** There is no motion continuity between cameras. Once a person exits one field of view, the system has no direct information about where they should reappear.

**Temporal gaps.** Several seconds may pass between observations in different cameras. During that interval, multiple other people may enter the scene, creating ambiguity.

**Similar-looking individuals.** People wearing similar clothing can easily confuse appearance-based systems and raise the probability of incorrect identity assignments.

The remaining components of the pipeline exist almost entirely to handle these four failure modes.

### Why local tracking alone fails

Conventional trackers such as SORT and BoT-SORT work exceptionally well while an individual remains inside a single camera view — predicting positions, associating detections, and preserving identities over time. But the moment a person leaves the frame, the tracker loses all context. From each tracker's perspective, Track 343 (CAM1), Track 9 (CAM0), and Track 959 (CAM3) are completely unrelated objects. The problem compounds when detections are temporarily missed due to occlusion, or when a person disappears for several seconds before reappearing elsewhere. As the number of cameras grows, manually reconstructing movement patterns rapidly becomes impractical.

### Why person re-identification works

> The system separates **local identity** from **global identity**. Local trackers keep operating independently within each camera, providing temporary track IDs. A re-identification module then extracts high-dimensional appearance embeddings encoding clothing characteristics, body structure, texture information, and overall visual appearance. Similarity scores are computed between embeddings across camera streams — when appearance similarity is sufficiently high **and the temporal sequence remains plausible**, observations from different cameras are linked under a single Global ID. This decoupled design preserves identity across non-overlapping views without requiring explicit motion continuity.

## Ten stages, one pipeline

The pipeline integrates person detection, local multi-object tracking, cross-camera re-identification, dashboard visualization, privacy-aware face anonymization, movement analytics, and MySQL-based storage. Each stage feeds the next:

1. **Video input.** Four recorded camera streams are loaded and associated with their camera identifiers (CAM0–CAM3).
2. **Person detection.** Every frame is processed with a YOLO detector to find people and generate person bounding boxes.
3. **Local tracking.** Detected individuals receive temporary local track IDs (SORT-family tracker), valid only inside their respective camera streams.
4. **Metadata export.** Every observation is stored with its frame number, camera identifier, local track ID, and bounding box coordinates.
5. **Feature extraction.** Appearance embeddings are extracted from person crops and serve as visual signatures.
6. **Cross-camera matching.** Cosine similarity scores are computed between embeddings originating from different cameras.
7. **Global identity assignment.** Matching observations are associated with a single Global ID.
8. **Dashboard visualization.** All camera feeds are synchronized and displayed inside a unified dashboard.
9. **Movement analytics.** The system computes camera transitions, dwell time, similarity statistics, and the movement sequence.
10. **Database storage.** Movement logs are stored in MySQL for later querying and forensic analysis.

The pipeline fans out into four evidence outputs: dashboard video (red target, green others); movement analytics (timeline and dwell time); MySQL database (movement logs); and evidence outputs (CSV, report, videos).

## A surveillance command center

The dashboard reconstructs the target's journey across the camera network in a single view. The target person is highlighted with a **red bounding box**, while all other detected people are drawn in **green**.

Around the video panes, the dashboard continuously displays Global ID, camera identifier, similarity scores, entry / exit timestamps, movement sequence, camera topology map, target statistics panel, and privacy mode indicators.

A **no-loop implementation** ensures every camera segment plays only once. When a camera's sequence finishes, its final processed frame remains visible, labeled **FEED ENDED** — preserving context without artificially repeating footage.

### Privacy-aware face anonymization

Surveillance footage often requires privacy protection before being shared externally. The system includes a privacy mode that estimates the facial region of detected people and applies Gaussian blur. Rather than blurring the entire person, only the estimated head region is anonymized — preserving bounding boxes, movement trajectories, camera transitions, and analytics information while significantly reducing identity exposure.

## From demo to forensic platform: MySQL storage

Movement information lands in a MySQL database, transforming the project from a visual demonstration into a **searchable surveillance analytics platform**.

Each observation record stores **global_id** (linked identity), **camera** (CAM0–CAM3), **local_track_id** (per-camera ID), **visit_label** (visit instance), **start_time / end_time** (presence window), **duration** (dwell time), **similarity_score** (match strength), **confidence_level** (match quality), and **video_path** (source footage).

Typical queries reconstruct a person's movement path across cameras, compute total dwell time in the network, find the last known camera location, generate camera-wise statistics, and identify high-confidence matches.

### Challenges the system is built to survive

The system remains robust under appearance changes, non-overlapping fields of view, occlusion, missed detections, similar-looking individuals, identity fragmentation, and privacy requirements by combining local tracking with appearance-based cross-camera reasoning.

## Toward fully intelligent surveillance analytics

Several improvements can further extend the platform beyond dashboard visualization:

**Automatic person search.** Upload a single image and search for that person across all camera streams.

**Multi-person tracking.** Generalize the framework from a single individual to arbitrary numbers of targets.

**Zone intrusion and loitering.** Automatic security alerts from zone intrusion detection and loitering analysis.

**Predictive trajectory estimation.** Estimate the most probable next camera a target will appear in.

**Transformer-based ReID.** Transformer models may further improve robustness under severe appearance changes.

## What the system produces

Outputs include a multi-camera dashboard video, a no-loop synchronized dashboard, a privacy-compliant blurred dashboard, a loop-twice demonstration video, CSV movement reports, MySQL movement logs, and evidence-style reports.

The reconstructed movement sequence — **CAM1 → CAM0 → CAM3 → CAM2** — demonstrates how person re-identification, analytics, and privacy preservation integrate into a single surveillance pipeline.

[View the demo videos and outputs](https://drive.google.com/drive/u/4/folders/1ELWWE4CSvPc84lbb7I-hoFtE5ZHCUIKE)
