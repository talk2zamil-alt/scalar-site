import { founderStory } from "@/lib/site";

export default function TrackRecord() {
  return (
    <ul className="record">
      {founderStory.map((item) => (
        <li key={item.title}>
          <strong>{item.year}</strong>
          <h3>{item.title}</h3>
          <div>
            <p>{item.text}</p>
            {item.href && (
              <a href={item.href} target="_blank" rel="noopener noreferrer">
                {item.linkText}
              </a>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}
