---
title: The Chaos Budget
description: On balancing visual expression, restraint, and the occasional temptation to add just one more thing.
date: 2026-11-30
tags: [design, process, reflection]
---

There's something about game interfaces that I've always found visually appealing. The slanted panels, oversized typography, halftone textures, sharp edges, and those occasional bursts of cyan. They have a certain energy to them. They feel deliberate, almost mechanical, but still manage to have personality.

I've always wanted to bring some of that visual language into my own work. The challenge, however, is making it work outside the context of a game interface.

I still want clients to take my work seriously. I want the things I build to feel professional, usable, and intentional. And while I don't think those qualities are mutually exclusive with expressive design, getting them to coexist requires a little more thought.

At some point, I realized that my problem wasn't necessarily the visual elements themselves. It was how easily I could get carried away with them.

So I started thinking about something I eventually called the *chaos budget*.

## Giving the chaos a budget

The idea is pretty simple. Every design has a certain amount of visual complexity it can accommodate before things start competing for attention.

A large italic headline might already be enough to establish a strong visual presence. Add a diagonal panel, a bright accent block, some textures, and a few animated elements, and suddenly there's a lot happening in one place.

Individually, these things might look great. Together, they might not.

I didn't want to get rid of the visual language I enjoyed — I just needed to keep it from overwhelming everything else.

Rather than relying entirely on how I felt about a particular composition, I started establishing a few rules for myself.

## A few rules to keep myself in check

**One loud element per viewport.**

I wanted each section to have a clear visual focal point. It could be a diagonal panel, an oversized headline, or a prominent accent block. Whatever it was, it needed room to breathe.

This doesn't mean everything else has to be plain. Supporting elements can still have character, but they shouldn't compete for the same attention.

**Two textures across the entire website.**

I settled on halftone dots and hairline rules. That's it.

I find textures particularly tempting because they can make an otherwise empty composition feel more interesting. But it's also easy to introduce too many of them, especially when working with a more industrial or game-inspired aesthetic.

Limiting myself to two gives the website a more consistent visual language. It also saves me from inventing a new decorative treatment every time something feels a little too empty.

**Keep the accent color under ten percent.**

The cyan accent is supposed to feel like a signal, not a background.

I want it to catch your attention when it appears, whether it's highlighting something important or simply adding a little contrast to the composition.

The ten-percent limit isn't a scientific measurement or a universal design principle — just a personal constraint. A way of reminding myself that an accent stops being an accent when it's everywhere.

**Rotation is decorative, not functional.**

I like angled compositions. There's something about a slightly unconventional shape that makes an interface feel more dynamic.

But I don't want that preference to come at the expense of readability.

Decorative labels, background panels, and visual elements can be rotated. Text that people actually need to read stays aligned to the grid. There's no reason to make someone work harder just because I wanted something to look interesting.

**Motion should be snappy, not floaty.**

I prefer interactions that feel immediate. A little movement goes a long way, and I don't think every element needs to animate just because it can.

I generally keep transitions within 120–240 milliseconds, with one signature movement to give the interface a little personality.

The goal isn't to make the website feel alive through constant movement. It's to make interactions feel deliberate and responsive.

## Putting the rules into practice

Of course, having a set of rules written down is one thing. Actually following them is another.

I applied this system to my own website, Atlass Design. Rather than treating every section as a separate design exercise, I wanted the entire website to feel like it belonged to the same visual environment.

One of the practical decisions I made was to centralize the visual properties into a single token file.

Instead of manually adjusting colors and other recurring values throughout the website, I could refer to shared variables. The cyan accent, for example, has its own `--accent` token.

It's a relatively small implementation detail, but it makes revisions much easier. If something feels too prominent, I can adjust the underlying value instead of hunting through individual components.

I also put together a dedicated styleguide.

Initially, I thought of it as a place to document the visual elements, but it eventually became something more useful: a reference point for checking whether I'm actually following my own rules.

Are the corners consistent? Are the textures being used appropriately? Is the accent color still restrained? Are the decorative elements following the same visual direction?

It's less about showcasing a design system and more about keeping myself accountable.

I suppose it's easier to maintain consistency when you have something to refer back to, especially when you're the one making all the decisions.

## Restraint doesn't have to mean boring

Something I've come to appreciate about this process is that constraints don't necessarily make a design less expressive.

If anything, they force me to be more intentional.

I used to think that when a composition felt a little empty, the solution was to add something. Another shape, another texture, maybe a little movement. Sometimes that works, but sometimes the better decision is to leave things alone.

There's a difference between an element that contributes to the composition and one that's simply there because I thought it looked cool.

And honestly, I still struggle with that distinction from time to time.

I don't think expressive design has to be loud everywhere. A composition can have unconventional typography, aggressive geometry, and interesting textures while still maintaining a clear hierarchy.

The trick is knowing when to let an element take the spotlight and when to let everything else step aside.

That's what the chaos budget is really about.

## What's left over

I don't consider this a universal design methodology. It's a personal framework built around the kind of visual language I enjoy working with and the problems I've encountered while trying to make it work.

A different project might require an entirely different set of constraints. A dashboard, an editorial website, or a minimalist portfolio would each have their own considerations.

But the underlying idea is something I find useful: visual freedom works better when you understand what you're willing to sacrifice for it.

I still want the slanted panels. I still want the halftone dots. I still want that cyan accent that feels like someone just activated a switch.

I just don't need all of them shouting at the same time. Maybe that's worth remembering beyond interface design: not everything needs to demand attention. Knowing what to leave out is just as important as knowing what to put in.

Make one thing loud, then be quiet about everything else.

That's the whole rule.

Stay aligned, keep unfolding.
