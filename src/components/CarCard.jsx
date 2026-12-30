import { useState } from "react";
import { Card, Button, Badge } from "react-bootstrap";
import { CalendarDays, Fuel, Gauge, GitCompareArrows, Heart, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

export function CarImage({ car, className }) {
  const [failedImage, setFailedImage] = useState(null);
  const carName = `${car.make} ${car.model}`;

  if (failedImage === car.image) {
    return (
      <div
        className={`${className} car-image-fallback`}
        role="img"
        aria-label={`${carName} reference photo unavailable`}>
        <span>{carName}</span>
        <small>Reference photo unavailable</small>
      </div>
    );
  }

  return (
    <img
      src={car.image}
      alt={`${carName} reference photo`}
      className={className}
      loading="lazy"
      onError={() => setFailedImage(car.image)}
      decoding="async"
    />
  );
}

export function ImageAttribution({ credit }) {
  if (!credit) return null;

  return (
    <div className="image-attribution">
      <span>Representative photo</span>
      <span aria-hidden="true">·</span>
      <a
        href={credit.sourceUrl}
        target="_blank"
        rel="noreferrer"
        aria-label={`View image source: ${credit.title}`}>
        {credit.author}
      </a>
      <span aria-hidden="true">·</span>
      {credit.licenseUrl ? (
        <a href={credit.licenseUrl} target="_blank" rel="noreferrer">
          {credit.license}
        </a>
      ) : (
        <span>{credit.license}</span>
      )}
    </div>
  );
}

function CarCard({
  car,
  isFavourite,
  onToggleFavourite,
  isCompared,
  onToggleCompare,
  compareIdsFull,
}) {
  return (
    <Card className="h-100 shadow-sm car-card">
      <div className="car-image-wrap">
        <Link className="car-photo-link" to={`/car/${car.id}`} aria-label={`View ${car.make} ${car.model} details`}>
          <CarImage car={car} className="car-image" />
          {car.isAvailable && <span className="availability-badge">Available</span>}
        </Link>
      </div>
      <ImageAttribution credit={car.imageCredit} />

      <Card.Body>
        <div className="card-meta">
          {car.fuelType === "Electric" && (
            <Badge bg="success">Electric</Badge>
          )}

          {car.owners === 1 && <Badge bg="info">Single Owner</Badge>}
        </div>

        <h3 className="car-title">
          {car.make} {car.model}
        </h3>

        <p className="car-price">
          ₹{car.price.toLocaleString("en-IN")}
        </p>

        <div className="car-spec auto-car-spec-grid">
          <span><CalendarDays size={15} aria-hidden="true" /> {car.year}</span><span><Gauge size={15} aria-hidden="true" /> {car.mileage.toLocaleString("en-IN")} km</span>
          <span><Fuel size={15} aria-hidden="true" /> {car.fuelType}</span><span><GitCompareArrows size={15} aria-hidden="true" /> {car.transmission}</span>
          <span className="auto-car-location"><MapPin size={15} aria-hidden="true" /> {car.location}</span>
        </div>

        <div className="card-actions">
          <Button
            variant={isFavourite ? "danger" : "outline-danger"}
            className="card-action-button card-favourite"
            onClick={() => onToggleFavourite(car.id)}
            aria-label={
              isFavourite ? "Remove from favourites" : "Add to favourites"
            }>
            <Heart
              fill={isFavourite ? "currentColor" : "none"}
              aria-hidden="true"
            />
          </Button>
          <Button
            variant={isCompared ? "success" : "outline-primary"}
            className="compare-button"
            onClick={() => onToggleCompare(car.id)}
            disabled={!isCompared && compareIdsFull}>
            {isCompared ? "✓ Added to Compare" : "Compare"}
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
}

export default CarCard;
