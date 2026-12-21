# TERRA — A fair society on a livable planet

TERRA is a static website about an eco-socialist plan for Belgium. The website is available in four languages:

| File | Language |
|------|----------|
| `index.html` | English |
| `nl.html` | Dutch |
| `fr.html` | French |
| `de.html` | German |

## Contents

The website has these sections:

1. Belgium now: the current political and budget situation.
2. Three pillars: democratise, decommodify and decolonise.
3. Public transport: NMBS, De Lijn and the Luxembourg route to free public transport.
4. Work and everyday life: flexi-jobs, the right to repair, company cars, jobs in schools and workers on company boards.
5. Care: nursing homes, the GP co-payment, chronic care, care after pregnancy, medicine prices, a fixed co-payment per medicine, fee supplements, nurses, healthy food, a smoke-free generation and limits on advertising.
6. Justice: prisons on the Norwegian model, community service and fireworks.
7. A fair state: experience next to diplomas, hearings for ministers and a free choice where the contribution for religions goes.
8. Nature: dark skies, light pollution, energy supply, shared ownership of the grid, energy cooperatives and farming.
9. The budget: a calculator for the yearly revenue.
10. The steps, the political path and the answers to critics.
11. The sources. Each number on the website has a numbered source.

## Files

| File | Function |
|------|----------|
| `site.css` | Contains the styles for all pages. |
| `calc.js` | Calculates the revenue in the budget calculator. |
| `.nojekyll` | Stops GitHub Pages from processing the files with Jekyll. |

Each HTML page contains a JSON block with the ID `i18n`. This block contains the text and the number format for the calculator in the language of the page. `calc.js` reads this block.

## Publish the website

The website uses GitHub Pages. Do these steps one time:

1. On GitHub, open **Settings > Pages** for this repository.
2. In **Source**, select **Deploy from a branch**.
3. Select the branch `main` and the folder `/ (root)`.
4. Select **Save**.

After each push to `main`, GitHub Pages updates the website automatically.

## Change the website

1. Make the change in all four HTML files. The four files must have the same structure.
2. If you change a number, also change its source in the section `sources`.
3. Open the HTML files in a browser to examine the result before you push.

## Calculator

The calculator uses costings from the Federal Planning Bureau. The cautious assumptions use the rules of thumb of the Dutch Central Planning Bureau (CPB):

- Wealth tax: the estimate decreases by 50% when working businesses are exempt. Otherwise, it decreases by 20%.
- Tax on capital gains: the estimate decreases by 20%.

The default gap is €13 billion. You can also select €10 billion.
