
import Image from "next/image";
import "./HomePhotos.css";

const photos = [
  {
    image: "/images/eva.webp",
    className: "home-photo-large",
  },
  {
    image: "/images/evcd.jpeg",
    className: "",
  },
  {
    image: "/images/evg.webp",
    className: "",
  },
  {
    image: "/images/evd.webp",
    className: "",
  },
  {
    image: "/images/lib.jpeg",
    className: "",
  },
];

export default function HomePhotos() {
  return (
    <section className="home-photos">
      <div className="home-photos-container">
        <div className="home-photos-grid">
          {photos.map((photo, index) => (
            <div
              key={photo.image}
              className={`home-photo-card ${photo.className}`}
            >
              <Image
                src={photo.image}
                alt={`School gallery photo ${index + 1}`}
                fill
                priority={index === 0}
                sizes="(max-width: 600px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
