export type StoryQuestion = { text: string; format: "none" | "bullets" | "numbers" };

export default function StoryQuestionList({ questions }: { questions: StoryQuestion[] }) {
  let number = 0;
  return <ol>{questions.map((question, index) => {
    if (question.format === "numbers") return <li key={index} className="ms-6 list-decimal" value={++number}>{question.text}</li>;
    return <li key={index} className={question.format === "bullets" ? "ms-6 list-disc" : "list-none"}>{question.text}</li>;
  })}</ol>;
}
