import Image from "next/image";
import TrackRecord from "@/components/TrackRecord";

// The founder's part of the About page.
export default function Founder() {
  return (
    <section className="wide section">
      <div className="founder">
        <Image
          src="/zamil.jpg"
          width={960}
          height={958}
          alt="Muhammed-Muzamil Abdulrahman, founder of Scalar"
        />
        <div>
          <h2>Who started Scalar</h2>
          <p className="founder-name">
            Muhammed-Muzamil Abdulrahman
            <span>Founder, known as Zamil</span>
          </p>
          <p>
            Zamil has been blogging since 2018 and working in digital marketing
            since 2020, and now builds websites and the automation behind them.
            Zamil also owns an event brand, so Scalar is run the way an owner
            would want: a clear price, careful work and honest reports.
          </p>
        </div>
      </div>
      <TrackRecord />
    </section>
  );
}
