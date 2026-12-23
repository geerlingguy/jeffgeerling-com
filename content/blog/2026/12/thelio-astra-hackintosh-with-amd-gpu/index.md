---
date: '2026-12-24T09:00:00-06:00'
tags: ['tag_here']
title: 'I built an Arm Hackintosh with a Metal AMD GPU driver'
slug: 'thelio-astra-hackintosh-with-amd-gpu'
---
{{< figure
  src="thelio-astra-macos-hackintosh-hero.jpg"
  alt="System76 Thelio Astra Arm Ampere Altra Max Workstation running macOS"
  width="700"
  height="auto"
  class="insert-image"
>}}

This is a Mac. Well, actually it's a Thelio Astra running an Ampere Altra Max 128-core CPU... but it's booting macOS 27 natively.

And in the video I published on my YouTube channel today, I show it _and a Raspberry Pi 5_ booting macOS with custom Metal drivers for the VideoCore VII GPU built into the Pi 5's SoC, as well as a custom Metal AMD GPU driver that runs on Arm with full Compute and graphics acceleration!

With an AMD RX 580 on the Pi, I can beat the base model M4 Mac mini in token generation on models that fit in the 8 GB of VRAM on the card. And with an AMD RX 6700 XT in the Thelio Astra, I can [beat an M4 Pro in Metal compute](https://browser.geekbench.com/v7/gpu/compare/536071?baseline=534638) (as measured by Geekbench 7):

{{< figure
  src="thelio-astra-rx-6700-xt-metal-compute.jpeg"
  alt="System76 Thelio Astra Metal GPU Compute score with RX 6700 XT"
  width="700"
  height="auto"
  class="insert-image"
>}}

TODO...

And since I posted my first [teaser video](https://www.youtube.com/watch?v=L3oUDz2OC5E), we now have [Xcode and the iPhone simulator running](https://x.com/camtheclarinet/status/2134862778464624873), I got 64 of 128 CPU cores up for almost a teraflop of CPU, SSDs are faster, we have a buttery smooth 60 Hertz desktop, and even _Rosetta_ works, well, somewhat!

I mean, none of this is gonna be as nice as running it on Apple's own hardware, but if you like tinkering, the era of Hackintosh 2.0 is just beginning. And no, this isn't emulation, this is Apple's XNU kernel running natively on other Arm systems that don't have Apple Silicon.

Before you try it though, there are plenty of caveats: none of this is supported by Apple, you have to turn off a lotta security protections to get it to work, and you won't get things like the Apple TV, Messages or Apple Music running—at least, not yet.

<div class="yt-embed">
  <style>.embed-container { position: relative; padding-bottom: 56.25%; height: 0; overflow: hidden; max-width: 100%; } .embed-container iframe, .embed-container object, .embed-container embed { position: absolute; top: 0; left: 0; width: 100%; height: 100%; }</style><div class='embed-container'><iframe src='https://www.youtube.com/embed/0pWoH1fNruA' frameborder='0' allowfullscreen></iframe></div>
</div>

## What is it

But how did I do this? Well, I found out about [Project Malum](https://github.com/Cam396/ProjectMalum) a couple weeks ago, but the only proof was this [one screenshot](https://x.com/camtheclarinet/status/2130188036940165432), showing a slightly broken desktop layout. But that was promising. I spent a couple days last week just getting that to work, and... well... it _worked_. But just like a lot of my early Pi GPU stuff, it was _really_ janky.

But that same day, I found out about [Pectin](https://github.com/Cosmo/pectin), another project that was doing a lotta the same stuff, but focused more on polishing up Metal performance on the Pi's own GPU. _That_ got me a smoother desktop.

But over the course of the past week we went from that to _this_, with pretty much everything usable, if a little slow sometimes. I mean, a Raspberry Pi only has four slow CPU cores. And it's not like the VideoCore GPU on here's a 5070.

BUT, that's when I had two thoughts:

First, the Thelio Astra has _128_ CPU cores in it. That's 32x more than a Pi, and _4x_ as many as the beefiest Mac Studio. Could I use all those cores and make the world's fastest not-Mac-Pro? And second, we have real PCI Express. Could I plug in an AMD GPU and get _it_ to accelerate things faster than the Pi's own chip?

The answer to that is _yes_. And before I explain more about _how_ it works, let me show you.

## How well does it work?

First of all, the UI is pretty smooth at this point. Some things are a little slow, like when I launch a heavier app, it takes a few bounces. It kinda reminds me of the early OS X days, when Steve Jobs would talk about how many bounces it took to launch, like, [Internet Explorer](https://youtu.be/6KJZLiic2F8?t=3564).

[CLIP: IE]

But anyway, at least all the simpler apps, and even some heavier ones, work well. Safari loads most web pages without a hitch, and it's funny... some of the simplest things actually turned out to be the most complex, like Safari's URL bar would keep having weird issues because it's rendered differently than the rest of the UI.

Anyway, the process _getting_ to that point involved a lotta boots that looked like this, with colors blotchy and a lot of artifacts. And sometimes it would boot into some glitchy thing like this until the GPU was initialized.

But I also wanted to see how fast I could go, on the Thelio Astra. It actually has _128_ CPU cores in it, which is almost four times as much as the beefiest Mac you could ever buy, the [M5 Ultra](https://www.apple.com/mac-studio/). In the course of trying to _use_ all the Astra's cores, I found out Apple has a hardcoded limit of 64 cores that's been there for years, and there was no way I could override it, because it touches code _everywhere_.

BUT, letting AI have at the code for a while, I did break through the VM-based 32 core limit Apple has. So I was able to get _half_ the CPU on this thing running.

That got me 770 Gigaflops running my HPL test, under macOS on the Astra. Of course, if I boot into Linux, I can more get _twice_ that, 1.6 _Teraflops_. _Also_, the M3 Ultra I tested last year got up to 1.3, so it's not like this desktop's the fastest in the world... But it would be nice if Apple let me unleash _all_ the beast inside here. I mean, I could do it in Windows...

{{< carousel >}}
![HPL Linpack Benchmark results](benchmarks/hpl-linpack.png)
![Geekbench 7 Single Core Benchmark results](benchmarks/geekbench-7-single-core.png)
![Geekbench 7 Multi Core Benchmark results](benchmarks/geekbench-7-multi-core.png)
![Cinebench 2026 Single Thread Benchmark results](benchmarks/cinebench-2026-single-thread.png)
![Cinebench 2026 Multi Thread Benchmark results](benchmarks/cinebench-2026-multi-thread.png)
{{< /carousel >}}

Anyway, I also ran Geekbench, Cinebench, and some NVMe benchmarks, and I'm showing you those numbers now. The key here isn't necessarily the raw performance—I mean, for the NVMe I was using an adapter that made it 4x slower. But it's more that I'm running benchmarks and getting workstation-class results, running macOS on a computer that was never built for it.

In fact, I'm pretty confident saying this is the first and probably _only_ Arm PC that's run Linux, macOS, _and_ Windows, booting natively with more than 36 CPU cores.

Anyway, like I mentioned earlier, the maintainers of the two projects I've been pulling from, Pectin and Project Malum, are plugging away at tons of work, like Rosetta, Metal features, and other hardware support.

## GPUs on Macs that aren't Macs

But for _me_, the main thing I wanted to do is get a graphics card running on modern macOS, and not just running LLMs. I wanted full graphics performance.

Now back in the old days, with like G4s and G5s, Apple actually included ATI, Nvidia, or AMD graphics cards in their pro workstations. So macOS still has some support built in.

Which meant, as long as I could work around the Raspberry Pi's PCI Express bus quirks, I could get an eGPU working.

And I did. Now, the way I did this isn't ideal, because the Pi's main chip is definitely _not_ a desktop-class CPU. It can't do one thing that would really help, called 'cache snooping', which allows GPUs to access system RAM, and the CPU to access the GPU's VRAM almost directly.

Instead, the Pi has to kinda route things differently, _and_ do that with only one lane of PCI Express bandwidth.

But... after toying with it with AI for a few days, I got a full driver working. And not just working, but pretty much flawless, at least for things like running LLMs and rendering the desktop.

Here are some of the numbers for AI workloads on macOS versus Linux, and the main thing you get with the bigger RX 580 is more memory bandwidth and more VRAM.

_And_, this is the crazy part, you can actually run LLMs _faster_ on this mini Hackintosh setup than you can on a base model M4 Mac mini! Is it anywhere near as efficient? Not at all. And does it take up about 5x more space on my desk? Yes.

But, I mean... this is working! That's nuts!

The next thing I was wondering is whether a system _without_ all those CPU limitations could do even better and well, yes. I spent some time swapping cards between the Thelio Astra and the Pi and came up with this.

I call this AMD GPU driver 'Windfall', after apples that are blown off apple trees in the orchard. It works with either Pectin or Project Malum, and adds support for any Polaris-class card, at least in theory.

On the Ampere, I was even able to run one of the newest local models, Qwen4 35B A3B, at 14 tokens per second, which is about twice as fast as I could get on the Altra Max's 64 cores.

And initially I was having some GPU instability issues, where it would just die in the middle of a benchmark. I underclocked it, and that fixed the problem, but I really wanted to get the full performance, so I took out the RX 580 and repasted it, and that seemed to do the trick. I went from 54 to 63 tokens per second on Llama 3.2 3B, and didn't have any issues from then on.

But even with fresh thermal paste, the RX 580's almost a decade old. Apple supported cards up to around the 6000-series in their Mac Pros. So... could we get one of _those_ running? We'll see. I have an RX 6700 XT I'll stick in here next.

## Remote Access

The one thing that allowed this all to work so quickly was how I set up all this hardware so I could recover from almost any failure without touching anything. Even if I'm not in the studio!

Like one cool feature I didn't even know the JetKVM had is MCP integration for AI tools. You can just give your AI harness a token, and it can capture screenshots, control the keyboard and mouse, and there are permissions in case you _only_ want it observing and not controlling.

And remember that thermal paste issue? On the Thelio Astra, it has a server motherboard, with a BMC that lets me remote reboot the whole system. But this GPU dock, for some reason, has to have the power button pushed to turn it back on if it breaks. I can't just control it with a smart switch or the Pi. So I put a _second_ IP KVM on here, this GLiNet Comet, and I paired it up with a fingerbot, whose sole purpose in life is to press the eGPU dock's power button.

It's wild what we can automate now!

## Is it useful? (Conclusion)

Now I keep getting asked: why do this? What use is there for macOS on a Pi, or for this crazy Hackintosh workstation?

Well, it doesn't _have_ to be useful. For me, it scratches the itch of getting hardware working in ways it was never intended. Especially hardware that might be sitting on someone's shelf and could get new life! But really, for me, just the curiosity of how far we can go is what drives me. I thought it was especially funny, after having spent years getting GPUs running on a Raspberry Pi, that AI tools kept telling me it would take weeks or months to port AMD's driver to macOS. And in reality, it took about a week.

But thinking more practically, there are two use cases where this setup might actually be useful: first, if you wanted some hardware isolation, and could run your CI workflow on a $175 Pi 5, then this could make sense for a little macOS cluster, if you don't wanna run used Mac minis. And second, if you wanted more than 36 Arm cores on a Mac, this is literally the only machine on the planet that's ever done that. At least, as far as I know. Who knows what Apple might be cooking up in their labs.

Running Linux on these machines is easier, and might even be a little more efficient. But macOS does have more UI polish overall than any Linux distro. And it's surprisingly performant, probably owing to Apple's optimizations for efficiency.

In the end, I don't think a ton of people will build a Hackintosh like this. Especially with 8 and 16 Gig Pi 5s costing so much. But if you wanted to play with full PCI Express slots on a Mac without Thunderbolt in the way, or if you wanna build a 'custom Mac Pro'... the Hackintosh has returned.

Until next time, I'm Jeff Geerling.
