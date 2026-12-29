# HUMS Sherlock — visual portfolio demonstration

[Open the public demonstration](https://fantemis.github.io/HUMS-sherlock/)

Independent **civil, non-operational** visual recreation of the historical interface, with the owner's explicit permission to reproduce its visual design. The blue palette, split alarm/status layout, tabs, rounded summary cards, progressive bars and decorative globe follow the original visual references. Company branding is omitted. All examples are invented; no original employer source, production data, coordinates, system configuration, backend or algorithms are included. The prediction tab displays fixed fictional examples, not model results. The globe is decorative.

## Run locally

```sh
python -m http.server 8080
```

Open http://localhost:8080. No external API or credentials required.

## Tests

```sh
npm test
pip install playwright
python -m playwright install chromium
python e2e.py
```

GitHub Actions runs the unit and browser tests. Site hosted by GitHub Pages.

Earth photograph: [NASA Earth Observatory, Blue Marble 2002](https://science.nasa.gov/resource/blue-marble-2002/). NASA public educational image; no implied affiliation.
