---
description: Kerncijfers, grafieken en knoppen van Lintje in de tekst.
---

# Lintje-elementen in een pagina

De elementen van Lintje staan gewoon in de Markdown, als HTML. Hun data staat in een
JSON-script in het element. Ze tekenen in dezelfde tokens als de rest van de pagina, dus ze
passen bij het thema en wisselen mee naar donker.

## Een melding

<div class="lintje-zensical-block">
<lintje-announcement>
  <script type="application/json">
    {
      "kind": "info",
      "title": "Nieuwe versie",
      "text": "De handleiding is bijgewerkt voor versie 2.0. Lees wat er veranderd is.",
      "link": { "label": "Wat is er nieuw", "href": "#" }
    }
  </script>
</lintje-announcement>
</div>

## Kerncijfers

<div class="lintje-zensical-block">
<lintje-kpi-row>
  <script type="application/json">
    {
      "columns": 3,
      "kpis": [
        { "label": "Pagina's", "value": 128, "variable": "sky-blue" },
        { "label": "Bijgewerkt deze maand", "value": 23, "variable": "dark-yellow",
          "trend": { "direction": "up", "sentence": "Meer dan vorige maand" } },
        { "label": "Open vragen", "value": 7, "variable": "red",
          "trend": { "direction": "down", "sentence": "Minder dan vorige maand", "inverted": true } }
      ]
    }
  </script>
</lintje-kpi-row>
</div>

## Een grafiek

<div class="lintje-zensical-block">
<lintje-chart>
  <script type="application/json">
    {
      "chart": {
        "kind": "line",
        "labels": ["jan", "feb", "mrt", "apr", "mei", "jun"],
        "unit": "bezoeken",
        "axisTitle": "Bezoeken per maand",
        "series": [
          { "label": "Dit jaar", "values": [420, 460, 510, 480, 560, 610], "area": true },
          { "label": "Vorig jaar", "values": [380, 400, 430, 450, 470, 500], "comparison": true }
        ]
      },
      "description": "Bezoeken per maand, januari tot en met juni. Dit jaar steeg het van 420 naar 610; vorig jaar van 380 naar 500.",
      "title": "Bezoeken aan de documentatie",
      "subtitle": "Per maand · fictieve cijfers"
    }
  </script>
</lintje-chart>
</div>

## Knoppen

<div class="lintje-zensical-block">
<lintje-button variant="primary">Opslaan</lintje-button>
<lintje-button>Annuleren</lintje-button>
</div>
