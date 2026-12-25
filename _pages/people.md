---
title: "People"
permalink: /people/
layout: faculty
tab: people
---
<header>
<h1>People</h1>
<p>Our group brings together researchers in biostatistics and data science at Brown. If you’re interested in working with us, please <a href="mailto:larry_han@brown.edu">get in touch</a>.</p></header>
{% assign groups = site.data.people | map: 'group' | uniq %}
{% for group in groups %}
<div class="group">
{% assign heading = group | slugify %}
{% if group == 'Postdoctoral fellows' %}{% assign heading = 'postdocs' %}{% endif %}
<h2 id="{{ heading }}-heading">{{ group | escape }}</h2>
<div class="members">
{% assign members = site.data.people | where: 'group', group %}
{% for person in members %}
<article>
{% if person.photo and person.photo != empty %}
{% if person.website and person.website != empty %}<a href="{{ person.website | escape }}">{% endif %}
<img alt="{{ person.name | escape }}" src="/images/people/{{ person.photo | escape }}">
{% if person.website and person.website != empty %}</a>{% endif %}
{% endif %}
<div class="profile">
<h3>{% if person.website and person.website != empty %}<a href="{{ person.website | escape }}">{{ person.name | escape }}</a>{% else %}{{ person.name | escape }}{% endif %}</h3>
{% if person.role or person.dates %}
<div class="role">{{ person.role | escape }}{% if person.role and person.dates %} · {% endif %}{{ person.dates | escape }}</div>
{% endif %}
{% if person.bio %}<p>{{ person.bio | escape }}</p>{% endif %}
</div>
</article>
{% endfor %}
</div>
</div>
{% endfor %}
