import { steps } from "@/lib/site";

export default function Steps() {
  return (
    <div className="soft">
      <section className="wide section">
        <h2>How we work with you</h2>
        <ol className="ruled four steps">
          {steps.map((step) => (
            <li key={step.title}>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
