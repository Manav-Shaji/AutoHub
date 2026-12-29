import { Container, Table, Button } from "react-bootstrap";
import { GitCompareArrows, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { CarImage, ImageAttribution } from "./CarCard.jsx";


function CompareCars({ cars, compareIds, onRemove, onClear }) {
  const selectedCars = cars.filter((car) => compareIds.includes(car.id));

  const comparisonFields = [
    {
      label: "Price",
      key: "price",
      format: (price) =>
        `₹${price.toLocaleString("en-IN")}`,
    },
    {
      label: "Year",
      key: "year",
    },
    {
      label: "Mileage",
      key: "mileage",
      format: (value) => `${value.toLocaleString("en-IN")} km`,
    },
    {
      label: "Fuel Type",
      key: "fuelType",
    },
    {
      label: "Transmission",
      key: "transmission",
    },
    {
      label: "Body Type",
      key: "bodyType",
    },
  ];

  return (
    <>

      <Container className="page-main auto-compare-page">
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
          <div>
            <p className="auto-form-kicker">SIDE BY SIDE</p><h1 className="fw-bold">Compare Cars</h1>

            <p className="text-muted mb-0">
              Comparing {selectedCars.length} of 3 cars
            </p>
          </div>

          {selectedCars.length > 0 && (
            <Button className="clear-button" variant="outline-danger" onClick={onClear}>
              Clear All
            </Button>
          )}
        </div>

        {selectedCars.length === 0 ? (
          <div className="empty-state text-center">
            <span className="auto-empty-icon"><GitCompareArrows size={28} aria-hidden="true" /></span>
            <h2 className="h4">No cars selected</h2>
            <p className="text-body-secondary">Pick up to three vehicles from the listings and compare their specifications.</p>
            <Button as={Link} to="/" variant="primary"><ArrowLeft size={16} aria-hidden="true" /> Browse cars</Button>
          </div>
        ) : (
          <div className="table-responsive comparison-shell">
            <Table bordered hover className="align-middle">
              <thead className="table-dark">
                <tr>
                  <th>Specifications</th>

                  {selectedCars.map((car) => (
                    <th key={car.id}>
                      <Link className="auto-compare-photo" to={`/car/${car.id}`} aria-label={`View ${car.make} ${car.model} details`}><CarImage car={car} className="auto-compare-image" /></Link>
                      <ImageAttribution credit={car.imageCredit} />
                      <div className="auto-compare-name">{car.make} {car.model}</div>
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {comparisonFields.map((field) => (
                  <tr key={field.key}>
                    <th>{field.label}</th>

                    {selectedCars.map((car) => (
                      <td key={car.id}>
                        {field.format
                          ? field.format(car[field.key])
                          : car[field.key]}
                      </td>
                    ))}
                  </tr>
                ))}

                <tr>
                  <th>Action</th>

                  {selectedCars.map((car) => (
                    <td key={car.id}>
                      <Button
                        variant="outline-danger"
                        size="sm"
                        onClick={() => onRemove(car.id)}>
                        Remove
                      </Button>
                    </td>
                  ))}
                </tr>
              </tbody>
            </Table>
          </div>
        )}
      </Container>
    </>
  );
}

export default CompareCars;
