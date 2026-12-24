---
layout: post
title: "PyRUA-Duplex: Real-Time Voice Control for Robots in Motion"
date: 2026-12-17 12:00:00+0800
description: A Skydive-style full-duplex and streaming harness for PyRUA-Coder 1.0 that executes Python statements mid-decode, tracks moving targets, and preempts actions in real time on live voice redirects or workspace hazards.
tags: [embodied-ai, agents, real-time]
categories: [research-blog]
thumbnail: assets/img/publication_preview/pyrua-duplex.png
redirect: https://dagroup-pku.github.io/pyrua-duplex/
related_posts: false
---

**PyRUA-Duplex** is a full-duplex and streaming runtime harness built on top of PyRUA-Coder 1.0 for real-time voice control of robots in motion. Instead of waiting for an entire code cell to finish generating and executing, PyRUA-Duplex parses and dispatches complete Python statements while the model is still decoding, prefetches perception speculatively, tracks moving targets via RGB-D reflexes, and interrupts active motion immediately when a user changes instructions mid-action or a workspace safety hazard appears.

Read the full research preview and watch real-robot demos on the [PyRUA-Duplex Blog & Project Page](https://dagroup-pku.github.io/pyrua-duplex/), or explore the open-source implementation on [GitHub](https://github.com/DAGroup-PKU/PyRUA-Lean/tree/Duplex).
