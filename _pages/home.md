---
title: "Universal Transfer Learning Lab - Home"
layout: homelay
excerpt: "Universal Transfer Learning Lab at Korea University."
sitemap: false
permalink: /
---
<div class="home-top" markdown="0">
<div class="home-intro">
<h1 class="home-title">Welcome to the<br>Universal Transfer Learning&nbsp;Lab</h1>
<div class="home-logo">
  <img src="../images/logopic/logo_UTL.png" alt="UTL Lab Logo">
</div>
<p class="lead-text">We are <strong>Universal Transfer Learning (UTL)</strong> lab at Korea University with <strong>Prof. Donghyun Kim.</strong> Our research pursuits are situated under the expansive umbrella of transfer learning, with a particular emphasis on investigating the transferability, generalization, and adaptability of robust artificial intelligence (AI) models across a wide array of AI domains and disciplines.</p>
</div>
{% include news.html limit=5 %}
</div>

{% assign albums = "" | split: "" %}
{% for group in site.data.gallery %}{% assign albums = albums | concat: group.activities %}{% endfor %}
<section class="home-life" aria-labelledby="home-life" markdown="0">
<div class="home-section-head life-head">
<h2 id="home-life">Lab Life</h2>
<a class="home-more" href="{{ '/gallery/' | relative_url }}">Gallery</a>
</div>
<div class="life-grid">
  {% for album in albums limit: 4 %}
  <a class="life-card" href="{{ '/gallery/' | relative_url }}#carousel-{{ album.id }}">
    <img {% include display_src.html photo=album.photos.first %} alt="" width="600" height="450" loading="lazy" decoding="async">
    <span>{{ album.title | escape }}</span>
  </a>
  {% endfor %}
</div>
</section>
