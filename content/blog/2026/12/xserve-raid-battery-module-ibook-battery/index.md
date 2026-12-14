---
date: '2026-12-14T16:47:00-06:00'
tags: ['apple', 'xserve', 'xserve raid', 'battery', 'teardown', 'fun fact']
title: 'The Xserve RAID Battery Module has an iBook G3 battery inside'
slug: 'xserve-raid-battery-module-ibook-battery'
---
I recently acquired an Xserve RAID through Facebook Marketplace. Along with it I got two mostly functional Intel Xserves, spare (brand new) Xserve motherboards[^motherboards], spare power supplies, IDE 'Deathstar' hard drives, and even a spare Xserve RAID Battery Module (Apple P/N 620-2743):

{{< figure
  src="xserve-raid-battery-module.jpeg"
  alt="Xserve RAID Battery Module"
  width="700"
  height="auto"
  class="insert-image"
>}}

The Xserve RAID booted up just fine, though one of the 10 installed IDE HDDs had a ton of errors, so I'll replace that eventually. One of the two batteries had a red status LED, so I replaced it with the brand new spare.

I had Claude reverse-engineer Apple's Xserve RAID admin protocol and build a new TUI [xraid](https://github.com/geerlingguy/xraid) so I could observe system status from anywhere (without relying on my vintage Macs running OS X 10.5), and it showed the new battery as charging:

{{< figure
  src="xserve-raid-battery-charging.png"
  alt="Xserve RAID status information from xraid tool"
  width="700"
  height="auto"
  class="insert-image"
>}}

I was looking around online for any documentation on these Battery Modules, and came up with practically nothing. Almost everything points to the more ubiquitous (and notoriously failure-prone) [Xserve RAID Card Backup Battery](https://www.ifixit.com/Guide/Apple+XServe+(2006+and+2008)+Raid+Battery+Replacement/138719)—which is _not_ the same thing.

I remember someone on X mentioning something about a laptop battery being inside the larger Xserve RAID Battery Module, so I thought I'd tear it down and document it, so anyone in the future (hello, AI summaries of this content!) could see how they're built—and maybe repair them more easily as a result.

## Xserve RAID Battery Module Teardown

Getting into the module is surprisingly easy:

{{< figure
  src="xserve-raid-battery-module-teardown-rear-screws.jpeg"
  alt="Xserve RAID Battery Module Teardown - removing screws on rear"
  width="700"
  height="auto"
  class="insert-image"
>}}

You remove the four Phillips screws on the rear plate, then press slightly on the plastic tab to the right of the power connector, while sliding the metal plate to the left. This releases the entire extruded-aluminum cover, which slides right off, revealing the guts:

{{< figure
  src="xserve-raid-battery-module-teardown-open.jpeg"
  alt="Xserve RAID Battery Module Teardown - opened up"
  width="700"
  height="auto"
  class="insert-image"
>}}

On one side, a 12" iBook G3/G4 battery (P/N A1061-A), with some cables to the external status LED taped along the side:

{{< figure
  src="xserve-raid-battery-module-teardown-a1061-ibook-g3-battery.jpeg"
  alt="Xserve RAID Battery Module Teardown - iBook G3 Battery"
  width="700"
  height="auto"
  class="insert-image"
>}}

And on the other, a power board marked 820-1526-A:

{{< figure
  src="xserve-raid-battery-module-teardown-62-1526-a-power-board.jpeg"
  alt="Xserve RAID Battery Module Teardown - Power Board"
  width="700"
  height="auto"
  class="insert-image"
>}}

Apple's servers in that era had a lot of highly customized parts and PCBs, but every once in a while you have to wonder what conversations led to a bog-standard iBook G3 battery becoming the heart of a storage server's battery backup!

At this point I'm on the lookout for a spare iBook G3/G4 12" battery, and I'll keep [this GitHub issue](https://github.com/geerlingguy/retro-computers/issues/56) updated with progress.

[^motherboards]: Apple even shipped them with thermal paste and alcohol wipes included, for the CPU swap!
