import { Container } from "react-bootstrap";
import { Heart } from "lucide-react";
import { Link } from "react-router-dom";
import CarList from "../components/CarList";

function Favourites({
  cars,
  favourites,
  onToggleFavourite,
  compareIds,
  onToggleCompare,
}) {
  const favouriteCars = cars.filter((car) => favourites.includes(car.id));

  return (
    <>

      <Container className="page-main auto-shortlist-page">
        <p className="auto-form-kicker">YOUR SHORTLIST</p><h1 className="fw-bold mb-2">My Favourites</h1>

        <p className="text-muted mb-4">{favouriteCars.length} favourite cars</p>

        {favouriteCars.length > 0 ? (
          <CarList
            cars={favouriteCars}
            favourites={favourites}
            onToggleFavourite={onToggleFavourite}
            compareIds={compareIds}
            onToggleCompare={onToggleCompare}
            showcase
          />
        ) : (
          <div className="empty-state text-center py-5"><span className="auto-empty-icon"><Heart size={28} aria-hidden="true" /></span>
            <h4>No Favourite Cars Yet</h4>

            <p className="text-muted">
              Add cars to your favourites to see them here.
            </p><Link to="/" className="btn btn-primary">Browse listings</Link>
          </div>
        )}
      </Container>
    </>
  );
}

export default Favourites;
