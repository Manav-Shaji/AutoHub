import { Badge, Button, Card, Container } from "react-bootstrap";
import { CarFront, CalendarClock, MapPin } from "lucide-react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { getMyEnquiries } from "../redux/enquiriesSlice.js";

function MyEnquiries() {
  const currentUser = useSelector((state) => state.user.currentUser);
  const enquiries = useSelector((state) => state.enquiries);
  const myEnquiries = getMyEnquiries(enquiries, currentUser).sort(
    (a, b) => new Date(b.date) - new Date(a.date),
  );

  return (
    <main className="account-page p-3 p-md-4">
      <Container>
        <header className="mb-4">
          <p className="section-eyebrow mb-1">My garage</p>
          <h1>My test-drive requests</h1>
          <p className="text-body-secondary">View your demo enquiries and their latest status.</p>
        </header>
        {myEnquiries.length === 0 ? (
          <Card className="auto-enquiry-empty">
            <Card.Body><span className="auto-empty-icon"><CarFront size={26} aria-hidden="true" /></span>
              <p>No requests yet. Explore car listings to request a test drive.</p>
              <Button as={Link} to="/">Browse cars</Button>
            </Card.Body>
          </Card>
        ) : (
          <div className="d-grid gap-3">
            {myEnquiries.map((enquiry) => (
              <Card key={enquiry.id} className="auto-enquiry-card">
                <Card.Header className="d-flex flex-wrap justify-content-between gap-2">
                  <strong>{enquiry.id}</strong>
                  <Badge bg={enquiry.status === "CANCELLED" ? "secondary" : "primary"}>
                    {enquiry.status}
                  </Badge>
                </Card.Header>
                <Card.Body>
                  <h2 className="h5">{enquiry.carName}</h2>
                  <p className="mb-1">Listing price: ₹{enquiry.price.toLocaleString("en-IN")}</p>
                  <p className="auto-enquiry-meta mb-1"><MapPin size={17} aria-hidden="true" /> {enquiry.location}</p>
                  <p className="auto-enquiry-meta text-body-secondary mb-2"><CalendarClock size={17} aria-hidden="true" />
                    Requested on {new Date(enquiry.date).toLocaleString("en-IN")}
                  </p>
                  <Button variant="outline-primary" size="sm" as={Link} to={`/car/${enquiry.carId}`}>
                    View listing
                  </Button>
                </Card.Body>
              </Card>
            ))}
          </div>
        )}
      </Container>
    </main>
  );
}

export default MyEnquiries;
