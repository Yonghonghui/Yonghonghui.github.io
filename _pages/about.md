---
layout: about
title: About
permalink: /

subtitle: '<b>MS ECE @ <a href="https://www.ucla.edu/" target="_blank" style="color: inherit; text-decoration: none;">UCLA</a></b> | <b>BS @ <a href="https://illinois.edu/" target="_blank" style="color: inherit; text-decoration: none;">UIUC</a> & <a href="https://www.zju.edu.cn/english/" target="_blank" style="color: inherit; text-decoration: none;">ZJU</a></b> <br> Analog IC Design · AI/ML · Brain-Computer Interfaces'

profile:
  align: right
  image: my3.jpg
  image_circular: false
  more_info: >
    <p>🎓 MS: <a href="https://www.ucla.edu/" target="_blank">UCLA</a> (GPA 3.9/4.0)</p>
    <p>🎓 BS: <a href="https://illinois.edu/" target="_blank">UIUC</a> & <a href="https://www.zju.edu.cn/english/" target="_blank">ZJU</a></p>
    <p>📍 Los Angeles, CA</p>
    <p>📧 <a href="mailto:honghui25@g.ucla.edu">honghui25@g.ucla.edu</a></p>
    <div class="profile-buttons">
      <a class="profile-btn profile-btn-primary" href="https://github.com/Yonghonghui" target="_blank"><i class="fa-brands fa-github"></i> GitHub</a>
      <a class="profile-btn" href="https://www.linkedin.com/in/yanghonghui-chen-065b442a2" target="_blank"><i class="fa-brands fa-linkedin"></i> LinkedIn</a>
    </div>

news: false
latest_posts: false
selected_papers: false
social: true
---

<div class="scope" aria-hidden="true">
  <canvas id="scope-canvas"></canvas>
  <span class="scope-label scope-label-left">CH1 · neural.spikes</span>
  <span class="scope-label scope-label-right">● LIVE</span>
</div>

# Hello, I'm Ryan! 👋

<p class="typer">I build <span id="typer" data-words='["PLLs &amp; op-amps", "brain-computer interfaces", "neural speech decoders", "CUDA-accelerated CNNs", "FPGA games", "rockets 🚀"]'>analog circuits</span><span class="typer-caret">▍</span></p>

I am a Master's student in ECE at **[UCLA](https://www.ucla.edu/)**, working where **hardware meets AI**. With a dual-degree undergraduate background from [UIUC](https://illinois.edu/) and [ZJU](https://www.zju.edu.cn/english/), I bridge efficient **analog / mixed-signal IC design** and modern **machine learning**, with a long-term interest in **brain-computer interfaces**.

Recent work includes a 5 Gb/s wireline transmitter with a low-jitter PLL, a fully-differential folded-cascode op-amp, a MASH-1-1-1 delta-sigma modulator in 16nm FinFET, and an LSTM-based neural speech decoder.

Currently open to **full-time** opportunities in Analog IC Design, AI Engineering, and Embedded Systems.

<div class="stats">
  <div class="stat"><div class="stat-num"><span class="count" data-to="5">5</span><small>Gb/s</small></div><div class="stat-label">wireline transmitter</div></div>
  <div class="stat"><div class="stat-num"><span class="count" data-to="5.94" data-decimals="2">5.94</span><small>pJ/bit</small></div><div class="stat-label">TX energy efficiency</div></div>
  <div class="stat"><div class="stat-num"><span class="count" data-to="16">16</span><small>nm</small></div><div class="stat-label">FinFET ΔΣ modulator</div></div>
  <div class="stat"><div class="stat-num"><span class="count" data-to="19.59" data-decimals="2">19.59</span><small>%</small></div><div class="stat-label">phoneme error rate</div></div>
  <div class="stat"><div class="stat-num"><span class="count" data-to="{{ site.projects | size }}">{{ site.projects | size }}</span><small>projects</small></div><div class="stat-label">and counting</div></div>
  <div class="stat"><div class="stat-num"><span class="count" data-to="1">1</span><small><span class="launch" role="button" tabindex="0" title="Launch!">🚀</span></small></div><div class="stat-label">rocket launched &amp; recovered</div></div>
</div>

<blockquote class="about-quote">
  <p>
    Empty your mind. Be formless, shapeless — like water.<br>
    Now you put water into a cup, it becomes the cup;<br>
    You put water into a bottle, it becomes the bottle;<br>
    You put it in a teapot, it becomes the teapot.<br>
    Now water can flow, or it can crash.<br>
    <strong>Be water, my friend.</strong>
  </p>
  <footer>— Bruce Lee (1971)</footer>
</blockquote>

## Journey 🧭

<div class="journey">
  <div class="journey-trace"><span class="journey-pulse"></span></div>
  <div class="journey-node">
    <div class="journey-via"></div>
    <div class="journey-school">ZJU</div>
    <div class="journey-place">Haining, China</div>
    <div class="journey-degree">B.Eng. Electrical Engineering &amp; Automation</div>
  </div>
  <div class="journey-node">
    <div class="journey-via"></div>
    <div class="journey-school">UIUC</div>
    <div class="journey-place">Urbana-Champaign, IL</div>
    <div class="journey-degree">B.S. Electrical Engineering</div>
  </div>
  <div class="journey-node">
    <div class="journey-via journey-via-active"></div>
    <div class="journey-school">UCLA</div>
    <div class="journey-place">Los Angeles, CA</div>
    <div class="journey-degree">M.S. Electrical &amp; Computer Engineering · now</div>
  </div>
</div>

## Research Interests 🔬

<div class="interest-grid">
  <div class="interest-card">
    <div class="interest-icon"><i class="fa-solid fa-microchip"></i></div>
    <h3>Analog &amp; Mixed-Signal IC</h3>
    <p>PLLs, high-speed wireline transceivers, op-amps and data converters in CMOS / FinFET.</p>
  </div>
  <div class="interest-card">
    <div class="interest-icon"><i class="fa-solid fa-brain"></i></div>
    <h3>Brain-Computer Interfaces</h3>
    <p>Neural signal decoding, neural modeling, and low-power hardware for BCIs.</p>
  </div>
  <div class="interest-card">
    <div class="interest-icon"><i class="fa-solid fa-bolt"></i></div>
    <h3>AI / ML Systems</h3>
    <p>Deep learning, GPU acceleration with CUDA, and federated learning over wireless channels.</p>
  </div>
</div>

## Featured Projects <span class="launch" role="button" tabindex="0" title="Launch!">🚀</span>

{% assign featured = site.projects | where: "featured", true | sort: "importance" %}
<div class="projects featured-projects">
  <div class="row row-cols-1 row-cols-md-3">
    {% for project in featured %}
      {% include projects.liquid %}
    {% endfor %}
  </div>
</div>

<p class="see-all"><a href="{{ '/projects/' | relative_url }}">See all {{ site.projects | size }} projects →</a></p>

## Technical Stack 🛠️

<div class="skill-group">
  <h4>Analog / Mixed-Signal &amp; Digital IC</h4>
  <div class="skill-tags">
    <span>Cadence Virtuoso</span><span>Spectre</span><span>Verilog</span><span>SystemVerilog</span><span>Synopsys DC</span><span>PrimeTime</span><span>ASIC Flow</span><span>STA</span><span>Xilinx Vivado</span>
  </div>
</div>
<div class="skill-group">
  <h4>AI &amp; Algorithms</h4>
  <div class="skill-tags">
    <span>Python</span><span>PyTorch</span><span>TensorFlow</span><span>CUDA</span><span>Federated Learning</span><span>CNN / LSTM</span><span>BCI Signal Processing</span>
  </div>
</div>
<div class="skill-group">
  <h4>Embedded &amp; Hardware</h4>
  <div class="skill-tags">
    <span>C / C++</span><span>STM32</span><span>PCB Design</span><span>RS-485</span><span>Raspberry Pi</span><span>MATLAB</span><span>CAD &amp; 3D Printing</span>
  </div>
</div>

## On GitHub <i class="fa-brands fa-github"></i>

Most of my course and research code lives on **[github.com/Yonghonghui](https://github.com/Yonghonghui)**. Browse the pinned repositories on the [Repositories page]({{ '/repositories/' | relative_url }}).

<p class="easter-hint">psst… try <kbd>↑</kbd><kbd>↑</kbd><kbd>↓</kbd><kbd>↓</kbd><kbd>←</kbd><kbd>→</kbd><kbd>←</kbd><kbd>→</kbd><kbd>B</kbd><kbd>A</kbd></p>
