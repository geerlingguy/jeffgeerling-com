---
date: '2026-12-11T09:00:00-06:00'
tags: ['dragon labs', 'sdr', 'rf', 'radio', 'youtube', 'reviews', 'phased array']
title: 'Dragon Labs CR-8 8-channel SDR is great for RF experiments'
slug: 'dragon-labs-cr8-sdr'
---
{{< figure
  src="dragon-labs-cr8-hero.jpg"
  alt="Dragon Labs CR-8"
  width="700"
  height="auto"
  class="insert-image"
>}}

This is the Dragon Labs CR-8. It's a receive-only 8-channel SDR designed for coherent phase-aligned reception, meaning you can use it for RF direction finding (wayfinding), diversity reception, and other interesting RF experiments.

The [CR-8 is on Crowd Supply](https://www.crowdsupply.com/dragon-labs/cr-8) right now for $650 (crowdfunding caveats apply), and Dragon Labs sent a board to me a few months ago for testing.

But quick aside: if you're new to the world of SDR (Software Defined Radio), start with an RTL-SDR. A good starter kit with _one_ radio is [$50 on Amazon](https://link.amazon/B05VNgmba), and if you grow tired of the hobby, you won't have buyer's remorse (especially since the things are so darn useful!).

This blog post is a lightly edited transcript of today's video on my YouTube channel:

<div class="yt-embed">
  <style>.embed-container { position: relative; padding-bottom: 56.25%; height: 0; overflow: hidden; max-width: 100%; } .embed-container iframe, .embed-container object, .embed-container embed { position: absolute; top: 0; left: 0; width: 100%; height: 100%; }</style><div class='embed-container'><iframe src='https://www.youtube.com/embed/GsoRbwSz3Cg' frameborder='0' allowfullscreen></iframe></div>
</div>

The board is a good value (on a per-channel basis) compared to most other multi-channel SDRs available to the general public; here's the feature comparison chart from the Crowd Supply page:

{{< figure
  src="feature-comparison.png"
  alt="Dragon Labs CR-8 Feature Comparison Chart"
  width="700"
  height="auto"
  class="insert-image"
>}}

## Hardware Specs

What do you get for $650?

  - 8x 8 MHz tuners ([Rafael Micro R860](https://www.rafaelmicro.com/files/download/DS-R860-Datasheet.pdf))
  - [12-bit Microchip MCP37211 ADC](https://www.microchip.com/en-us/product/MCP37211-200)
  - [Lattice LFE5U-85F FPGA](https://www.mouser.com/en/ProductDetail/Lattice/LFE5U-85F-8MG285C?qs=Rp3RbKSfAt0W9nx6h7f32g%3D%3D)
  - Tuning Range: 25 MHz - 1750 MHz
  - Coherence: Any channels, up to a total of 8
  - Onboard Oscillator: TCXO (Temperature-Compensated Crystal Oscillator), 2.5 ppm over -20°C to +85°C
  - External 1 PPS and 10 MHz reference inputs

For all the specs, [check out the Crowd Supply page](https://www.crowdsupply.com/dragon-labs/cr-8). I don't believe the CNC enclosure ships with the base model you can purchase right now, though it is pictured on the page.

This board was designed by the creator of the popular [SDR++](https://www.sdrpp.org) software, as an offshoot of [this thesis paper](https://dragnlabs.com/alex_thesis.pdf). The paper has a _ton_ of background on the board design (and multi-channel SDRs in general).

The board is designed with a stable TCXO and stability to keep the 8 channels phase-locked down to sub-nanosecond levels. This is what allows for interesting techniques like beamforming and diversity reception.

{{< figure
  src="thermal-image-of-dragon-cr-8-sdr-board.jpg"
  alt="Dragon Labs CR-8 thermal imaging showing hot board after warmup period"
  width="700"
  height="auto"
  class="insert-image"
>}}

The board warms up substantially over time, and [temperature affects frequency](https://www.sitime.com/company/newsroom/blog/what-frequency-stability-over-temperature), so it's a good idea to re-calibrate once the board is warm (the Wayfinding Demo app I was provided has a button for this purpose).

But for ultimate stability, an external reference (most often a GPSDO) can be used, plugging its outputs into the 10 MHz and 1 PPS SMA reference inputs.

{{< figure
  src="dragon-labs-cr8-timing-inputs.jpg"
  alt="Dragon Labs CR-8 timing stage and Reference input"
  width="700"
  height="auto"
  class="insert-image"
>}}

If you don't care about phase and coherent RF signals, you can also just use the 8 individual tuners separately. At my house, I have two RTL-SDRs receiving different frequencies for weather and power monitoring. The CR-8 could do that, plus ADS-B, plus FM radio, and more, all through one USB-C connection. It would certainly be a cleaner setup than [this](https://x.com/usacomp2k3/status/2129769585003860269)!

## Test Setup

{{< figure
  src="krakentenna-set-phase-matched-antennas.jpg"
  alt="A phase-matched set of Krakentennas"
  width="700"
  height="auto"
  class="insert-image"
>}}

At my desk I plugged in eight [Krakentennas](https://www.krakenrf.com/product-page/krakentenna-set-of-five). These are phase-matched antenna sets from KrakenRF[^krakentennas]. Technically, they're made to match up with a 5-channel [KrakenSDR](https://www.krakenrf.com/product-page/krakensdr), but this was the quickest way to get a full set of high quality receive antennas.

Convenience comes at a price: I paid _$500_ for two sets. You could make your own, but these are pre-crimped at the right lengths, and include strong magnetic bases for mounting on a car roof or metal plate. The ends also telescope to better tune different frequencies.

For power, I tested a few different power supplies, and found the board uses between 2-10W depending on how many channels are active. It has a separate USB-C power input, since many computers won't supply adequate power over all their USB-C ports.

My Mac was having issues (for some reason only 5-6 of the 8 channels would work at a time, and they were not in phase at all), so I switched gears to my Framework 13 laptop running Ubuntu 26.04:

{{< figure
  src="dragon-labs-cr-8-reference-frequency-calibration.jpg"
  alt="Dragon Labs Demo app with frequency calibration reference"
  width="700"
  height="auto"
  class="insert-image"
>}}

I tested the Wayfinding Demo app provided by Dragon Labs, and after calibrating with a reference frequency (see the centered dot above), I tuned in a local FM broadcast radio station. When starting out, it's easiest to choose RF sources that transmit continuously, and the FM stations in St. Louis have incredible signal strength compared to many other sources.

I also tested the nightly build of SDR++, which supports the CR-8 out of the box, and it worked fine with one channel at a time. Support for GNU Radio, SoapySDR, and SatDump are coming, and other SDR apps may add support, too.

One caveat: the radio firmware and board layout won't be open source because of NDAs. But: drivers, utilities, and integrations should be open source under GPL, and schematics will be made available, according to Dragon Labs.

## Field Test

The main thing I wanted to do with this board is take it in my car and drive around to test whether I can find a radio signal using wayfinding.

{{< figure
  src="jeff-geerling-sets-up-antennas-on-leaf-roof-circular-pattern.jpg"
  alt="Jeff Geerling sets up Krakentennas on Roof of Nissan Leaf for CR-8 Wayfinding"
  width="700"
  height="auto"
  class="insert-image"
>}}

I mounted the Krakentennas on my car's roof in a circular pattern, measured the diameter, and input that into the Wayfinding app. I put the CR-8 inside [this 3D printed enclosure](https://www.printables.com/model/1951531-dragon-labs-cr-8-enclosure-snap-fit), powered it from a battery in the car, and plugged it into the laptop, which my Dad was holding in the passenger seat:

{{< figure
  src="jeff-and-joe-geerling-driving-with-laptop-cr-8-wayfinding-rf.jpg"
  alt="Jeff and Joe Geerling driving around St. Louis wayfinding with CR-8 on Framework 13 Laptop"
  width="700"
  height="auto"
  class="insert-image"
>}}

Their app didn't include an integrated view with a map and signal direction, so I threw Claude Opus 5.5 at it for a few minutes, and it came up with this:

{{< figure
  src="dragon-labs-cr8-wayfinding-vibecoded-ui.jpg"
  alt="CR-8 wayfinding vibecoded UI"
  width="700"
  height="auto"
  class="insert-image"
>}}

We drove east on Gravois towards south St. Louis, and then up north along River Des Peres, to see how things worked, and as it turns out, the vibecoded estimate based on our short drive was only a few hundred meters away from the actual tower location!

{{< figure
  src="kezk-fm-wayfinding-result.jpg"
  alt="KEZK-FM CR-8 wayfinding result at the Supertower"
  width="700"
  height="auto"
  class="insert-image"
>}}

I think with a little more effort toward refining the data, it could be even better—I didn't even realize **elevation** was already calculated for me! I based the map estimate code only on azimuth and very poor GPS motion estimates, leading to the off-to-the-right yellow marker above.

If the code accounted for elevation, and I used a [GPS with RTK](https://en.wikipedia.org/wiki/Real-time_kinematic_positioning) and a roof-mounted antenna, I could pinpoint the tower _much_ more quickly.

## STL Weather Radio

We switched gears to the St. Louis NWS radio station ([KDO89](https://www.weather.gov/lsx/nwr)), at 162.55 MHz. I thought it was on the same tower as KEZK-FM (102.5 MHz), but apparently it is not! The phased array quickly pointed us a bit northwest of the 'Supertower' location, and we found the tower behind a Walmart:

{{< figure
  src="kdo89-antenna-on-mast.jpg"
  alt="KDO89 NWS Antenna on mast in St. Louis"
  width="700"
  height="auto"
  class="insert-image"
>}}

The CR-8 is sensitive enough to provide an accurate elevation angle (the rings around the plot, with the center straight up and the outer edge at the horizon), and when we drove up close to that tower, we found the antenna pretty high up the mast, as predicted!

{{< figure
  src="kdo89-map-elevation-angle.jpg"
  alt="KDO89 Elevation Angle on CR-8"
  width="700"
  height="auto"
  class="insert-image"
>}}

## Conclusion

In conclusion, the CR-8 offers a _lot_ of possibility for $650. It's cheaper than a KrakenSDR (with 5 channels), but more expensive than a QuadRF (with 4).

The frequency range is on the lower end compared to more expensive options, so you can't measure Wi-Fi or microwave frequencies, but it's generous enough for GPS and some satellite work.

I think the board could find the best niche in the 'advanced amateur' use case: use 3-4 channels for single purpose receivers (ADS-B, rtl_433, and broadcast FM or TV), then the other 4-5 for phased array experiments.

Gone are the days you needed to be a three-letter agency to have access to accurate phased array receivers. Between the CR-8, KrakenSDR, and QuadRF, this tech is now squarely in the hands of the hobbyist.

[^krakentennas]: These, I paid for (in case you were wondering).
