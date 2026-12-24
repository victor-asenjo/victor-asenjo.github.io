---
name: Mapa VPO
kind: web
tagline: Protected housing in Spain, region by region, since 1991.
description: Mapa VPO shows how many protected homes each Spanish region starts and finishes since 1991, what they cost and where to apply. Built on official open data.
order: 6
featured: true
tone: "#2f6fd0"
runsOn: [Web]
stack: [JavaScript, Data visualization, Open data, Python, SEO]
category: ReferenceApplication
links:
  site: https://vpo.elpagesweb.com
---

How many protected homes does each Spanish region start and finish? What are they appraised at, where do they sell, and where do you apply? The official answers exist, but spread across bulletins. This site puts them on one map.

## What you can do

- Move a slider through the years on a hand-built SVG map.
- Open one of 19 region pages, or search for your municipality.
- Estimate a price with the calculator, and download the data as CSV.

## Under the hood

One Python script refreshes everything from the Ministry of Housing bulletin and the INE API. The site is static, and each dataset is described with structured data so that search engines can find it.

It pairs with [Alertas VPO](/work/alertas-vpo/), the app that tells you when a new call opens.
