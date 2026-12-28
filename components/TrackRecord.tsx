import Link from "next/link";
import { trackRecord } from "@/lib/site";

export default function TrackRecord() {
  return (
    <ul className="record">
      {trackRecord.map((item) => (
        <li key={item.title}>
          <strong>{item.year}</strong>
          <h3>{item.title}</h3>
          <div>
            <p>{item.text}</p>
            {item.href && <Link href={item.href}>{item.linkText}</Link>}
          </div>
        </li>
      ))}
    </ul>
  );
}
