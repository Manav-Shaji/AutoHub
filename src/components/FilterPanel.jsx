import { Form, Row, Col } from "react-bootstrap";
import { SlidersHorizontal } from "lucide-react";

function FilterPanel({ filters, onFilterChange, cars, onReset, compact = false }) {
  const makes = [...new Set(cars.map((car) => car.make))];
  const bodyTypes = [...new Set(cars.map((car) => car.bodyType))];
  const years = [...new Set(cars.map((car) => car.year))];
  years.sort((firstYear, secondYear) => secondYear - firstYear);

  const handleChange = (event) => {
    const { name, value } = event.target;

    onFilterChange({
      ...filters,
      [name]: value,
    });
  };

  return (
    <section className={compact ? "filter-panel auto-filter-sidebar" : "filter-panel"} aria-labelledby="filter-heading">
      <div className="filter-panel-header">
        <h2 id="filter-heading"><SlidersHorizontal size={17} aria-hidden="true" /> Filter cars</h2>
        <button type="button" className="filter-reset" onClick={onReset}>Reset all</button>
      </div>

      <Row className="g-3">
        <Col md={compact ? 12 : 3}>
          <Form.Label htmlFor="filter-make">Make</Form.Label>
          <Form.Select id="filter-make" name="make" value={filters.make} onChange={handleChange}>
            <option value="All">All Makes</option>
            {makes.map((make) => (
              <option key={make} value={make}>
                {make}
              </option>
            ))}
          </Form.Select>
        </Col>

        <Col md={compact ? 12 : 3}>
          <Form.Label htmlFor="filter-bodyType">Body Type</Form.Label>
          <Form.Select
            id="filter-bodyType" name="bodyType"
            value={filters.bodyType}
            onChange={handleChange}>
            <option value="All">All Body Types</option>
            {bodyTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </Form.Select>
        </Col>

        <Col md={compact ? 12 : 3}>
          <Form.Label htmlFor="filter-fuelType">Fuel Type</Form.Label>
          <Form.Select
            id="filter-fuelType" name="fuelType"
            value={filters.fuelType}
            onChange={handleChange}>
            <option value="All">All Fuel Types</option>
            <option value="Petrol">Petrol</option>
            <option value="Diesel">Diesel</option>
            <option value="Electric">Electric</option>
          </Form.Select>
        </Col>

        <Col md={compact ? 12 : 3}>
          <Form.Label htmlFor="filter-transmission">Transmission</Form.Label>
          <Form.Select
            id="filter-transmission" name="transmission"
            value={filters.transmission}
            onChange={handleChange}>
            <option value="All">All Transmissions</option>
            <option value="Manual">Manual</option>
            <option value="Automatic">Automatic</option>
          </Form.Select>
        </Col>

        <Col md={compact ? 12 : 4}>
          <Form.Label htmlFor="filter-minPrice">Minimum Price (₹)</Form.Label>
          <Form.Control
            type="number"
            id="filter-minPrice" name="minPrice"
            min="0"
            value={filters.minPrice}
            onChange={handleChange}
          />
        </Col>

        <Col md={compact ? 12 : 4}>
          <Form.Label htmlFor="filter-maxPrice">Maximum Price (₹)</Form.Label>
          <Form.Control
            type="number"
            id="filter-maxPrice" name="maxPrice"
            min="0"
            value={filters.maxPrice}
            onChange={handleChange}
          />
        </Col>

        <Col md={compact ? 12 : 4}>
          <Form.Label htmlFor="filter-minYear">Minimum Year</Form.Label>
          <Form.Select
            id="filter-minYear" name="minYear"
            value={filters.minYear}
            onChange={handleChange}>
            <option value="0">All Years</option>
            {years.map((year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
          </Form.Select>
        </Col>

        <Col md={compact ? 12 : 6}>
          <Form.Label htmlFor="filter-maxMileage">
            Maximum Mileage:{" "}
            {Number(filters.maxMileage).toLocaleString("en-IN")} km
          </Form.Label>

          <Form.Range
            id="filter-maxMileage" name="maxMileage"
            min="0"
            max="100000"
            step="1000"
            value={filters.maxMileage}
            onChange={handleChange}
          />
        </Col>
      </Row>
    </section>
  );
}

export default FilterPanel;
