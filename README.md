# SG HDB Resale

What Singapore's HDB resale flats really sell for, worked out from the full public record: 336,639 sales from March 2012 to December 2026.

**Live site: https://sghdbresale.com**

One person builds and runs it with AI coding tools. [How this was made](https://sghdbresale.com/how-this-was-made) shows who did what, how the figures are checked, and the mistakes caught along the way.

*Figures on this page use data downloaded on 20 December 2026. The site itself updates every week when new sales are published.*

## What the record shows

- **Prices have levelled off.** The median 4-room flat rose from $400,000 in 2019 to $630,000 in 2025. In 2026 it is $628,000.
- **Where you buy matters more.** In 2026, 4-room medians run from $530,000 in Jurong West to $1,160,000 in the Central Area.
- **Million-dollar flats went from rare to regular.** 64 flats sold for $1 million or more in 2019, about 1 in 347. In 2025 it was 1,593, about 1 in 16.
- **Most of the "high floor premium" isn't about height.** In 2025, 4-room flats above floor 28 sold for 89% more than those on floors 1 to 3. Compare flats in the same town and five-year build period, and the gap is about 20%.

## What you can do on the site

- **Look up prices:** [26 town pages](https://sghdbresale.com/towns/), a [block-by-block map](https://sghdbresale.com/map) and a [search](https://sghdbresale.com/search) of individual sales since 2024.
- **Explore the market:** six dashboards, covering the [overview](https://sghdbresale.com/overview), [this year](https://sghdbresale.com/this-year), [flats within a budget](https://sghdbresale.com/find-a-flat), [distance to an MRT station](https://sghdbresale.com/analysis-by-town), [postal districts](https://sghdbresale.com/by-district) and [insights](https://sghdbresale.com/insights).
- **Follow the news:** a [monthly update](https://sghdbresale.com/this-month), a [million-dollar flat count](https://sghdbresale.com/million-dollar-flats) and the official [Resale Price Index](https://sghdbresale.com/resale-price-index).
- **Plan a purchase:** [calculators](https://sghdbresale.com/calculators) for affordability, loans, grants and stamp duty, and ten plain-English [guides](https://sghdbresale.com/guides/).

## How it works

1. **Collect.** A weekly script downloads the latest sales from data.gov.sg. If the record has fewer sales than last time, the update is held back.
2. **Locate.** Each block is matched to its position on OneMap, then to its nearest MRT station.
3. **Summarise.** Prices become medians by town, flat type and month, so a few extreme sales can't distort them.
4. **Check.** A new script must reproduce the last trusted figures before it takes over a page.
5. **Publish.** The pages are rebuilt from the full record and go live.

This repository holds the finished website. The scripts that prepare the data are kept separately.

## Limits

- Everything here describes past sales. It is not a valuation, a forecast or financial advice.
- MRT distances are straight lines to today's stations, so the real walk is usually longer. LRT stops are not counted, which makes parts of Punggol, Sengkang, Bukit Panjang and Choa Chu Kang look further from rail than they are.
- 419 of the 336,639 sales could not be matched to a station. They are left out wherever distance is used.
- Some town and flat-type combinations have only a few sales. Their medians are still shown, so read them as a rough guide.
- Lease-adjusted prices are an estimate based on past sales. The other prices are medians of recorded sales.
- The newest month is incomplete until late registrations arrive.

## Built with

Plain HTML, CSS and JavaScript, with hand-written SVG charts and no framework. The block map uses [MapLibre](https://maplibre.org). Python prepares the data and builds the pages. The site works on phones, has a dark mode and can be installed as an app.

## Sources

- **Resale records and Resale Price Index:** HDB, through [data.gov.sg](https://data.gov.sg)
- **Block locations and base map:** [OneMap](https://www.onemap.gov.sg), Singapore Land Authority
- **Town outlines:** URA Master Plan 2019 planning areas, through data.gov.sg
- **Font:** Barlow, under the SIL Open Font License 1.1

Not affiliated with HDB.
