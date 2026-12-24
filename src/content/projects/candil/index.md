---
name: Candil
kind: game
tagline: Read a frozen candlestick chart and call the next move.
description: Candil is a chart-reading game for Android on a simulated market. Call up, down or skip, learn from 42 lessons and play a daily challenge. Virtual money only.
order: 8
tone: "#2c7357"
runsOn: [Android]
stack: [Flutter, Dart, TypeScript, Cloudflare Workers, SQL]
ads: true
links:
  play: https://play.google.com/store/apps/details?id=com.elpages.vela
  site: https://candil.elpagesweb.com
---

Each chart freezes at a moment of decision. Call up, down or skip before the clock runs out, then twelve candles drop and the setup is marked on the chart. The market is simulated and the money is virtual.

## Ways to play

- Practise with a demo account.
- Take the daily challenge: the same ten charts for every player, ranked among friends, countries and the world.
- Send a one-chart challenge by link.
- Read 42 lessons in five units, each with an example that worked and one that failed.

## Under the hood

- A market simulator in TypeScript, with regime changes, GARCH volatility and fat tails, plants 42 chart patterns and checks each one. Every hit rate is measured in that simulator and labelled as such.
- The server scores the daily challenge on Cloudflare Workers and D1, so no future candle reaches a phone before its call.
- The website shows every lesson with charts drawn by the same simulator.
- 12 languages, with Arabic laid out right to left.
