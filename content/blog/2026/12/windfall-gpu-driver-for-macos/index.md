---
date: '2026-12-30T12:00:00-06:00'
tags: ['windfall', 'amd', 'nvidia', 'apple', 'mac', 'macos', 'arm64', 'raspberry pi', 'pi 5', 'system76', 'ampere', 'driver', 'pcie', 'gpu']
title: 'Windfall: AMD and Nvidia GPU Driver for Apple Silicon'
slug: 'windfall-gpu-driver-for-macos'
---
As part of my [macOS on the 128-core Thelio Astra](https://www.jeffgeerling.com/blog/2026/thelio-astra-hackintosh-with-amd-gpu/) adventure, I worked on a macOS GPU driver for AMD graphics cards on arm64 systems (Pi 5 and Ampere Altra CPUs), starting with old Polaris-era cards.

{{< figure
  src="radeon-pro-w7700-mac-pectin-setup.jpg"
  alt="AMD Radeon Pro W7700 Testing in Pi on macOS"
  width="700"
  height="auto"
  class="insert-image"
>}}

I wanted better graphics support for non-Apple Silicon arm64 macOS 27, and I got it. It was better than running Mesa's llvmpipe on macOS across 64 or 128 CPU cores, as well as the Pi 5's VideoCore VII GPU.

But surely, I could find a way to get the same driver working on Apple Silicon, using the PCIe Gen 4 x4 link available on Thunderbolt 4 and 5...

{{< figure
  src="m4-mini-rtx-pro-6000-max-q-workstation-egpu.jpg"
  alt="M4 Mac mini with an RTX PRO 6000 Max-Q Workstation eGPU"
  width="700"
  height="auto"
  class="insert-image"
>}}

And yes. It works.

**tl;dr**: I can beat M3 Ultra GPU performance on my base model M4 mini, for models that fit in VRAM:

TODO: GRAPH OF METAL AND/OR LLM RESULTS?

Nevermind the fact an RTX PRO 6000 costs more than my car—or an entire _M5_ Ultra, complete with 256 GB of RAM! But this setup _works_, and you don't have to buy a $13,000 graphics card[^dell] to give a _massive_ speed boost to even low end Macs—excluding the Neo.

## Required Hardware

In addition to Raspberry Pi 5 and Ampere Altra systems, Windfall now supports any Mac running macOS 27 or later with Thunderbolt 4 or 5—though I've only validated a base model M4 Mac mini so far.

{{< figure
  src="nvidia-rtx-pro-6000-thunderbolt-egpu-dock-psu.jpg"
  alt="TODO"
  width="700"
  height="auto"
  class="insert-image"
>}}

Other hardware you'll need, if you want to replicate my setup:

  - [JMT ADT-UT3G USB4 PCIe Dock](https://link.amazon/B09HT7Ka7) ($187 - comes with Thunderbolt 4 cable)
  - Power Supply (I used a [750W SFX PSU](https://link.amazon/B07okIGIG) for smaller cards and a [1200W ATX PSU](https://link.amazon/B04E8XEBg) for larger cards)
  - A graphics card

I've tested almost my entire arsenal of graphics cards, built up from a decade of hardware testing:

  - AMD Polaris, RDNA, RDNA2, RDNA3, and RDNA4 (including the latest RX 9070 XT)
  - Nvidia 3060, 3080 Ti, A2000, A4000, and RTX PRO 6000 Max-Q[^dell]

I also have some Intel GPUs I'd like to try, but that is a much bigger problem to tackle, since their driver support is _good_ but not great (I still have struggles with those cards on Linux...).

Unlike the Pi 5 and Thelio Astra, I can hot-plug my eGPU dock, assuming nothing is holding the GPU actively. But once you have it plugged in (make sure you're plugged into a _Thunderbolt_ port—some Macs have only USB on the front ports), you should see a new device in the 'PCI' section in Apple's System Information app:

{{< figure
  src="m4-mini-system-information-nvidia-rtx-a2000.jpeg"
  alt="M4 Mac mini showing Nvidia RTX A2000 in System Information PCI pane"
  width="700"
  height="auto"
  class="insert-image"
>}}

## Windfall

I'm not going to detail Windfall's installation process here, for two reasons:

  1. It currently requires [disabling System Integrity Protection (SIP)](https://developer.apple.com/documentation/security/disabling-and-enabling-system-integrity-protection), which is not something I'd recommend you do on any Mac that's not used only for dev/testing purposes.
  2. Setup is convoluted and can be vastly improved.

The README does contain [Install instructions](https://github.com/geerlingguy/windfall#install) for Pi 5, Ampere Altra, or Apple Silicon Macs, so if you're the adventorous type, have at it!

{{< figure
  src="multiple-displays-rtx-3060-pi-5.jpg"
  alt="Multiple displays driven by an RTX 3060 on a Raspberry Pi 5 running macOS"
  width="700"
  height="auto"
  class="insert-image"
>}}

Here are the current features of Windfall:

  - Full desktop rendering through eGPU, with Screen Sharing support
  - eGPU Hardware video encode/decode support
  - Multiple display output and mirroring
  - Multi-GPU speedups for LLMs (e.g. increase VRAM pool and prefill speed for llama.cpp by adding an eGPU)
  - Sound over DisplayPort/HDMI to attached monitors
  - Metal and ray-tracing acceleration for games and apps (e.g. vkQuake, Godot, Blender)
  - Validated on Apple Silicon (M4 mini), Pi 5, and Ampere Altra Max arm64 computers

{{< figure
  src="658-fps-vkquake-m4-mini.jpg"
  alt="vkQuake running at 658 fps on M4 Mac mini with Nvidia RTX PRO 6000 Max-Q Workstation GPU"
  width="700"
  height="auto"
  class="insert-image"
>}}

There's more, too, but those are the headline features. My goal was to see if I could get Metal compute working on these cards, but it kinda ballooned out from there.

## Performance

TODO: Better Blender?

{{< figure
  src="blender-rtx-a4000-window.jpg"
  alt="Blender rendering a scene on an A4000 in the Thelio Astra booting macOS"
  width="700"
  height="auto"
  class="insert-image"
>}}

TODO: Some benchmarks.

TODO: Max-Q has a little headroom (see 349,675 Vulkan, https://browser.geekbench.com/v7/gpu/432041), and the thing I wonder is whether Thunderbolt is the limiting factor here...

A page with _all_ the performance data is available on [windfall.jeffgeerling.com](https://windfall.jeffgeerling.com).

### Adding Capacity for LLMs

I tested whether I could bridge the M4 mini's internal GPU with its 32GB of VRAM with the 12GB on an Nvidia A2000, to run a larger model than could fit on either GPU individually.

And as with [clustered Mac Studios](TODO), _speed_ doesn't get a boost, just _capacity_. In the case of Qwen4 35B A3B, TODO PROMPTS FASTER? TOKENS SLOWER? WHAT SIZE MODEL?

## Why no Tiny Chestnut or tinygrad?

Earlier this year, tiny released the [Chestnut](https://comma.ai/shop/chestnut), their own self-contained USB3.2/4 to PCIe eGPU Dock, using the same ASM2464PD chip as my JMT dock. I bought one, but quickly found out the [open source firmware](https://github.com/tinygrad/asm2464pd-firmware/) it ships [only supports USB3 right now](https://www.storminthecastle.com/posts/chestnut_5090/).

To get any of the Windfall features working, it _has_ to run through a USB4 PCIe tunnel. Even if everything could run over USB3, the performance for anything outside of on-card LLMs would be pretty poor; the tunnel would be [under 1 GB/sec](https://github.com/eFiniLan/chestnut-tools) versus 3 GB/sec with PCIe over USB4.

It's also more expensive, and is only made to work with [tinygrad](https://github.com/tinygrad/tinygrad).

The Dock is nice if you want to work with Comma.ai or tinygrad, and it has a nifty power supply setup for smaller GPUs, but it's not ideal for Windfall, even if you flash ASMedia's firmware to the chip for USB4 support.

## Fixing macOS Bugs

One interesting aside: I bought one of the first LG 4K monitors when it was sub-$500 a few years back, and used it on a number of Macs. It still works great to this day—but a couple years ago, after some major macOS update (maybe 10.15 or 26?), it had an annoying problem: whenever it was plugged in via DisplayPort, it would beep as if it were waking up every 30 seconds or so, when my Mac had the display off but was not sleeping.

The only way to silence it was to turn it off. So for a few months I would manually turn off the monitor every time I went away from the computer. This got annoying (first-world problem, I know), so I eventually upgraded to a ProArt monitor that didn't have the problem (thankfully).

{{< figure
  src="displayport-lg-monitor-beep-sleep-macos-bugfix.jpg"
  alt="Fixing an LG DisplayPort and macOS wake beep bug with Windfall"
  width="700"
  height="auto"
  class="insert-image"
>}}

I've used the LG as a test monitor since then, but never daily. During the course of my Windfall testing, I noticed it doing the same beep-cycling when connected to one of the GPUs under test.

I told Claude about it, and a couple minutes later, it got the driver to [set the right command for display sleep](https://github.com/geerlingguy/windfall/pull/296).

Now, I'm not sure if this bug was fixed in macOS proper, since it's been a couple years since I used this particular display with my Mac... but that single experience makes me want to run an OS and firmware stack that I can hack on myself, just for the fact little bugs like that can be stomped out immediately with a patch, rather than throwing a [Radar](https://apple.fandom.com/wiki/Radar) into the abyss and hoping someday the bug would be fixed.

There were probably a dozen or so other bugs (some self-inflicted) I encountered, including [this fun ColorSync profile bug](https://github.com/getroundhouse/roundhouse/pull/3743) adding stutters to rendering every 5 seconds, or [this one](https://github.com/geerlingguy/macos-on-ampere/pull/220) that caused all AppKit app launches to hang for 5s due to a missing `DeviceEnclosureColor`!

## Pi 5 and every other Arm system

Since publishing my last blog post, I've seen some incredible developments:

  - [Pectin](https://github.com/Cosmo/pectin) and [Malum](https://github.com/Cam396/ProjectMalum) have increased their performance on the Pi 5 _exponentially_
  - [Pi 5 Wake On LAN and (light) Sleep have been implemented in macOS](TODO)[^wakeonlan]
  - [macOS on a Mikrotik switch](https://x.com/sirbryan/status/2138064137259499852)
  - [macOS on a Pi handheld](https://x.com/MinimalismtoMax/status/2138108713336742272)
  - [macOS on an Orange Pi 6 (CIX P1)](https://x.com/_uwu_cocoa/status/2137322792316215346)
  - [Anathema, for macOS 27 on x86](https://www.reddit.com/r/hackintosh/comments/1yvdmm2/hello_from_anathema/)
  - [macOS on a Pi 3 B with a Touchscreen](https://x.com/msfbeast007/status/2137542412872663388)

Not all of these projects are running Apple's XNU kernel bare metal like Pectin and Malum, but they're all bringing macOS into new places and environments that are ripe for experimentation. It feels like many walled gardens will not be so walled in the future, as hobbyists poke holes in the hedges.

Services like iCloud and the App Store ecosystem still have tighter controls, but fortunately, most of the things I do on my Mac can be done without touching those services. If I could get Final Cut Pro running on the Thelio Astra, I'd seriously consider trying it as my main workstation. Single core performance is a bit lacking, but it's fun to throw 128 cores at a problem, despite the power draw :)

[^dell]: I didn't buy this GPU, it is part of a system on loan from Dell. I yanked it out of a Precision tower they're loaning for AI benchmarking, to see if I could get it running on my Mac.

[^wakeonlan]: Wake On LAN was hinted at early in Pi 5's launch cycle, but _to this day_ has not been implemented in Pi OS. Unfortunately, you can't get Suspend-to-RAM working with this because there's no interrupt pin between the RP1's Ethernet and the BCM2712 (AFAICT), but at least light sleep works, and USB + WOL can wake the 'Apple Pi'.
