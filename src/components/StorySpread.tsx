import { useState } from "react";
import "./StorySpread.css";
import { storyEdition } from "./StoryEditor";
import StoryQuestionList from "./StoryQuestionList";

type Story = {
  id: string;
  title: string;
  paragraphs: readonly string[];
  prompts: readonly string[];
  source?: { label: string; url: string };
};

export default function StorySpread({ story }: { story: Story }) {
  const [spread, setSpread] = useState(0);
  const { pages, spreadPrompts } = storyEdition(story);
  const prompts = spreadPrompts[spread] ?? [];
  const count = Math.max(Math.ceil(pages.length / 2), spreadPrompts.length);
  return <article className="story-spread">
    <div className="story-spread-pages">
      {[0, 1].map(side => {
        const page = pages[spread * 2 + side];
        return <div className="story-spread-page" key={side} style={page && "image" in page ? { aspectRatio: page.aspectRatio } : undefined}>
          {page && ("image" in page ? <img src={page.image} alt={page.name} className="size-full object-contain" /> : <p>{page.text}</p>)}
        </div>;
      })}
    </div>
    <nav className="story-spread-controls" aria-label="故事翻頁">
      <button type="button" aria-label="上一個跨頁" disabled={spread === 0} onClick={() => setSpread(spread - 1)}>‹</button>
      <span aria-live="polite" aria-atomic="true">{spread + 1} / {count}</span>
      <button type="button" aria-label="下一個跨頁" disabled={spread + 1 >= count} onClick={() => setSpread(spread + 1)}>›</button>
    </nav>
    {prompts.length > 0 && <section aria-label="親子討論問題" className="story-spread-questions">
      <StoryQuestionList questions={prompts} />
    </section>}
    {story.source && <a className="story-spread-source" href={story.source.url} target="_blank" rel="noreferrer">{story.source.label} ↗</a>}
  </article>;
}
