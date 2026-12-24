# Han Lab

Research software and replication code from [Larry Han](https://larrylehan.github.io/) and collaborators at Brown University and partner institutions. Each link goes to the original repository, where you can find the authors’ documentation and licensing terms.

[Software and installation instructions](https://larrylehan.github.io/software/) · [Research](https://larrylehan.github.io/publications/) · [People](https://larrylehan.github.io/people/)

[How to update the website](#updating-the-website)

## R packages

### [FuseSurv](https://github.com/yiliu1998/FuseSurv)

Estimate survival curves for a target population using information from multiple studies.

[yiliu1998/FuseSurv](https://github.com/yiliu1998/FuseSurv)

- [Targeted Data Fusion for Region-Specific Survival Effects in the AMP HIV Prevention Trials](https://arxiv.org/pdf/2501.18798) — *Journal of the American Statistical Association (JASA)*, 2026
- [Privacy-Protected Causal Survival Analysis Under Distribution Shift](https://openreview.net/forum?id=aTxnsFFO7t&noteId=cmE8QnmGC9) — *International Conference on Learning Representations (ICLR)*, 2026

### [incremental](https://github.com/denisagniel/incremental)

Estimate how outcomes would change if the odds of receiving several treatments shifted together.

[denisagniel/incremental](https://github.com/denisagniel/incremental)

- [Vector Incremental Treatment Effects](https://arxiv.org/abs/2611.00417) — *arXiv preprint*, 2026

### [Coadvise](https://github.com/yiliu1998/Coadvise)

Select baseline covariates and adjust for them in randomized trials.

[yiliu1998/Coadvise](https://github.com/yiliu1998/Coadvise)

- [COADVISE: Covariate Adjustment with Variable Selection in Randomized Controlled Trials](https://academic.oup.com/jrsssa/advance-article/doi/10.1093/jrsssa/qnaf171/8314246) — *Journal of the Royal Statistical Society: Series A*, 2025

### [SurrConformalDR](https://github.com/Gaochenyin/SurrConformalDR)

Use surrogate outcomes to improve prediction intervals for individual treatment effects and coverage across groups.

[Gaochenyin/SurrConformalDR](https://github.com/Gaochenyin/SurrConformalDR)

- [Bridging Fairness and Efficiency in Conformal Inference](https://openreview.net/pdf?id=Nxv7d5GjcY) — *International Conference on Machine Learning (ICML)*, 2025
- [On the Role of Surrogates in Conformal Inference of Individual Causal Effects](https://arxiv.org/abs/2412.12365) — *arXiv preprint*, 2024

### [MuSCI](https://github.com/yiliu1998/MuSCI)

Construct prediction sets using data from populations that differ from the target population.

[yiliu1998/MuSCI](https://github.com/yiliu1998/MuSCI)

- [Multi-Source Conformal Inference Under Distribution Shift](https://proceedings.mlr.press/v235/liu24ag.html) — *International Conference on Machine Learning (ICML)*, 2024

### [CMFsurrogate](https://github.com/laylaparast/CMFsurrogate)

Combine multiple surrogate markers to better capture a treatment effect.

[CRAN](https://CRAN.R-project.org/package=CMFsurrogate) · [laylaparast/CMFsurrogate](https://github.com/laylaparast/CMFsurrogate)

- [Robust Approach to Combining Multiple Markers to Improve Surrogacy](https://onlinelibrary.wiley.com/doi/abs/10.1111/biom.13677) — *Biometrics*, 2023


## Replication code

### [HAPS](https://github.com/wangyuyao98/HAPS_neurips2026)

Reproduce simulations and data analyses for history-aware prediction with censored outcomes. (R and Python)

[wangyuyao98/HAPS_neurips2026](https://github.com/wangyuyao98/HAPS_neurips2026)

- [History-Aware Conformal Prediction Sets for Censored Time-to-Event Outcomes](https://openreview.net/forum?id=OPFzq5afFw&noteId=OFfJ3hVBc5) — *NeurIPS*, 2026

### [FACTOR](https://github.com/Gaochenyin/FACTOR)

Study fairness and efficiency in multivariate conformal prediction using optimal transport. (Python)

[Gaochenyin/FACTOR](https://github.com/Gaochenyin/FACTOR)

- [FACTOR: Fairness-Aligned Conformal Transport for Optimal Regions](https://openreview.net/forum?id=aYlM08uR9J&noteId=aYlM08uR9J) — *STAI-X*, 2026

### [mixture-missingness](https://github.com/mrubinst757/mixture-missingness)

Assess how informative censoring affects bounds on causal effects. (R)

[mrubinst757/mixture-missingness](https://github.com/mrubinst757/mixture-missingness)

- [Bounding Causal Effects with an Unknown Mixture of Informative and Non-informative Missingness](https://doi.org/10.1515/jci-2025-0028) — *Journal of Causal Inference*, 2026

### [gbsmssims](https://github.com/jpspeng/gbsmssims)

Simulate vaccine trials to study provisional approval based on surrogate endpoints. (R)

[jpspeng/gbsmssims](https://github.com/jpspeng/gbsmssims)

- [A Surrogate Endpoint Based Provisional Approval Causal Roadmap, Illustrated by Vaccine Development](https://academic.oup.com/biostatistics/article/26/1/kxaf018/8171438) — *Biostatistics*, 2025

### [RIFL](https://github.com/celehs/RIFL)

Reproduce federated meta-learning examples for prediction and treatment effect estimation. (R)

[celehs/RIFL](https://github.com/celehs/RIFL)

- [Robust Inference for Federated Meta-Learning](https://www.tandfonline.com/doi/full/10.1080/01621459.2024.2443246) — *Journal of the American Statistical Association (JASA)*, 2025

## Updating the website

Open a file below on GitHub, click the pencil, and copy an example into the file. Replace the sample values, then choose **Commit changes** on `master`. Once the [Pages deployment](https://github.com/larrylehan/larrylehan.github.io/actions) finishes, check the [live site](https://larrylehan.github.io/) and try any new links.

| What to change | File | Example |
| --- | --- | --- |
| Bio, contact information or recruiting | [_pages/about.md](_pages/about.md) | [Home](#home) |
| Announcement | [_data/news.yml](_data/news.yml) | [News](#news) |
| Paper or preprint | [_data/publications.yml](_data/publications.yml) | [Research](#research) |
| Package or replication code | [publications.yml](_data/publications.yml) and [software.yml](_data/software.yml) | [Software](#software) |
| Lab member or alumnus | [_data/people.yml](_data/people.yml) | [People](#people) |
| Course or new semester | [_data/teaching.yml](_data/teaching.yml) | [Teaching](#teaching) |
| Presentation, slides or recording | [_data/talks.yml](_data/talks.yml) | [Talks](#talks) |
| CV summary or PDF | [_pages/cv.md](_pages/cv.md) and [files/](files/) | [CV](#cv) |

**YAML tip** — Paste only the lines inside each example. Keep the dash at the left edge and indent the other fields with two spaces. Omit unused optional lines. For an update, edit the existing entry in place.

### Home

In [about.md](_pages/about.md), edit the paragraphs above **Recent news**. Keep the settings between the first two `---` lines and the news loop intact. For example, replace the recruiting paragraph with a short invitation.

```html
<p>Interested in joining the lab? Please <a href="mailto:larry_han@brown.edu">email me</a>.</p>
```

To change the portrait, upload a replacement named `larry-han-web.jpg` to [images/](images/).

### News

Add an entry near the top of [news.yml](_data/news.yml). Use a quoted month and plain text or Markdown links.

```yaml
- month: "2027-03"
  text: "Our [new paper](https://example.org/paper) is online."
```

Months appear newest first. Entries in the same month keep their file order. Older items move under **Show older news** automatically. Future dates appear immediately.

### Research

Add the paper once to [publications.yml](_data/publications.yml). It appears [by topic](https://larrylehan.github.io/publications/) and [by year](https://larrylehan.github.io/publications/all/).

```yaml
- title: "Prediction intervals across hospitals"
  year: 2027
  topic: ml
  authors: "Chen, A., & Han, L."
  venue: "arXiv preprint"
  paper: "https://example.org/paper"
  code: "https://github.com/owner/ExamplePkg"
```

Choose one topic — `causal` for Causal Inference & Data Fusion, `ml` for Trustworthy Machine Learning, or `health` for Medicine & Public Health. Keep the year numeric. Put newer papers above others from the same year. Omit `code` if unavailable.

When a preprint is accepted, update its venue, year and paper link in place. For a homepage announcement, add a separate [news entry](#news). To revise the topic introductions, edit [research-list.html](_includes/research-list.html).

### Software

1. Add the full GitHub URL to the paper’s `code` field as shown above. This creates the [Software](https://larrylehan.github.io/software/) listing. Reuse the identical URL on related papers to group them together.
2. To add a description or installation instructions, use the matching `owner/repository` key in [software.yml](_data/software.yml). Start this entry without a dash.

```yaml
owner/ExamplePkg:
  name: "ExamplePkg"
  kind: "R package"
  description: "Construct prediction intervals across hospitals."
```

Use exactly `R package` for automatic GitHub installation instructions. For a published CRAN package, add `cran: "https://CRAN.R-project.org/package=ExamplePkg"` under the description with two spaces of indentation. For replication code, use a label such as `kind: "R and Python"`. Projects without a matching software entry also appear under Replication code.

The [R packages](#r-packages) and [Replication code](#replication-code) lists in this README are maintained separately. Copy an existing listing there if you also want the project featured on GitHub.

### People

Upload a headshot to [images/people/](images/people/) using **Add file → Upload files**, then add the person to [people.yml](_data/people.yml). Use just the photo filename. Both the photo and website are optional.

```yaml
- name: "Alex Chen"
  group: "PhD students"
  role: "Biostatistics"
  website: "https://example.org/alex"
  photo: "alex-chen.jpg"
  bio: "Alex studies causal inference with data from multiple hospitals."
```

Use the exact group name to join an existing section. A new name creates a heading. Groups and members follow file order. When someone leaves, change their group to `Alumni`, update their role and bio, and move the entry to the end.

### Teaching

Add a course to [teaching.yml](_data/teaching.yml). Only `title` and `institution` are required. Put Brown courses first to show Brown first.

```yaml
- title: "Course name (PHP 0000)"
  institution: "Brown University"
  term: "Fall 2027"
  role: "Instructor"
  department: "Department of Biostatistics"
  url: "https://example.org/syllabus"
  description: "Students learn to design and analyze observational studies."
```

For another offering, change the existing term to `term: "Fall 2028, Fall 2027"`. Preserve existing `id` fields so older course pages can find their descriptions. New courses need only the YAML entry.

### Talks

Add a presentation to [talks.yml](_data/talks.yml). Only `month` and `venue` are required. The site groups presentations by year and opens the newest year.

```yaml
- month: "2027-03"
  venue: "Invited seminar at Example University"
  location: "Providence, RI"
  title: "Prediction intervals across hospitals"
  url: "https://example.org/paper"
  slides: "https://example.org/slides.pdf"
  video: "https://example.org/recording"
```

When a recording becomes available, add `video` to the same entry. It will also appear under **Recorded talks**. For a recording alone, add `recording_only: true`.

### CV

The PDF and web summary are separate. To replace the [full CV](files/LarryHan_CV.pdf), open [files/](files/), choose **Add file → Upload files**, and upload the new PDF as `LarryHan_CV.pdf`. Keep the capitalization so the existing link works.

Update appointments, education, service and awards in [cv.md](_pages/cv.md). For example, insert a new award immediately after the opening `<ul>` under **Honors and Awards**.

```html
<li>Example Research Award, 2027</li>
```
