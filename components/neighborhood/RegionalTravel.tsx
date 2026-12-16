import { Icon } from "@/components/gallery/Artwork";
import { regionalTravel, type TravelDestination } from "@/lib/regionalTravel";
import type { Neighborhood } from "@/lib/types";
import styles from "./RegionalTravel.module.css";

const services = [
  { id: "airport", title: "Logan Airport", info: "Airport info" },
  { id: "amtrak", title: "Amtrak", info: "Station info" },
  { id: "commuterRail", title: "MBTA Commuter Rail", info: "Station info" },
] as const;

type Service = typeof services[number];
type Center = Neighborhood["centroid"];

function ServiceIcon({ mode }: { mode: Service["id"] }) {
  return (
    <span className={styles.symbol} data-mode={mode} aria-hidden="true">
      {mode === "commuterRail" ? <Icon name="transit" size={22} /> : (
        <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor"
          strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          {mode === "airport" ? (
            <path d="m2.5 8.6 2-2 8.2 2 5.2-5.2c1-1 2.6-1.2 3.2-.6.7.7.4 2.3-.6 3.3l-5.1 5.2 2 8.2-2 2-4.3-6.1-4.5 3.5.1 2.1-1.4 1-1.1-2.5L2 18.4l1-1.3 2.1.1 3.5-4.4z" />
          ) : (
            <path d="M2 5h8.5c4.2 0 8 3.4 11.3 9.2.5.9-.2 1.8-1.1 1.8H2m0 3h20M3 9h2m3 0h2m3-3 2 4h3M2 13h11" />
          )}
        </svg>
      )}
    </span>
  );
}

function ServiceDetail({ service, stop }: { service: Service; stop: TravelDestination }) {
  if (service.id === "airport") {
    return <p>Closest arrivals curb. Check your flight’s terminal before you go.</p>;
  }

  const routes = stop.routes.join(" · ");
  const prefix = service.id === "commuterRail" ? "Purple Line · " : "";
  if (stop.routes.length > 3) {
    return (
      <details>
        <summary>{prefix}{stop.routes.length} routes</summary>
        <p>{routes}</p>
      </details>
    );
  }
  return <p>{prefix}{routes}</p>;
}

export default function RegionalTravel({ center }: { center: Center }) {
  const destinations = regionalTravel(center);
  return (
    <section className={styles.panel} aria-label="Airport & rail">
      <div className={styles.heading}>
        <h2>Airport &amp; rail</h2>
        <p>Straight-line distances from the neighborhood center to the nearest terminal and stations.</p>
      </div>
      <ul className={styles.connections}>
        {services.map(service => {
          const stop = destinations[service.id];
          const destination = service.id === "airport" ? stop.name : `${stop.name}, ${service.title}`;
          const params = new URLSearchParams({
            api: "1",
            origin: `${center.lat},${center.lng}`,
            destination: `${stop.lat},${stop.lng}`,
          });
          return (
            <li key={service.id} className={styles.connection}>
              <div className={styles.mode}>
                <ServiceIcon mode={service.id} />
                {service.title}
                <span className={styles.distance}>{stop.miles < 0.1 ? "<0.1" : stop.miles.toFixed(1)} mi</span>
              </div>
              <h3>{service.id === "airport" ? stop.name.replace(/^Logan /, "") : stop.name}</h3>
              <ServiceDetail service={service} stop={stop} />
              <div className={styles.links}>
                <a href={`https://www.google.com/maps/dir/?${params}`}
                  aria-label={`Directions to ${destination}`}
                  target="_blank" rel="noopener noreferrer">
                  Directions <Icon name="arrow" size={17} />
                </a>
                <a href={stop.url} aria-label={`${service.info} for ${destination}`}
                  target="_blank" rel="noopener noreferrer">
                  {service.info} <Icon name="arrow" size={17} />
                </a>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
