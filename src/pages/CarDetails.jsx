import { useParams, useNavigate } from "react-router-dom";
import { Container, Row, Col, Card, Badge, Button } from "react-bootstrap";
import { ChevronLeft, Heart, CalendarCheck, CalendarDays, CarFront, Fuel, Gauge, GitCompareArrows, MapPin, Palette, UsersRound } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";
import { DEMO_ADMIN_EMAIL } from "../redux/userSlice.js";
import { enquiryRequested, isOpenEnquiry } from "../redux/enquiriesSlice.js";
import { CarImage, ImageAttribution } from "../components/CarCard";

// Each of these sections displays information from the selected car.
function VehicleOverview({ car }) {
  return (
    <Card className="detail-overview-card mt-4">
      <Card.Body>
        <h2 className="auto-icon-heading"><CarFront size={21} aria-hidden="true" /> Vehicle overview</h2>
        <p>
          A {car.year} {car.make} {car.model} finished in {car.color},
          located in {car.location}. This {car.bodyType.toLowerCase()}{" "}
          is powered by a {car.fuelType.toLowerCase()} engine and uses
          a {car.transmission.toLowerCase()} transmission.
        </p>
      </Card.Body>
    </Card>
  );
}

function VehicleSpecifications({ car }) {
  return (
    <Card className="detail-spec-card mt-4">
      <Card.Body>
        <h2>Car specifications</h2>
        <dl className="detail-spec-grid">
          <div>
            <dt><CarFront size={16} aria-hidden="true" /> Body type</dt>
            <dd>{car.bodyType}</dd>
          </div>
          <div>
            <dt><Palette size={16} aria-hidden="true" /> Color</dt>
            <dd>{car.color}</dd>
          </div>
          <div>
            <dt><UsersRound size={16} aria-hidden="true" /> Previous owners</dt>
            <dd>{car.owners}</dd>
          </div>
          <div>
            <dt><MapPin size={16} aria-hidden="true" /> Location</dt>
            <dd>{car.location}</dd>
          </div>
        </dl>
      </Card.Body>
    </Card>
  );
}

function CarDetails({
  cars,
  favourites = [],
  onToggleFavourite = () => {},
  compareIds = [],
  onToggleCompare = () => {},
}) {
  const { id } = useParams();
  const navigate = useNavigate();
  const car = cars.find((item) => item.id === Number(id));
  const dispatch = useDispatch();
  const currentUser = useSelector((state) => state.user.currentUser);
  const enquiries = useSelector((state) => state.enquiries);

  const sellerEmail = car?.sellerEmail || DEMO_ADMIN_EMAIL;
  const isOwner = currentUser?.email === sellerEmail;
  const isStaff = currentUser?.role === "admin" || currentUser?.role === "seller";
  const requestPath = isStaff ? "/dashboard/my-requests" : "/garage/enquiries";
  const hasOpenEnquiry = enquiries.some(
    (enquiry) => enquiry.carId === car?.id &&
      enquiry.buyerEmail === currentUser?.email &&
      isOpenEnquiry(enquiry),
  );

  const handleEnquiry = () => {
    if (!currentUser) {
      navigate("/login", { state: { from: `/car/${id}` } });
      return;
    }
    // Only signed-in buyers may open a new enquiry on an available listing.
    if (!car || !car.isAvailable || isOwner || hasOpenEnquiry) return;

    const date = new Date();
    dispatch(enquiryRequested({
      id: "REQ-" + date.getTime(),
      carId: car.id,
      carName: `${car.make} ${car.model}`,
      price: car.price,
      location: car.location,
      sellerEmail,
      buyerEmail: currentUser.email,
      buyerName: currentUser.name,
      date: date.toISOString(),
      status: "REQUESTED",
    }));
    toast.success("Demo enquiry submitted.");
    navigate(requestPath);
  };

  if (!car) {
    return (
      <>
        <main>
          <Container className="details-main text-center">
            <h1>Car Not Found</h1>
            <Button onClick={() => navigate("/")}>Back to Home</Button>
          </Container>
        </main>
      </>
    );
  }

  const carName = `${car.make} ${car.model}`;
  const isFavourite = favourites.includes(car.id);
  const isCompared = compareIds.includes(car.id);
  const compareIsFull = compareIds.length >= 3;
  let compareAriaLabel = `Add ${carName} to compare`;
  if (isCompared) {
    compareAriaLabel = `Remove ${carName} from compare`;
  } else if (compareIsFull) {
    compareAriaLabel = "Compare limit reached: three cars maximum";
  }

  return (
    <>
      <main className="details-main auto-showroom-details">
        <Container>
          <nav className="detail-breadcrumb" aria-label="Breadcrumb">
            <Button
              variant="outline-dark"
              className="detail-back"
              onClick={() => navigate("/")}>
              <ChevronLeft className="nav-icon" aria-hidden="true" />
              Back to listings
            </Button>
          </nav>

          <header className="auto-vehicle-heading">
            <div><p className="auto-form-kicker">VEHICLE SHOWROOM</p><h1>{carName}</h1><span className="auto-vehicle-location"><MapPin size={16} aria-hidden="true" /> {car.location} · {car.year} · {car.bodyType}</span></div>
            <Badge bg={car.isAvailable ? "success" : "secondary"}>{car.isAvailable ? "Available" : "Unavailable"}</Badge>
          </header>
          <Row className="g-4 align-items-start">
            <Col lg={7}>
              <Card className="detail-image-card">
                <div className="detail-image-wrap">
                  {car.isAvailable && (
                    <span className="detail-availability">Available</span>
                  )}
                  <CarImage car={car} className="detail-image" />
                </div>
                <ImageAttribution credit={car.imageCredit} />
              </Card>

              <VehicleOverview car={car} />
            </Col>

            <Col lg={5}>
              <Card className="detail-summary-card">
                <Card.Body>
                  <p className="detail-kicker">
                    {car.year} {car.bodyType}
                  </p>
                  <h2 className="auto-vehicle-summary-name">{carName}</h2>
                  <small className="text-body-secondary">Listing price</small>
                  <h2 className="detail-price">
                    ₹{car.price.toLocaleString("en-IN")}
                  </h2>

                  <div className="detail-badges">
                    {car.fuelType === "Electric" && (
                      <Badge bg="success">Electric</Badge>
                    )}
                    {car.owners === 1 && <Badge bg="info">Single Owner</Badge>}
                    <Badge bg={car.isAvailable ? "success" : "danger"}>
                      {car.isAvailable ? "Available" : "Unavailable"}
                    </Badge>
                  </div>

                  <dl className="detail-highlight-grid">
                    <div>
                      <dt><CalendarDays size={16} aria-hidden="true" /> Year</dt>
                      <dd>{car.year}</dd>
                    </div>
                    <div>
                      <dt><Gauge size={16} aria-hidden="true" /> Mileage</dt>
                      <dd>{car.mileage.toLocaleString("en-IN")} km</dd>
                    </div>
                    <div>
                      <dt><Fuel size={16} aria-hidden="true" /> Fuel</dt>
                      <dd>{car.fuelType}</dd>
                    </div>
                    <div>
                      <dt><GitCompareArrows size={16} aria-hidden="true" /> Transmission</dt>
                      <dd>{car.transmission}</dd>
                    </div>
                  </dl>

                  <div className="detail-actions">
                    <Button
                      variant={isFavourite ? "danger" : "outline-danger"}
                      onClick={() => onToggleFavourite(car.id)}
                      aria-label={
                        isFavourite
                          ? `Remove ${carName} from favourites`
                          : `Add ${carName} to favourites`
                      }>
                      <Heart
                        className="nav-icon"
                        fill={isFavourite ? "currentColor" : "none"}
                        aria-hidden="true"
                      />
                      {isFavourite ? "Saved" : "Save"}
                    </Button>

                    <Button
                      variant={isCompared ? "success" : "outline-primary"}
                      onClick={() => onToggleCompare(car.id)}
                      disabled={!isCompared && compareIsFull}
                      aria-label={compareAriaLabel}>
                      {isCompared ? "Added to Compare" : "Compare"}
                    </Button>
                  </div>
                  <div className="auto-test-drive-box mt-3">
                    <p className="auto-test-drive-label">Interested in this car?</p>
                    {hasOpenEnquiry ? (
                      <Button as={Link} to={requestPath} className="w-100" variant="outline-primary">
                        View your enquiry
                      </Button>
                    ) : (
                      <Button
                        onClick={handleEnquiry}
                        disabled={!car.isAvailable || isOwner}
                        className="w-100"
                        variant="primary">
                        <CalendarCheck size={18} className="me-2" aria-hidden="true" />
                        Request test drive
                      </Button>
                    )}
                    <small className="text-body-secondary d-block mt-2">
                      {isOwner ? "This is your own listing." : "Demo only: a request is saved in this browser."}
                    </small>
                  </div>
                </Card.Body>
              </Card>

              <VehicleSpecifications car={car} />
            </Col>
          </Row>
        </Container>
      </main>
    </>
  );
}

export default CarDetails;
