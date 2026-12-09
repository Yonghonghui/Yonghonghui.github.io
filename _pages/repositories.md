---
layout: page
permalink: /repositories/
title: Repositories
description: Code for my course and research projects on GitHub.
nav: true
nav_order: 4
---

{% assign gh = site.data.repositories.github_user %}

<div class="gh-profile">
  <i class="fa-brands fa-github"></i>
  <div>
    <div class="gh-profile-name">@{{ gh }}</div>
    <a href="https://github.com/{{ gh }}" target="_blank">github.com/{{ gh }} →</a>
  </div>
</div>

<div class="repo-grid">
  {% for repo in site.data.repositories.repos %}
  <div class="repo-card">
    <a class="repo-name" href="https://github.com/{{ gh }}/{{ repo.name }}" target="_blank">
      <i class="fa-solid fa-book-bookmark"></i> {{ repo.name }}
    </a>
    <p>{{ repo.description }}</p>
    <div class="repo-meta">
      <span><span class="lang-dot" style="background-color: {{ repo.color }}"></span>{{ repo.language }}</span>
      {% if repo.project %}<a href="{{ repo.project | relative_url }}">Project page →</a>{% endif %}
    </div>
  </div>
  {% endfor %}
</div>
