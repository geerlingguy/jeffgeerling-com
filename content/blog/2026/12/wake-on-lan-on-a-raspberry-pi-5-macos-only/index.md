---
date: '2026-12-30T12:00:00-06:00'
tags: ['wake on lan', 'raspberry pi', 'pi 5', 'pectin', 'macos', 'mac']
title: 'Wake-on-LAN on a Raspberry Pi 5 (macOS only)'
slug: 'wake-on-lan-on-a-raspberry-pi-5-macos-only'
---
[Pectin](https://github.com/Cosmo/pectin) and [Project Malum](https://github.com/Cam396/ProjectMalum) (which let you run macOS on a Pi 5) both added [Sleep](https://github.com/Cosmo/pectin/blob/f2a81c1c2155b6d518d06073fb5ff000316802bc/docs/runtime.md#sleep) and [Wake-on-LAN](https://github.com/Cosmo/pectin/blob/f2a81c1c2155b6d518d06073fb5ff000316802bc/docs/runtime.md#wake-on-lan) support.

{{< figure
  src="macos-sleep-menu-item.jpeg"
  alt="macOS Sleep menu item selected on Pi 5 running Pectin"
  width="700"
  height="auto"
  class="insert-image"
>}}

Wake-on-LAN (WoL) allows computers to be woken from sleep (or in some cases, booted from poweroff) when a 'magic packet' is sent to the computer's Ethernet port.

The Raspberry Pi 5's RP1 chip can be powered even when the main SoC is powered down, and is where the Ethernet 'GEM' is located, which responds to these packets.

Unfortunately, even though a [pin exists to wake the BCM2712 from RP1 GPIO47 (`2712_WAKE`)](https://raw.githubusercontent.com/raspberrypi/linux/rpi-6.12.y/arch/arm64/boot/dts/broadcom/bcm2712-rpi-5-b.dts), it looks like firmware support is needed for that pin to do anything[^firmware].

Over on the Pi forums, [cleverca22 suggested a workaround for WoL support](https://forums.raspberrypi.com/viewtopic.php?t=361644#p2189471), and it looks like that's precisely [what Pectin did](https://github.com/Cosmo/pectin/commit/9e59229e0e581b87b4129e996f64ad2cf053a4de). Basically, leave the power-hungry BCM2712 powered up, but in idle, and wake it over PCIe instead of the `2712_WAKE` pin.

Raspberry Pi never implemented WoL in Pi OS (you can check with `ethtool eth0 | grep Wake-on`), but Pectin has, and so I'm testing it.

## Testing Sleep

The first test of sleep didn't go so well. I selected 'Sleep' from the Apple menu, and the external display went off, and I couldn't SSH into or ping the Pi anymore... but power measured at the wall read _higher_ than when the Pi was idle:

{{< figure
  src="pectin-sleep-more-power.png"
  alt="Pectin using more power at sleep than idle"
  width="700"
  height="auto"
  class="insert-image"
>}}

The problem is—especially on my Pi with multiple USB peripherals and an eGPU off the PCIe bus—the CPU is only one part of the power draw, and that's basically the only thing being put in idle. I did find a [bug](https://github.com/Cosmo/pectin/pull/93) that held CPU0 at 100% utilization during sleep. Even with that fixed, though, power draw is still about the same as idle.

Unlike the Pi's [Suspend-to-RAM](/blog/2026/pi-5-suspend-to-ram/) mode, Pectin's sleep is more like a 'light nap', and in my case, it doesn't even save power—except in the case of an external monitor going into its powersave mode. But that can be done by having the screen go blank after a while, without any sleep mode.

However, assuming we could get better sleep mode performance, I wanted to test the headline feature: Wake-on-LAN.

## Testing Wake-on-LAN

To test Wake-on-LAN, you can send a magic packet to the MAC address of the computer you're trying to wake:

```
python3 -c 'import socket; s=socket.socket(socket.AF_INET,socket.SOCK_DGRAM); s.setsockopt(socket.SOL_SOCKET,socket.SO_BROADCAST,1); s.sendto(b"\xff"*6+bytes.fromhex("b827ebae743b")*16,("10.0.2.255",9))'
```

You could also use a utility like [`wakeonlan`](https://formulae.brew.sh/formula/wakeonlan) or an app like [WakeOnCommand](https://software.doogul.com/woc/) if you want something a little simpler.

The magic packet is received by the RP1 and triggers a wake, which looks like this in the Pi's UART:

```
[EL2 sleep] woken by interrupt 0x00000000000000a6
[BREADCRUMB] id=0x0000000000006100 a0=0x000000010800ffff a1=0x00000061000000f0
[[LBREADCRUMB] id=0x00000000000006100 ua0=x0xf000000010800ffff[BRE0xw0R0M0061d=00000f0
000006100 a0a=0x000000010800fffff a1=0x000000e6MB1u000000f0
000000003 0t a0==x0ff0ffffffffffff a
                                    =0x00000061000000f0
```

It doesn't wake up any connected displays, though; if you want to do that remotely, you also need to SSH in and run something like:

```
caffeinate -u -t 5
```

In testing, I also discovered sleep will not start if you have an active SSH session going. To override that setting in macOS:

```
sudo pmset -a ttyskeepawake 0
```

## Why is this not in Pi OS?

The first question I had when I saw WoL support added in Pectin was 'why is this feature not supported in Pi OS?'

After testing the feature for a few hours, I think the answer's obvious: without the firmware supporting the RP1-to-BCM2712 wake over GPIO, there's no substantial power benefit, since almost everything on the Pi remains powered up.

The Pi's new Suspend-to-RAM mode is much better for power savings, but AFAICT will never support Wake-on-LAN, due to the wake pin problem highlighted earlier.

Hopefully the Pi 6 (which is likely [not coming until 2028](/blog/2026/news-about-raspberry-pi-6-and-microcontroller-development/)) will support it out of the box.

[^firmware]: Even with firmware support, I'm not certain if it would work. The power management on the board might have some other bug preventing RP1 being powered on correctly with the BCM2712 off.
