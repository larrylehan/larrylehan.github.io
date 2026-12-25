---
title: "Talks"
permalink: /talks/
layout: faculty
tab: talks
---
<h1>Talks</h1>
{% assign months = site.data.talks | map: 'month' | uniq | sort | reverse %}
<h2 id="videos">Recorded talks</h2>
{% for month in months %}
{% assign talks = site.data.talks | where: 'month', month %}
{% for talk in talks %}
{% if talk.video and talk.video != empty %}
<p><strong>{{ talk.video_title | default: talk.title | default: talk.venue | escape }}</strong><br />
{{ talk.video_venue | default: talk.venue | escape }}, {{ month | append: '-01 12:00:00' | date: '%b %Y' }}
<a href="{{ talk.video | escape }}">[Video]</a></p>
{% endif %}
{% endfor %}
{% endfor %}
<h2 id="presentations">Presentations</h2>
{% assign previous_year = '' %}
{% for month in months %}
{% assign year = month | slice: 0, 4 %}
{% assign talks = site.data.talks | where: 'month', month %}
{% for talk in talks %}
{% unless talk.recording_only %}
{% if year != previous_year %}
{% if previous_year != '' %}</details>{% endif %}
<details{% if previous_year == '' %} open{% endif %}><summary>{{ year | escape }}</summary>
{% assign previous_year = year %}
{% endif %}
<p>{{ month | append: '-01 12:00:00' | date: '%b' }}.
<strong>{% if talk.venue_url %}<a href="{{ talk.venue_url | escape }}">{% endif %}[{{ talk.venue | escape }}]{% if talk.venue_url %}</a>{% endif %}</strong>
{% if talk.location %}{{ talk.location | escape }}.{% endif %}
{% if talk.title %}<br />{% if talk.prefix %}{{ talk.prefix | escape }} {% endif %}{% if talk.url %}<a href="{{ talk.url | escape }}">{% endif %}{{ talk.title | escape }}{% if talk.url %}</a>{% endif %}{% if talk.event %} at <a href="{{ talk.event_url | escape }}">{{ talk.event | escape }}</a>{% endif %}{% assign ending = talk.title | slice: -1 %}{% unless '.?!' contains ending %}.{% endunless %}{% endif %}
{% if talk.extra_slides %}<a href="{{ talk.extra_slides | escape }}">[{{ talk.extra_slides_label | escape }}]</a>{% endif %}
{% if talk.slides %}<a href="{{ talk.slides | escape }}">[{% if talk.extra_slides %}My slides{% else %}Slides{% endif %}]</a>{% endif %}
{% if talk.video %}<a href="{{ talk.video | escape }}">[Video]</a>{% endif %}
{% if talk.note %}<br /><em>{{ talk.note | escape }}</em>{% endif %}</p>
{% endunless %}
{% endfor %}
{% endfor %}
{% if previous_year != '' %}</details>{% endif %}
