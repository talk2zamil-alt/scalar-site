import { questions } from "@/lib/site";

export default function Questions() {
  return (
    <section className="wide section questions" id="questions">
      <h2>Good to know before you start</h2>
      <div>
        {questions.map((item) => (
          <details key={item.question}>
            <summary>{item.question}</summary>
            <p>{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
