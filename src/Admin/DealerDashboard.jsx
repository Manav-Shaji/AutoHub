import { Badge, Card, Col, Container, Form, Row, Table } from "react-bootstrap";
import { CalendarCheck, CalendarClock, CarFront, Building2, IndianRupee, UsersRound, Store, ShieldCheck } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import {
  ENQUIRY_STATUSES,
  enquiryStatusChanged,
  getReceivedEnquiries,
  isOpenEnquiry,
} from "../redux/enquiriesSlice.js";


const EMPTY_LIST = [];

const ROLE_CARDS = [
  { role: "user", label: "Buyers", icon: UsersRound, description: "Registered car shoppers" },
  { role: "seller", label: "Dealers", icon: Store, description: "Car listing partners" },
  { role: "admin", label: "Admins", icon: ShieldCheck, description: "Showroom administrators" },
];

// Reuse the same display card for each dashboard statistic.
function DashboardMetric({ icon: Icon, label, value, description }) {
  return (
    <Card className="h-100 auto-metric-card">
      <Card.Body>
        <span className="auto-metric-icon">
          <Icon size={20} aria-hidden="true" />
        </span>
        <p className="text-body-secondary mb-1">{label}</p>
        <strong className={description ? "fs-3 d-block mb-1" : "fs-3"}>
          {value}
        </strong>
        {description && <small className="text-body-secondary">{description}</small>}
      </Card.Body>
    </Card>
  );
}

function DealerDashboard({ cars = [] }) {
  const dispatch = useDispatch();
  const currentUser = useSelector((state) => state.user.currentUser);
  const enquiries = useSelector((state) => state.enquiries);
  const receivedEnquiries = [...getReceivedEnquiries(enquiries, currentUser)].sort(
    (a, b) => new Date(b.date) - new Date(a.date),
  );
  const openEnquiries = receivedEnquiries.filter(isOpenEnquiry);
  const handleStatusChange = (id, status) => {
    if (!receivedEnquiries.some((enquiry) => enquiry.id === id)) return;
    dispatch(enquiryStatusChanged({ id, status, user: currentUser }));
    toast.success("Enquiry status updated.");
  };
  const accounts = useSelector((state) => state.user.accounts || EMPTY_LIST);
  const isAdmin = currentUser?.role === "admin";
  const visibleCars = isAdmin
    ? cars
    : cars.filter((car) => car.sellerEmail === currentUser?.email);

  const uniqueBrands = new Set(
    visibleCars.map((car) => car.make).filter(Boolean),
  ).size;
  const totalPrice = visibleCars.reduce(
    (sum, car) => sum + Number(car.price || 0),
    0,
  );
  const averagePrice = visibleCars.length > 0
    ? Math.round(totalPrice / visibleCars.length)
    : 0;

  return (
    <main className="admin-page" style={{ padding: "2rem" }}>
      <Container>
        <header className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
          <div>
            <p className="section-eyebrow mb-1">Showroom operations</p>
            <h1 className="mb-1">
              {isAdmin ? "Dealer dashboard" : "Seller dashboard"}
            </h1>
            <p className="text-body-secondary mb-0">
              {isAdmin
                ? "Overview of registered accounts and car showroom inventory."
                : "Overview of car listings managed by your dealer account."}
            </p>
          </div>
          <Badge bg="light" text="dark">
            Live showroom data
          </Badge>
        </header>

        <Row className="g-3 mb-4">
          <Col xs={12} sm={6}>
            <DashboardMetric
              icon={CalendarCheck}
              label="Received test-drive requests"
              value={receivedEnquiries.length}
            />
          </Col>
          <Col xs={12} sm={6}>
            <DashboardMetric
              icon={CalendarClock}
              label="Open requests"
              value={openEnquiries.length}
            />
          </Col>
        </Row>
        <Card className="mb-4 auto-dashboard-table">
          <Card.Header>
            <h2 className="h5 mb-1">Received enquiries</h2>
            <small className="text-body-secondary">Review and update test-drive requests.</small>
          </Card.Header>
          <Card.Body className="p-0">
            {receivedEnquiries.length === 0 ? (
              <p className="text-body-secondary p-3 mb-0">No enquiries received yet.</p>
            ) : (
              <div className="table-responsive">
                <Table hover className="align-middle mb-0">
                  <thead>
                    <tr><th>Request</th><th>Car</th><th>Buyer</th><th>Placed</th><th>Status</th></tr>
                  </thead>
                  <tbody>
                    {receivedEnquiries.map((enquiry) => (
                      <tr key={enquiry.id}>
                        <td>{enquiry.id}</td>
                        <td>{enquiry.carName}<br /><small>{enquiry.location}</small></td>
                        <td>{enquiry.buyerName}<br /><small>{enquiry.buyerEmail}</small></td>
                        <td>{new Date(enquiry.date).toLocaleString("en-IN")}</td>
                        <td>
                          <Form.Select
                            size="sm"
                            value={enquiry.status}
                            aria-label={`Update status for ${enquiry.id}`}
                            onChange={(event) => handleStatusChange(enquiry.id, event.target.value)}>
                            {ENQUIRY_STATUSES.map((status) => (
                              <option key={status} value={status}>{status}</option>
                            ))}
                          </Form.Select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </div>
            )}
          </Card.Body>
        </Card>

        {isAdmin && (
          <Row className="g-3 mb-4">
            {ROLE_CARDS.map(({ role, label, description, icon: Icon }) => {
              const count = accounts.filter(
                (account) => (account.role || "user") === role,
              ).length;
              return (
                <Col key={role} xs={12} md={4}>
                  <DashboardMetric icon={Icon} label={label} value={count} description={description} />
                </Col>
              );
            })}
          </Row>
        )}

        <Row className="g-3">
          <Col xs={12} md={4}>
            <DashboardMetric
              icon={CarFront}
              label="Car listings"
              value={visibleCars.length}
              description="Vehicles visible to this account"
            />
          </Col>
          <Col xs={12} md={4}>
            <DashboardMetric
              icon={Building2}
              label="Brands represented"
              value={uniqueBrands}
              description="Distinct manufacturers"
            />
          </Col>
          <Col xs={12} md={4}>
            <DashboardMetric
              icon={IndianRupee}
              label="Average listing price"
              value={`₹${averagePrice.toLocaleString("en-IN")}`}
              description="Across active listings"
            />
          </Col>
        </Row>
      </Container>
    </main>
  );
}

export default DealerDashboard;
