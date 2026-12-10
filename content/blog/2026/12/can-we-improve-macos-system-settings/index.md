---
date: '2026-12-09T20:39:00-06:00'
tags: ['macos', 'mac', 'apple', 'ui', 'ux', 'apps']
title: "Can we improve macOS System Settings?"
slug: 'can-we-improve-macos-system-settings'
---
I detest every visit to System Settings in modern macOS.

{{< figure
  src="macos-system-settings.png"
  alt="macOS System Settings"
  width="700"
  height="auto"
  class="insert-image"
>}}

The [iOS-ification of macOS](https://www.macstories.net/stories/the-ios-ification-of-apples-ecosystem/) started over a decade ago, but System Settings (the iOS-ified version of the pre-Ventura System Preferences) is my candidate for the worst UI regression.

After seeing [Mr. Macintosh's post declaring the old System Preferences 'perfect'](https://x.com/geerlingguy/status/2128990448374985035), I thought I'd elaborate on why I agree.

{{< figure
  src="system-preferences-mac.jpg"
  alt="macOS System Preferences pre-Ventura"
  width="700"
  height="auto"
  class="insert-image"
>}}

_Picture above from [nektony.com](https://nektony.com/how-to/change-mac-settings)._

Was it _perfect_? No. Especially once the app started blending categories together like its last incarnation, pictured above. But it was still a familiar and welcome part of the Mac OS X user experience. It was clear in its purpose and easy for a desktop user to navigate by search or by sight.

I didn't need to use System Preferences often, but when I opened it, it was usually pleasant and dare I say, _organized_.

Anyone who's been put in charge of containing hundreds of options in a UI knows the political and organizational wrangling required to distribute each and every setting in a useful and _limited_ hierarchy.

The _lazy_ way to do it is to put everything in a list, with more lists hiding behind those lists.

And that is what we wound up with after 2022, inherited from iOS's Settings app:

{{< figure
  src="macos-system-settings-list-in-list.png"
  alt="macOS System Settings - General pane with another list"
  width="700"
  height="auto"
  class="insert-image"
>}}

Some top level settings mask an even longer list of additional settings panes (e.g. General and Accessibility), while others confuse by duplicating functionality also tucked inside another setting (e.g. Wi-Fi, which is also in Network).

With the number of icons in every level of System Settings, my personal context limit is reached and my brain gives up.

This almost always results in a retreat to the Search bar.

## Search is broken

Ever since Ventura, I've been puzzled by the behavior of the Search box in System Settings.

I know the title of some of the top-level items, and it should be quicker for me to hit Command-F and type in a name than to scroll up and down in the list until I can find it.

Except, search is _extremely_ hit-or-miss:

<div style="text-align: center;">
<video style="max-width: 95%; width: 640px; height: auto;" preload autoplay loop playsinline muted>
  <source src="./privacy-security-search-system-settings.mp4" type="video/mp4" />
  Your browser does not support the video tag.
</video>
</div>

Starting with the first letter, `p`, "Privacy & Security" isn't even in the results!

Some settings _within_ that category are listed, but without context and in an order that is constantly changing. Each letter delivers a new array of options, until finally an arbitrary list of individual settings remains. I have no spatial context for the results, so this won't even help me next time I search for the same setting.

"Network" is the other pane I visit often, and searching for it results in the same problem: I get "Users & Groups" as the first result, and the "Network" pane isn't even in the list! Only one setting within ("Networking services", whatever that means) is listed.

I thought [maybe it was just me](https://x.com/geerlingguy/status/2129334561796407378), but at least one other person confirmed similar frustration (in his case, trying to find 'Keyboard'):

{{< figure
  src="alex-elliott-tweet.png"
  alt="Alex Elliott's tweet about finding Keyboard settings"
  width="420"
  height="auto"
  class="insert-image"
>}}

But maybe this bug affects some people and not others? [@TK512 had Privacy & Security as the top result in his search](https://x.com/TK512/status/2129312982672777682). The search result in his case is still a massive list of options that are far too similar to be helpful. But at least "Privacy & Security" was at the top!

## Better System Settings?

Contrast that search experience with this:

<div style="text-align: center;">
<video style="max-width: 95%; width: 640px; height: auto;" preload autoplay loop playsinline muted>
  <source src="./privacy-security-search-better-settings.mp4" type="video/mp4" />
  Your browser does not support the video tag.
</video>
</div>

This is a [little app](https://github.com/geerlingguy/BetterSystemSettings) I whipped up to see how System Settings could work on modern macOS if we kept the old style icon grid.

Notice how as I search, the information on the screen _shrinks_ to fit the words I type. And search can still find things _within_ a settings pane, it just doesn't surface all that data immediately.

Is this better than the detailed results I got out of System Settings? In my mind, yes—each search _trains me to do better next time_. I might not even _need_ to search if I can remember 'The icon at the top right' or 'The funny little blue guys icon' after doing this a few times.

{{< figure
  src="better-system-settings-grid.png"
  alt="Better System Settings Grid"
  width="700"
  height="auto"
  class="insert-image"
>}}

Even if I have to scroll, I'm using the horizontal width of my desktop display to give much more spatial data for later recall. It's not just a narrow column on the left.

That column might be useful on a compact display, or when you want touch targets to fall along the side of a display for reachability. But on a desktop, _I have a mouse!_ Let me use it!

{{< figure
  src="better-system-settings-search.png"
  alt="Better System Settings Search"
  width="700"
  height="auto"
  class="insert-image"
>}}

I also explored settings _within_ each pane a bit, with a goal of exposing most of the settings [I normally override in my .osx file](https://github.com/geerlingguy/dotfiles/blob/master/.osx).

If you want to give the app a spin on your Mac, you can [download a signed release on GitHub](https://github.com/geerlingguy/BetterSystemSettings), but I didn't build it for any purpose other than this blog post, to illustrate my frustrations with the UX of System Settings.
