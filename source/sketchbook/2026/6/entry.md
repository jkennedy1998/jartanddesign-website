# entry-data

## title
no one can read my typeface
## subtitle
I had to switch my typeface because no one could read what I was saying and adding another toggle into this site for accessibility would be stubborn. Maybe in a few iterations I will have Thaum Mono body copy ready.
## description
A short tuning pass for the site’s reading face.
Thaum Mono still sets the grid, headings, and controls. JetBrains Mono now carries the longer copy on the same rhythm while the display face keeps evolving.
## preset
custom-with-copy
## colors
- title: eee
- subtitle: e0b34e
- description: eee
- background: e36325
- brightness: dark

## html
<div class="typeface-calibration-tool">
<div class="typeface-grid-pair">
  <pre class="typeface-grid typeface-grid-thaum" aria-hidden="true">MMMMMMMMMMMMMMMMMMMMMMMMM
MMMMMMMMMMMMMMMMMMMMMMMMM
MMMMMMMMMMMMMMMMMMMMMMMMM
MMMMMMMMMMMMMMMMMMMMMMMMM
MMMMMMMMMMMMMMMMMMMMMMMMM
MMMMMMMMMMMMMMMMMMMMMMMMM
MMMMMMMMMMMMMMMMMMMMMMMMM
MMMMMMMMMMMMMMMMMMMMMMMMM
MMMMMMMMMMMMMMMMMMMMMMMMM
MMMMMMMMMMMMMMMMMMMMMMMMM
MMMMMMMMMMMMMMMMMMMMMMMMM
MMMMMMMMMMMMMMMMMMMMMMMMM
MMMMMMMMMMMMMMMMMMMMMMMMM
MMMMMMMMMMMMMMMMMMMMMMMMM
MMMMMMMMMMMMMMMMMMMMMMMMM
MMMMMMMMMMMMMMMMMMMMMMMMM
MMMMMMMMMMMMMMMMMMMMMMMMM
MMMMMMMMMMMMMMMMMMMMMMMMM
MMMMMMMMMMMMMMMMMMMMMMMMM
MMMMMMMMMMMMMMMMMMMMMMMMM
MMMMMMMMMMMMMMMMMMMMMMMMM
MMMMMMMMMMMMMMMMMMMMMMMMM
MMMMMMMMMMMMMMMMMMMMMMMMM
MMMMMMMMMMMMMMMMMMMMMMMMM
MMMMMMMMMMMMMMMMMMMMMMMMM</pre>
  <pre class="typeface-grid typeface-grid-jetbrains" aria-hidden="true">MMMMMMMMMMMMMMMMMMMMMMMMM
MMMMMMMMMMMMMMMMMMMMMMMMM
MMMMMMMMMMMMMMMMMMMMMMMMM
MMMMMMMMMMMMMMMMMMMMMMMMM
MMMMMMMMMMMMMMMMMMMMMMMMM
MMMMMMMMMMMMMMMMMMMMMMMMM
MMMMMMMMMMMMMMMMMMMMMMMMM
MMMMMMMMMMMMMMMMMMMMMMMMM
MMMMMMMMMMMMMMMMMMMMMMMMM
MMMMMMMMMMMMMMMMMMMMMMMMM
MMMMMMMMMMMMMMMMMMMMMMMMM
MMMMMMMMMMMMMMMMMMMMMMMMM
MMMMMMMMMMMMMMMMMMMMMMMMM
MMMMMMMMMMMMMMMMMMMMMMMMM
MMMMMMMMMMMMMMMMMMMMMMMMM
MMMMMMMMMMMMMMMMMMMMMMMMM
MMMMMMMMMMMMMMMMMMMMMMMMM
MMMMMMMMMMMMMMMMMMMMMMMMM
MMMMMMMMMMMMMMMMMMMMMMMMM
MMMMMMMMMMMMMMMMMMMMMMMMM
MMMMMMMMMMMMMMMMMMMMMMMMM
MMMMMMMMMMMMMMMMMMMMMMMMM
MMMMMMMMMMMMMMMMMMMMMMMMM
MMMMMMMMMMMMMMMMMMMMMMMMM
MMMMMMMMMMMMMMMMMMMMMMMMM</pre>
</div>
<div class="typeface-sample typeface-sample-thaum">
  <p class="tg-w640">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
  <p class="tg-w320">Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
  <p class="tg-w160">Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi.</p>
  <p class="tg-w80">Duis aute irure dolor in reprehenderit in voluptate velit esse cillum.</p>
</div>
<div class="typeface-sample typeface-sample-jetbrains">
  <p class="jb-w800">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
  <p class="jb-w700">Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
  <p class="jb-w500">Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi.</p>
  <p class="jb-w400">Duis aute irure dolor in reprehenderit in voluptate velit esse cillum.</p>
</div>
<div class="typeface-tuner">
  <div class="typeface-tuner-row">
    <span class="typeface-tuner-label">font2 size</span>
    <input class="typeface-tuner-slider" type="range" min="8" max="20" step="0.05" value="12.95" oninput="document.documentElement.style.setProperty('--body-copy-font-size', this.value + 'px'); this.nextElementSibling.textContent = this.value + 'px';">
    <output class="typeface-tuner-value">12.95px</output>
  </div>
  <div class="typeface-tuner-row">
    <span class="typeface-tuner-label">font2 leading</span>
    <input class="typeface-tuner-slider" type="range" min="10" max="24" step="0.05" value="16.05" oninput="document.documentElement.style.setProperty('--body-copy-line-height', this.value + 'px'); this.nextElementSibling.textContent = this.value + 'px';">
    <output class="typeface-tuner-value">16.05px</output>
  </div>
  <div class="typeface-tuner-row">
    <span class="typeface-tuner-label">font2 kerning</span>
    <input class="typeface-tuner-slider" type="range" min="-3" max="6" step="0.05" value="2.25" oninput="document.documentElement.style.setProperty('--body-copy-letter-spacing', this.value + 'px'); this.nextElementSibling.textContent = this.value + 'px';">
    <output class="typeface-tuner-value">2.25px</output>
  </div>
  <div class="typeface-tuner-row">
    <span class="typeface-tuner-label">font2 horizontal offset</span>
    <input class="typeface-tuner-slider" type="range" min="-10" max="10" step="0.05" value="1.55" oninput="document.documentElement.style.setProperty('--body-copy-offset-x', this.value + 'px'); this.nextElementSibling.textContent = this.value + 'px';">
    <output class="typeface-tuner-value">1.55px</output>
  </div>
  <div class="typeface-tuner-row">
    <span class="typeface-tuner-label">font2 vertical offset</span>
    <input class="typeface-tuner-slider" type="range" min="-10" max="10" step="0.05" value="0" oninput="document.documentElement.style.setProperty('--body-copy-offset-y', this.value + 'px'); this.nextElementSibling.textContent = this.value + 'px';">
    <output class="typeface-tuner-value">0px</output>
  </div>
</div>
</div>
<style>
  .typeface-tuner {
    margin-top: 1.5rem;
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    font-family: var(--body-copy-font);
    color: var(--fg);
  }
  .typeface-tuner-row {
    display: grid;
    grid-template-columns: 11rem 1fr 4.5rem;
    align-items: center;
    gap: 0.75rem;
  }
  .typeface-tuner-label {
    font-size: 0.85rem;
    letter-spacing: 0.05em;
  }
  .typeface-tuner-value {
    font-size: 0.85rem;
    text-align: right;
  }
  .typeface-tuner-slider {
    width: 100%;
  }
</style>
