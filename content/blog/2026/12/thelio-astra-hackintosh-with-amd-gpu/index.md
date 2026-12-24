---
date: '2026-12-24T09:00:00-06:00'
tags: ['hackintosh', 'mac', 'arm', 'raspberry pi', 'youtube', 'video', 'pectin', 'malum', 'open source', 'windfall', 'gpu', 'system76', 'thelio astra', 'ampere']
title: 'An Arm Hackintosh with a Metal driver for AMD RDNA3 GPUs'
slug: 'thelio-astra-hackintosh-with-amd-gpu'
---
{{< figure
  src="thelio-astra-macos-hackintosh-hero.jpg"
  alt="System76 Thelio Astra Arm Ampere Altra Max Workstation running macOS"
  width="700"
  height="auto"
  class="insert-image"
>}}

This is a Mac.

Well... it's actually a Thelio Astra running an Ampere Altra Max 128-core CPU... but it's [booting macOS 27 natively](https://github.com/geerlingguy/macos-on-ampere). It's the Mac Pro I always wanted: arm64 with UEFI, 128 CPU cores (with a socketed CPU!), 8x DDR4 RAM slots, NVMe expansion, dual 25 Gbps SFP28 Ethernet[^sfp], and 128 lanes of PCIe.

In the video I published on my YouTube channel today, I show it _and a Raspberry Pi 5_ booting macOS with custom Metal drivers for a variety of discrete AMD GPUs[^amd]—as well as Metal for the Pi's own VideoCore VII GPU!

An AMD RX 580 on the Pi beats the base model M4 Mac mini in token generation on smaller LLMs like Llama 3.2 3B. And an AMD RX 6700 XT in the Thelio Astra [beats an M4 Pro in Metal compute](https://browser.geekbench.com/v7/gpu/compare/536071?baseline=534638):

{{< figure
  src="thelio-astra-rx-6700-xt-metal-compute.jpeg"
  alt="System76 Thelio Astra Metal GPU Compute score with RX 6700 XT"
  width="700"
  height="auto"
  class="insert-image"
>}}

Since posting this [teaser on Level 2 Jeff](https://www.youtube.com/watch?v=L3oUDz2OC5E), I've been working with the maintainers of [Pectin](https://github.com/Cosmo/pectin) and [Project Malum](https://github.com/Cam396/ProjectMalum) to get [Xcode and the iPhone simulator working](https://x.com/camtheclarinet/status/2134862778464624873), 126 of 128 CPU cores on the Astra, 200k IOPS on an NVMe SSD, 120 Hz dual-display support on the Pi's GPU—even _Rosetta_ works (somewhat).

It's not as smooth as Apple's own hardware, but if you like tinkering, Hackintosh 2.0 (Arm edition) is finally here: Apple's XNU kernel running bare metal on Arm systems without Apple Silicon.

There are plenty of caveats: none of this is supported by Apple, you have to turn off [SIP](https://support.apple.com/guide/security/system-integrity-protection-secb7ea06b49/web), and you won't get things like the Apple TV, Messages or Apple Music running—at least, not _yet_.

<div class="yt-embed">
  <style>.embed-container { position: relative; padding-bottom: 56.25%; height: 0; overflow: hidden; max-width: 100%; } .embed-container iframe, .embed-container object, .embed-container embed { position: absolute; top: 0; left: 0; width: 100%; height: 100%; }</style><div class='embed-container'><iframe src='https://www.youtube.com/embed/0pWoH1fNruA' frameborder='0' allowfullscreen></iframe></div>
</div>

## How well does it work?

Based on [@maccosmo's post](https://x.com/maccosmo/status/2135819393112383917), you'd think it's running silky smooth in all scenarios. (Below is a preview of the longer video in his post.)

<div style="text-align: center;">
<video style="max-width: 95%; width: 640px; height: auto;" autoplay loop muted>
  <source src="./pectin-intro-video.mp4" type="video/mp4" />
  Your browser does not support the video tag.
</video>
</div>

Much of the macOS UI _is_ pretty smooth. But due to the anemic Arm cores used on the Pi 5 and Thelio Astra, it's not as 'snappy' as Apple Silicon. Most apps launch slowly—the number of bounces reminds me of the early OS X days, when Steve Jobs would talk about [how many bounces it took to launch Internet Explorer](https://youtu.be/6KJZLiic2F8?t=3564).

Also, the Pi gets a boost with overclocks. My own testing was all done stock, but the Pectin demo above was recorded on a Pi running at a _much_ higher CPU/GPU overclock.

Not everything is accelerated, though. We've run into bugs with Safari's Metal acceleration, so some parts of the UI still hit the CPU. When that happens, it's sluggish. The included Weather app is especially heavy, though [we're making progress](https://github.com/Cosmo/pectin/pull/47) supporting all the fancy features like rendering precipitation.

{{< figure
  src="macos-janky-desktop-windows-ghosting.jpg"
  alt="Janky desktop on macOS with ghosting windows"
  width="700"
  height="auto"
  class="insert-image"
>}}

A lot of the GPU testing I did resulted in screens like the above, where background windows were 'ghosting', corners of windows turned black, or bits of Glass UI effects would turn translucent. But throwing the errors and logs at Claude made short work of it.

{{< figure
  src="xcode-compiling-app-macos-thelio-astra.jpg"
  alt="Xcode compiling an app on the Thelio Astra"
  width="700"
  height="auto"
  class="insert-image"
>}}

After a week debugging a few hundred rendering issues, almost every app works flawlessly, even if a few still don't get Metal speedups. I was able to build my [BetterSystemSettings](https://github.com/geerlingguy/BetterSystemSettings) app in Xcode without issue.

## 128 CPU Cores on a Mac?

I also wanted to see if I could take advantage of all the Thelio Astra's 128 CPU cores and 512 GB of DDR4 ECC RAM.

The CPU cores, at least, are far beyond the number of cores (36) in the [M5 Ultra](https://www.apple.com/mac-studio/). But I found out Apple has a [hardcoded limit](https://github.com/apple-oss-distributions/xnu/blob/xnu-12377.121.6/osfmk/arm/cpu_data_internal.h#L64) of 64 cores that's been there for years, and getting beyond that limit required a little XNU kernel hacking.

{{< figure
  src="126-core-thelio-astra-macos-activity-monitor.jpg"
  alt="126 Cores on a Mac on the Thelio Astra in Activity Monitor"
  width="700"
  height="auto"
  class="insert-image"
>}}

126 cores achieved [1.5 Teraflops on the CPU](https://github.com/geerlingguy/top500-benchmark/issues/104) (FP64) running my [top500 HPL benchmark](https://github.com/geerlingguy/top500-benchmark). That's not far off the [_1.6_ Teraflops](https://github.com/geerlingguy/top500-benchmark/issues/44) I get from all 128 cores in Linux. A single M3 Ultra I [tested last year](https://github.com/geerlingguy/top500-benchmark/issues/89) got up to 1.3 Tflops, but I haven't measured an M5 Ultra machine, so I'm not sure what Mac would hold the record for fastest FP64 performance on its CPU... It's funny how neither Linux nor [Windows](https://www.jeffgeerling.com/blog/2025/system76-built-fastest-windows-arm-pc/) are bothered by 100+ CPU cores, but the Mac requires some kernel hacking!

## CPU Benchmarks

{{< carousel >}}
![HPL Linpack Benchmark results](benchmarks/hpl-linpack.png)
![Geekbench 7 Single Core Benchmark results](benchmarks/geekbench-7-single-core.png)
![Geekbench 7 Multi Core Benchmark results](benchmarks/geekbench-7-multi-core.png)
![Cinebench 2026 Single Thread Benchmark results](benchmarks/cinebench-2026-single-thread.png)
![Cinebench 2026 Multi Thread Benchmark results](benchmarks/cinebench-2026-multi-thread.png)
{{< /carousel >}}

I ran a variety of benchmarks to get a feel for the system. Individual CPU cores are not that impressive (only slightly faster than a Pi 5's A76 cores), but for highly parallel workloads, 64-126 Neoverse N1 cores best all the lower-end Apple Silicon SKUs, and are neck in neck with 32-36 of the fastest Apple Silicon cores.

## GPU Benchmarks

The CPU is one thing, but the more fun part of running Ampere hardware for a Hackintosh is access to 128 lanes of PCIe Gen 4, on an ASRock Rack motherboard that exposes it all to me.

Thunderbolt 5 only hits 120 Gbps for displays—PCIe tunneling maxes out at just 64 Gbps (PCIe Gen 4 x4). But the PCIe Gen 4 x16 slots on the Thelio Astra each hit **252 Gbps**. That means no matter how expensive your eGPU dock is, you won't get _nearly_ the same bandwidth. M-series chips, of course, have on-chip memory, so their built-in GPUs don't need that bus. But lower-end Apple Silicon memory speed is a far cry from modern GDDR6 and GDDR7 VRAM on newer discrete GPUs.

To harness the power of discrete AMD GPUs on macOS on Arm, now that I finally have a workstation with PCIe slots[^macpro], I vibecoded a native Arm Metal driver for AMD GPUs, and named it [Windfall](https://github.com/geerlingguy/windfall)[^windfall].

Windfall works with either Pectin or Project Malum, and adds support for any Polaris-class card, at least in theory.

{{< figure
  src="benchmarks/geekbench-7-metal.png"
  alt="Geekbench 7 Metal Benchmarks"
  width="700"
  height="auto"
  class="insert-image"
>}}

Geekbench has its flaws as a benchmarking tool, but it often uncovers bugs in GPU drivers and faults in accelerators like NEON on Arm. And this time was no exception—fixing just a few Metal driver bugs increased the score by an order of magnitude!

As you can see, the same GPU performs a bit worse on the Pi than the Astra, and that comes down to PCIe bandwidth. The Pi's single PCIe Gen 3 x1 lane (8 GT/s) can't keep up with the Astra's PCIe Gen 4 x16 (16 GT/s) for tests that require copies across the bus.

I've already added support for some RDNA3-generation AMD GPUs, and will be testing RDNA4 GPUs with even higher bandwidth, so I expect to compete at least closer to the M3 Ultra at some point, in terms of raw Metal performance.

And even on these older AMD GPUs, their memory bandwidth drastically increases LLM performance:

{{< carousel >}}
![Benchmark Results: Llama 3.2 1B prompt processing](benchmarks/llama-3-2-1b-prompt-processing.png)
![Benchmark Results: Llama 3.2 1B text generation](benchmarks/llama-3-2-1b-text-generation.png)
![Benchmark Results: Llama 3.2 3B prompt processing](benchmarks/llama-3-2-3b-prompt-processing.png)
![Benchmark Results: Llama 3.2 3B text generation](benchmarks/llama-3-2-3b-text-generation.png)
![Benchmark Results: Qwen4 35B A3B prompt processing](benchmarks/qwen4-35b-a3b-prompt-processing.png)
![Benchmark Results: Qwen4 35B A3B text generation](benchmarks/qwen4-35b-a3b-text-generation.png)
{{< /carousel >}}

I ran a number of models with `llama-bench`, including the just-released Qwen4 35B A3B MoE model, and the results above show how more than just raw GPU/VRAM performance matters. On the Pi, its starved PCIe bus cripples certain LLM layouts, when you can't fit _everything_ in the GPU's own VRAM.

And the M3 Ultra (I haven't had a chance to test on an M5 Ultra, sorry) trounces these cards in prompt processing, and ekes out a smaller victory for text generation.

I was surprised to have llama.cpp working so easily with this driver. UI rendering bugs took _much_ more time to resolve than the few tweaks I had to make for accelerated compute.

## Remote Access

{{< figure
  src="remote-access-setup-macos-raspberry-pi-egpu-dock.jpg"
  alt="Remote access IP KVM setup with switches and Fingerbot for Raspberry Pi eGPU and macOS testing"
  width="700"
  height="auto"
  class="insert-image"
>}}

I've always tried optimizing my hardware testing setups for easier remote access, and this time I finally took it all the way. Pictured above:

  1. Raspberry Pi 5 (with a [HackerGadgets M.2 HAT](https://hackergadgets.com/products/nvme-hat-2242), and an [M.2 to Oculink redriver](https://amzn.to/47yPrwP))
  2. [GLiNet Comet KVM](https://link.amazon/B08lPgpMD) (necessary for controlling #4)
  3. [JetKVM](https://jetkvm.com/jetkvm)
  4. [GLiNet Fingerbot](https://link.amazon/B0hai2kiM) (to push the [Minisforum DEG1 eGPU dock](https://link.amazon/B0hHoG7Xu)'s power button)
  5. [ThirdReality Zigbee Smart Outlets](https://link.amazon/B09qSoz8U) (for power monitoring and remote power control)
  6. (Not indicated, under #5) [Raspberry Pi Debug Probe](https://www.raspberrypi.com/products/debug-probe/)

There are a couple things still lacking, but with this setup I can recover from almost _any_ failure scenario on the Pi or GPU, from anywhere[^vpn].

The Thelio Astra is a lot easier owing to its built-in server BMC (Baseboard Management Controller), which runs independent of the rest of the system, but I can replicate almost all that functionality with the gear above, for almost any hardware under test.

I wish I could find a pre-built Fingerbot that just works with Home Assistant, because the GLiNet Comet isn't my favorite standalone IP KVM, but I used the JetKVM, plugged into the HDMI output on the eGPU, to remotely debug its output.

{{< figure
  src="claude-code-control-jetkvm-mcp-pi-macos.jpg"
  alt="Claude Code remote controlling a JetKVM with MCP for macOS on Pi"
  width="700"
  height="auto"
  class="insert-image"
>}}

The other _extremely_ useful feature was JetKVM's [built-in MCP server](https://jetkvm.com/agents). I could connect it directly to AI harnesses, and allow them fine-grained control over viewing or controlling the attached system, or even managing the JetKVM itself!

Between UART debugging via the Pi Debug Probe, Ethernet/SSH for most management, and a smart outlet I can power cycle in case of extreme failure, the only thing I _didn't_ have remote control over was the boot media. If the USB SSD running macOS failed, I'd have to swap it out. I just received a [potential solution](https://x.com/bretweber/status/2120868558779400484?Ki=53G2HSRx0EmoY2FgLQo&s=20) in the mail, so I'm excited to see if that fixes that final flaw.

## Is it useful? (Conclusion)

I'm often asked: why do this? What use is there for macOS on a Pi, or a Hackintosh workstation?

It scratches an itch for me: getting hardware working in ways it was never intended, and then seeing how much performance I can squeeze out of it. Even better when it's older hardware that might get new life!

More practically, there are two use cases where I think this setup could be useful:

  1. Hardware-isolated macOS CI: I did most of my testing with a $175 8GB Pi 5 (I bought mine back when they were $80!), and for a tiny CI runner or app builder, that's not bad compared to a used M1 Mac mini (and much nicer than a new M4/M6!). It's obviously a lot slower, but speed isn't always everything.
  2. Experimenting with 126 Arm cores and 128 lanes of PCIe on a Mac (I wish Apple still made Mac Pros like they used to...).

Running Linux on these machines is easier and probably more efficient. But macOS does have more UI polish than any Linux distro I've used.

I don't think a ton of people will build a Hackintosh like mine. But I still take joy in the return of the Hackintosh—this time on Arm.

Resources:

  - Pectin: https://github.com/Cosmo/pectin
  - Project Malum: https://github.com/Cam396/ProjectMalum
  - Windfall (AMD Metal Driver): https://github.com/geerlingguy/windfall
  - macOS on Ampere: https://github.com/geerlingguy/macos-on-ampere

[^sfp]: The NIC driving the SFP28 ports, I haven't tested on macOS yet... but as stated in my [Mac Studio Cluster post](/blog/2025/15-tb-vram-on-mac-studio-rdma-over-thunderbolt-5/), I hate that Apple doesn't have any 'professional' networking interconnects for their high-end workstations. RJ45 for 10 GbE and Thunderbolt with no cable retention don't cut it anymore!

[^amd]: Polaris, RDNA2, and, just last evening, RDNA3—which was never supported by Apple themselves! See the [Windfall README](https://github.com/geerlingguy/windfall) for compatibility notes.

[^macpro]: I never could justify buying a Mac Pro with Apple Silicon, but if I can get time on one, I'd love to see if Windfall works on one!

[^windfall]: Windfall: an apple or other fruit blown down from a tree or bush by the wind. Just like windfall apples can be repurposed into cider or feed, old GPUs can be repurposed for use running small LLMs or crazy experiments.

[^vpn]: I have a private WireGuard VPN setup, and just recently added a 5G backup Internet connection on my OPNsense router. Outside of extended power outages, this setup is extremely robust.
