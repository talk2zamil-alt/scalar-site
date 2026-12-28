import Image from "next/image";

const screens = [
  { id: "home", label: "Home page", alt: "The demo restaurant's home page" },
  { id: "menu", label: "Menu", alt: "The menu with prices in naira" },
  {
    id: "chat",
    label: "AI assistant",
    alt: "The assistant suggesting two dishes under ₦8,000",
  },
  { id: "book", label: "Booking", alt: "The booking form, filled in for four" },
];

// Phones only: one website picture, with buttons that switch it.
export default function PhoneScreens() {
  return (
    <fieldset className="phone-screens" aria-label="Parts of the website">
      {screens.map((screen, index) => (
        <input
          key={screen.id}
          type="radio"
          name="screen"
          id={`screen-${screen.id}`}
          defaultChecked={index === 0}
        />
      ))}
      <div className="browser">
        <div className="browser-bar">
          <i />
          <i />
          <i />
          <span>spice-route-next.vercel.app</span>
        </div>
        {screens.map((screen) => (
          <Image
            key={screen.id}
            className={`show-${screen.id}`}
            src={`/work/screen-${screen.id}.jpg`}
            width={900}
            height={720}
            alt={screen.alt}
          />
        ))}
      </div>
      <div className="chips">
        {screens.map((screen) => (
          <label key={screen.id} htmlFor={`screen-${screen.id}`}>
            {screen.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
