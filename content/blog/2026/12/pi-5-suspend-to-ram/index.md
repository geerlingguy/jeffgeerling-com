---
date: '2026-12-07T14:50:00-06:00'
tags: ['raspberry pi', 'pi 5', 'efficiency', 'drpd', 'usb-c', 'power']
title: 'The Raspberry Pi 5 can FINALLY go to sleep'
slug: 'pi-5-suspend-to-ram'
---
{{< figure
  src="pi-5-sleep.jpg"
  alt="Pi 5 in bed sleeping"
  width="700"
  height="auto"
  class="insert-image"
>}}

The Raspberry Pi 5 _finally_ has sleep—more specifically, [Suspend to RAM](https://www.raspberrypi.com/news/suspend-to-ram-comes-to-raspberry-pi-5/). It's in beta for the Pi 5, 500, 500+, and Compute Module 5—any Pi running the BCM2712.

This has been _possible_ since launch, it just needed firmware and kernel support. I remember asking about it back when I visited the Pi headquarters in 2023. They told me it wasn't a priority at the time. Apparently 2026 is when it became a priority, and I tested how it works.

_This blog post is an edited transcript from today's video, which you can watch below:_

<div class="yt-embed">
  <style>.embed-container { position: relative; padding-bottom: 56.25%; height: 0; overflow: hidden; max-width: 100%; } .embed-container iframe, .embed-container object, .embed-container embed { position: absolute; top: 0; left: 0; width: 100%; height: 100%; }</style><div class='embed-container'><iframe src='https://www.youtube.com/embed/Aes0EE5R8S0' frameborder='0' allowfullscreen></iframe></div>
</div>

## Before - no sleep

To observe power draw, I plugged a Raspberry Pi 27W USB-C PD power adapter into port 1 on the [Dr. PD](https://www.crowdsupply.com/t76-org/dr-pd), a USB-C protocol analyzer. t76 sent me a unit to test, and it's expensive but quite useful if you do a ton of work with USB-C Power Delivery.

{{< figure
  src="drpd-pi-5-power-analyzer-usb-c-pd.jpg"
  alt="Pi 5 plugged into Dr. PD USB-C Power Analyzer"
  width="700"
  height="auto"
  class="insert-image"
>}}

During boot, my Pi got up to 3-4 watts, with spikes into 5 or 6 watts while bringing up networking. But it settled in around 2.3 watts idle, booted up to the Pi OS desktop:

{{< figure
  src="drpd-pi-idle-2.34w.jpg"
  alt="Pi 5 Idle Power Draw 2.34W"
  width="700"
  height="auto"
  class="insert-image"
>}}

If I shut it down, it goes down to 1.3 watts, which is still a lot. And that's because _by default_, the Pi is configured to work with HATs that need some power even when shut down, for compatibility reasons. I actually have a blog post showing you how to go from 1.3 watts to practically nothing, just by [changing a couple settings in the EEPROM](/blog/2023/reducing-raspberry-pi-5s-power-consumption-140x/).

## How to enable suspend to RAM

Following the directions in the Raspberry Pi blog post, I updated everything on the Pi 5 using `apt`, rebooted, then went into `raspi-config` and enabled Beta access under 'Advanced'.

Then another `apt full-upgrade` pulled in some newer packages. I rebooted, and now I have a 'Suspend' option if I choose to shut down from the Pi menu, or I can enter the command `systemctl suspend`.

It works fine, and takes maybe 2s or so to suspend. Wake takes less than 1s, but there are a few quirks—it's not sleep/hibernate like a Mac or Windows PC:

  - The power LED on the Pi just goes off. It doesn't do any pulsing or go into amber or anything like that, it's just off (this could change once it's out of beta).
  - HDMI output goes away (though plugging in a display or HDMI-CEC commands could trigger a wake)
  - The network connection (wired and WiFi) is switched off
  - USB devices lose power and can't wake the Pi (so no 'hit spacebar to wake')

The main way to wake a Pi in this state is via the power button (pressing it once wakes the Pi). You can also work with GPIO, I think, to wake the Pi, but firmware modification may be required for some things to work (since it goes through the RP1 chip).

You can also set a real-time clock (RTC) timer on the Pi's PMIC to wake the Pi, as their 5-second timelapse camera example does in the announcement blog post.

## More sleep state quirks

In terms of Wake on LAN, since Ethernet is disabled during suspend, you can't do that, but you could work around that with something like [Fakewake](https://github.com/thagrol/fakewake) and a little hardware hacking, or you could use the built-in RTC to trigger it to wake up again after a period of time.

One strange quirk I found: if I log in over SSH, I can stay logged in through a suspend and wake cycle if I don't type anything in while it's sleeping. But if I try doing anything, it'll disconnect—which is fine. Just note that you can't wake the Pi over the network, you _have_ to trigger it at the Pi.

One thing I _haven't_ tested is PCI Express. Raspberry Pi says this works with NVMe SSDs, so it _should_ just work, but if you boot from USB, that might not work; you'd have to test and see.

I also tried suspending the Pi while it was playing a YouTube video, and even doing that a couple times, the video picked right back up where it left off, WiFi reconnected... it seems like it's working fine.

{{< figure
  src="drpd-150mw-pi-5-suspend.jpg"
  alt="Pi 5 Suspend Power Draw 150mW"
  width="700"
  height="auto"
  class="insert-image"
>}}

In terms of power, my Pi 5 locked in right at 150 milliwatts, which is even lower than what Raspberry Pi measured, _and_ lower than when the Pi's shut down, at least with the defaults. But in either case, that's pretty good!

According to Raspberry Pi engineers, their testing showed some Pis drawing more power, likely due to the silicon lottery—some BCM2712 chips pull more power than others.

But this power draw makes use cases like a solar-powered timelapse camera even easier, because you don't need as big of a battery. You can put it to sleep between pictures, as long as you're not taking them too frequently.

## Conclusion

This is a first step. I think if they can get this working here, maybe they can optimize the _next_ Pi even more, and get USB and Wake on LAN working. Right now the feature is in beta on the Pi 5, and they have [a forum post where you can put your feedback or get help](https://forums.raspberrypi.com/viewtopic.php?p=2394529) if something's not working right.

**Update**: Apparently [Hibernate support](https://forums.raspberrypi.com/viewtopic.php?t=402132) is also planned, where it can write the RAM contents to disk for a much deeper sleep, at the expense of writing a bunch of data to storage each time.
