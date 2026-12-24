---
permalink: /
title: "Larry Han"
excerpt: "About me"
redirect_from:
  - /about/
  - /about.html
layout: faculty
tab: home
---
<h1>Larry Han</h1><aside><img src="/images/larry-han-web.jpg" alt="Larry Han"></aside>
<div>
<p>I am an Assistant Professor of Biostatistics and Data Science at Brown University, with a joint appointment in the <a href="https://vivo.brown.edu/display/lhan39#All">Department of Biostatistics</a> and the <a href="https://dsi.brown.edu/people/larry-han">Brown Data Science Institute</a>. I am an Affiliate Investigator in the Vaccine and Infectious Disease Division at the <a href="https://www.fredhutch.org/en.html">Fred Hutch Cancer Center</a>.</p>
<p><a href="https://scholar.google.com/citations?user=iZnTmxMAAAAJ&amp;hl=en&amp;oi=ao">My research</a> is in causal inference and uncertainty quantification for decision-making, with a focus on real-world problems (e.g., congenital heart defects, vaccine efficacy and safety, etc.) in public health and clinical medicine. My current work spans causal machine learning, conformal inference, data integration/federated learning, and survival analysis. I am particularly interested in learning from randomized trials and observational studies when data are distributed across institutions.</p>
<p>I am recruiting postdoctoral fellows, PhD students, and research assistants interested in these areas. Please feel free to email me at <a href="mailto:larry_han@brown.edu">larry_han@brown.edu</a>. You can apply for the open postdoctoral position through <strong><a href="https://apply.interfolio.com/199100">Interfolio</a></strong>.</p>
<p style="clear:both">I received my PhD in <a href="https://www.hsph.harvard.edu/biostatistics/">Biostatistics at Harvard University</a>, advised by <a href="https://www.hsph.harvard.edu/profile/tianxi-cai/">Tianxi Cai</a> and <a href="https://www.hsph.harvard.edu/profile/lorenzo-trippa/">Lorenzo Trippa</a>. I then completed a postdoc in <a href="https://hcp.hms.harvard.edu/about">Health Care Policy at Harvard Medical School</a> with <a href="https://hcp.hms.harvard.edu/people/sharon-lise-normand">Sharon-Lise Normand</a>. I hold an AM in Biostatistics from Harvard, an MPhil in Healthcare Operations from the University of Cambridge (Gates Cambridge Scholar), an MA in Global Affairs from Tsinghua University (Schwarzman Scholar), and a BS in Public Health and Biostatistics from UNC-Chapel Hill (Morehead-Cain Scholar). Outside of work, I enjoy playing golf, staying up-to-date on global affairs, reading biographies, and cheering on the UNC Tar Heels.</p>
<h2>Recent news</h2>
{% assign months = site.data.news | map: 'month' | uniq | sort | reverse %}
{% for month in months %}
{% assign items = site.data.news | where: 'month', month %}
{% for item in items %}
<div class="news">
<time datetime="{{ month | escape }}">{{ month | append: '-01 12:00:00' | date: '%b %Y' }}</time>
<div>{{ item.text | markdownify }}</div>
</div>
{% endfor %}
{% endfor %}
<details id="older" hidden><summary><span>Show older news</span><span>Hide older news</span></summary></details>
</div>
