---
date: '2026-12-15T21:50:00-06:00'
tags: ['hackintosh', 'macos', 'raspberry pi', 'level 2 jeff', 'videos', 'open source']
title: 'macOS 27 runs on Raspberry Pi 5 (bare metal XNU)'
slug: 'macos-27-on-raspberry-pi-5'
---
Over the weekend, I noticed a few new 'macOS on Raspberry Pi' projects in my feeds, most notably [MacOS-on-Raspberry-Pi](https://github.com/yrlmz14/MacOS-on-Raspberry-Pi) and [ProjectMalum](https://github.com/Cam396/ProjectMalum).

I've seen plenty of emulator-based approaches to running one OS on a device it doesn't support, so even though it is technically interesting, I didn't pursue testing the former project, as it is based on [iDroid](https://github.com/tiann/iDroid) and runs macOS within a stripped-down HLE (High-Level Emulation) layer.

{{< figure
  src="pi-5-macos-malum.jpg"
  alt="Pi 5 ProjectMalum running macOS 27.2"
  width="700"
  height="auto"
  class="insert-image"
>}}

Instead, I spent a couple days tinkering with ProjectMalum, and at the end, had a functional, though _very_ sluggish macOS 27.2 install booting natively on the Pi, with Metal GPU acceleration through the Pi's VideoCore VII iGPU.

Really, more like _deceleration_, since I only saw 1-2 fps on the macOS desktop. And that's with Liquid Glass disabled, 'Reduce Motion' turned on... the photo above depicts the even-less-refined CPU renderer, which seems to pick random objects to draw on screen, in sometimes amusing ways.

As of earlier today, someone's already gotten rendering optimizations in that bring it up to 10-15 fps... and I don't doubt it will be better by the time you're reading this.

I made a quick video on the current state of things on my second channel:

<div class="yt-embed">
  <style>.embed-container { position: relative; padding-bottom: 56.25%; height: 0; overflow: hidden; max-width: 100%; } .embed-container iframe, .embed-container object, .embed-container embed { position: absolute; top: 0; left: 0; width: 100%; height: 100%; }</style><div class='embed-container'><iframe src='https://www.youtube.com/embed/L3oUDz2OC5E' frameborder='0' allowfullscreen></iframe></div>
</div>

My main takeaway, after using Claude to crank through some features I wanted to see working for my own needs ([NVMe/PCIe Gen 3 boot](https://github.com/Cam396/ProjectMalum/pull/8), [Ethernet](https://github.com/Cam396/ProjectMalum/pull/6), [power button support](https://github.com/Cam396/ProjectMalum/pull/18), [easy prep from a macOS IPSW download](https://github.com/Cam396/ProjectMalum/pull/9)...), is that porting like this is an area where AI tooling shines.

From my work helping with eGPU drivers for the Raspberry Pi, I know how much of a slog it was translating kernel panics and crash dumps into helpful stack traces—especially when a _hardware_ failure doesn't even allow a debugger to intervene.

With Claude or my [local Turnstone AI setup](https://www.youtube.com/watch?v=d2FmeQkUqtc), I can drop crash logs in, and within a minute have a full trace of where memory gets mapped, what functions are affected, etc.

{{< figure
  src="pi-5-about-this-mac.jpg"
  alt="Pi 5 About This Mac"
  width="700"
  height="auto"
  class="insert-image"
>}}

This used to take me at _least_ 15-30 minutes per issue. And there are dozens of issues that need solving for each major feature.

Even frontier AI tooling can get sidetracked and 'miss the forest for the trees' now and then, though, which is why a guiding hand is necessary.

I'm excited to see where macOS on Arm goes, not only for the Pi (just because I enjoy the little SBCs), but also for Ampere, Qualcomm, and other Arm systems that might be able to take macOS places Apple never even knew it could go...

> **Update**: _While I was writing this blog post_, GitHub user Cosmo released [pectin](https://github.com/Cosmo/pectin) with even more hardware enablement on the Pi 5, CM5, and Pi 500+. Cosmo's working together with ProjectMalum to try to get one unified effort towards a usable macOS experience on Pi.
