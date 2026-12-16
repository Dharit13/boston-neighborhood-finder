import photos from "./photos.json";
import styles from "./Gallery.module.css";

export default function PhotoCredits() {
  return (
    <details className={styles.credits}>
      <summary>Photo credits</summary>
      <p>Featured photography and new neighborhood images. Photographs are resized and cropped for display. Each retains its original license.</p>
      <ul>
        {Object.entries(photos).map(([id, photo]) => (
          <li key={id}>
            <a href={photo.source} target="_blank" rel="noopener noreferrer">
              {"title" in photo ? photo.title : photo.place}
            </a>{" "}by {photo.author} ·{" "}
            <a href={photo.licenseUrl} target="_blank" rel="noopener noreferrer">{photo.license}</a>
          </li>
        ))}
      </ul>
    </details>
  );
}
