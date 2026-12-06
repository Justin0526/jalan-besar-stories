// Story card that slides up over the AR view
import { esc } from '../util.js';

// Split the story into sentences so they can fade in one by one
const lines = (text) =>
  String(text).split(/(?<=[.!?]["”]?)\s+/)
    .map((s, i) => `<span class="line" style="--i:${i}">${esc(s)} </span>`)
    .join('');

export function storyCard(stop, personaName, isLast) {
  return `
    <div class="sheet" role="dialog" aria-label="${esc(personaName)}'s story" data-sheet>
      <p class="eyebrow">Stop ${stop.id} · ${esc(stop.title)}</p>
      <h2>${esc(personaName)}'s story</h2>
      <p class="story">${lines(stop.story)}</p>
      <div class="fact">
        <p class="eyebrow">Did you know?</p>
        <p>${esc(stop.fact.text)}</p>
        <p class="small muted">Source: ${esc(stop.fact.source)}</p>
      </div>
      <button class="btn" data-next>${isLast ? 'Finish chapter' : 'Next stop'}</button>
    </div>`;
}

export function openStoryCard(root) {
  const sheet = root.querySelector('[data-sheet]');
  sheet.classList.add('open');
  return sheet;
}
