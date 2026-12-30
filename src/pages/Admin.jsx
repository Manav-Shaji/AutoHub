import { useState } from "react";
import { Button, Container, Form, Table } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { carAdded, carDeleted, carUpdated } from "../redux/carsSlice.js";
import { CarImage } from "../components/CarCard.jsx";

const fields = [
  ["make", "Make"],
  ["model", "Model"],
  ["year", "Year", "number"],
  ["price", "Price", "number"],
  ["mileage", "Mileage", "number"],
  ["fuelType", "Fuel type"],
  ["transmission", "Transmission"],
  ["bodyType", "Body type"],
  ["color", "Color"],
  ["location", "Location"],
  ["owners", "Previous owners", "number"],
  ["image", "Image URL", "url"],
];

function Admin({ cars, editingId }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const currentUser = useSelector((state) => state.user.currentUser);
  // Administrators see all listings; sellers can only manage their own.
  const isAdmin = currentUser?.role === "admin";
  const visibleCars = isAdmin
    ? cars
    : cars.filter((car) => car.sellerEmail === currentUser?.email);
  const [editingCar, setEditingCar] = useState(() =>
    editingId
      ? visibleCars.find((car) => String(car.id) === String(editingId)) || null
      : null,
  );
  const [message, setMessage] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const car = Object.fromEntries(formData.entries());

    // FormData returns strings; convert the numeric fields before saving.
    car.year = Number(car.year);
    car.price = Number(car.price);
    car.mileage = Number(car.mileage);
    car.owners = Number(car.owners);
    car.isAvailable = formData.get("isAvailable") === "on";
    if (editingCar) {
      if (!visibleCars.some((item) => item.id === editingCar.id)) return;
      dispatch(carUpdated({ ...editingCar, ...car }));
      setMessage("Car listing updated.");
    } else {
      dispatch(
        carAdded({
          ...car,
          sellerEmail: currentUser?.email,
          imageCredit: null,
        }),
      );
      setMessage("Car listing added.");
    }
    setEditingCar(null);
    event.currentTarget.reset();
    if (editingId) navigate("/cars/manage");
  };

  const handleDelete = (car) => {
    if (!visibleCars.some((item) => item.id === car.id)) return;
    if (window.confirm(`Delete ${car.make} ${car.model} from the listings?`)) {
      dispatch(carDeleted(car.id));
      setMessage("Car listing deleted.");
      if (editingCar?.id === car.id) setEditingCar(null);
    }
  };

  if (editingId && !visibleCars.some((car) => String(car.id) === String(editingId))) {
    return (
      <Container className="py-4">
        <h1>Car unavailable</h1>
        <p>You can only edit listings you manage.</p>
        <Link to="/cars/manage">Back to car management</Link>
      </Container>
    );
  }

  return (
    <>
      <Container className="py-4 auto-manage-cars">
        <p className="text-uppercase text-muted">AutoHub administration</p>
        <h1>Manage car listings</h1>
        <section className="auto-manage-form border rounded-3 p-3 p-md-4 my-4">
          <h2 className="h4">{editingCar ? "Edit car" : "Add a car"}</h2>
          <Form key={editingCar?.id ?? "new-car"} onSubmit={handleSubmit}>
            <div className="row g-3">
              {fields.map(([name, label, type]) => (
                <Form.Group key={name} className="col-md-6" controlId={`car-${name}`}>
                  <Form.Label>{label}</Form.Label>
                  <Form.Control
                    name={name}
                    type={type || "text"}
                    min={type === "number" ? "0" : undefined}
                    step={name === "price" ? "1" : undefined}
                    required
                    defaultValue={editingCar?.[name] ?? ""}
                  />
                </Form.Group>
              ))}
              <Form.Group className="col-12">
                <Form.Check
                  name="isAvailable"
                  label="Available"
                  defaultChecked={editingCar?.isAvailable ?? true}
                />
              </Form.Group>
            </div>
            <div className="d-flex gap-2 mt-3">
              <Button type="submit">{editingCar ? "Save changes" : "Add car"}</Button>
              {editingCar && (
                <Button variant="outline-secondary" type="button" onClick={() => editingId ? navigate("/cars/manage") : setEditingCar(null)}>
                  Cancel
                </Button>
              )}
            </div>
          </Form>
          {message && <p className="mt-3 mb-0" role="status">{message}</p>}
        </section>
        <div className="table-responsive auto-dashboard-table auto-inventory-table">
          <Table bordered hover>
            <thead>
              <tr><th>Car</th><th>Year</th><th>Price</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {visibleCars.map((car) => (
                <tr key={car.id}>
                  <td><div className="auto-inventory-person"><CarImage car={car} className="auto-inventory-image" /><span><strong>{car.make} {car.model}</strong><small>{car.location}</small></span></div></td>
                  <td>{car.year}</td>
                  <td>₹{car.price.toLocaleString("en-IN")}</td>
                  <td className="d-flex gap-2">
                    <Button size="sm" variant="outline-primary" onClick={() => setEditingCar(car)}>Edit</Button>
                    <Button size="sm" variant="outline-danger" onClick={() => handleDelete(car)}>Delete</Button>
                  </td>
                </tr>
              ))}
              {visibleCars.length === 0 && <tr><td colSpan={4}>No car listings yet.</td></tr>}
            </tbody>
          </Table>
        </div>
      </Container>
    </>
  );
}

export default Admin;
