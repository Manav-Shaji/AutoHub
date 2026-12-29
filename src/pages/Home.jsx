import { useState } from "react";
import { Container, Button, Offcanvas } from "react-bootstrap";
import { CarFront, Heart, MapPin, ListChecks, SlidersHorizontal, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

import SearchBar from "../components/SearchBar";
import FilterPanel from "../components/FilterPanel";
import SortDropdown from "../components/SortDropdown";
import CarList from "../components/CarList";

// One set of defaults is shared by the initial state and Reset filters.
const DEFAULT_FILTERS = {
  make: "All",
  bodyType: "All",
  fuelType: "All",
  transmission: "All",
  minPrice: 0,
  maxPrice: 5000000,
  minYear: 0,
  maxMileage: 100000,
};

function filterCars(cars, search, filters) {
  const searchText = search.toLowerCase();

  // A car must pass the search and every selected filter.
  return cars.filter((car) => {
    const matchesSearch =
      search === "" ||
      car.make.toLowerCase().includes(searchText) ||
      car.model.toLowerCase().includes(searchText) ||
      car.location.toLowerCase().includes(searchText);

    if (!matchesSearch) return false;
    if (filters.make !== "All" && car.make !== filters.make) return false;
    if (filters.bodyType !== "All" && car.bodyType !== filters.bodyType) return false;
    if (filters.fuelType !== "All" && car.fuelType !== filters.fuelType) return false;
    if (filters.transmission !== "All" && car.transmission !== filters.transmission) return false;

    return (
      car.price >= Number(filters.minPrice) &&
      car.price <= Number(filters.maxPrice) &&
      car.year >= Number(filters.minYear) &&
      car.mileage <= Number(filters.maxMileage)
    );
  });
}

function sortCars(cars, sortOption) {
  // Sort a copy so the original Redux car list is not changed.
  return [...cars].sort((firstCar, secondCar) => {
    switch (sortOption) {
      case "price-asc":
        return firstCar.price - secondCar.price;
      case "price-desc":
        return secondCar.price - firstCar.price;
      case "year-asc":
        return firstCar.year - secondCar.year;
      case "year-desc":
        return secondCar.year - firstCar.year;
      case "mileage-asc":
        return firstCar.mileage - secondCar.mileage;
      case "mileage-desc":
        return secondCar.mileage - firstCar.mileage;
      default:
        return 0;
    }
  });
}

function Home({ cars, favourites, onToggleFavourite, compareIds, onToggleCompare }) {
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [sortOption, setSortOption] = useState("default");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const activeFilters = [
    filters.make !== "All",
    filters.bodyType !== "All",
    filters.fuelType !== "All",
    filters.transmission !== "All",
    Number(filters.minPrice) > 0,
    Number(filters.maxPrice) !== DEFAULT_FILTERS.maxPrice,
    Number(filters.minYear) > 0,
    Number(filters.maxMileage) !== DEFAULT_FILTERS.maxMileage,
  ];
  const activeFilterCount = activeFilters.filter(Boolean).length;
  const locationCount = new Set(cars.map((car) => car.location)).size;
  const availableCarCount = cars.filter((car) => car.isAvailable).length;
  const filteredCars = filterCars(cars, search, filters);
  const sortedCars = sortCars(filteredCars, sortOption);

  function resetFilters() {
    setSearch("");
    setSortOption("default");
    setFilters(DEFAULT_FILTERS);
  }

  return (
    <>

      <main className="marketplace-shell auto-premium-home">
        <Container id="cars">
          <section
            className="marketplace-hero"
            aria-labelledby="marketplace-heading">
            <div className="hero-content">
              <p className="hero-kicker"><CarFront size={18} aria-hidden="true" /> THE AUTOHUB COLLECTION</p>
              <h1 id="marketplace-heading">Find the right car.<br />Make it your next drive.</h1>
              <p>
                Explore pre-owned listings across Kerala, compare specifications,
                and find a vehicle that fits your journey.
              </p>
              <SearchBar search={search} onSearchChange={setSearch} />
            </div>
          </section>
          <div className="auto-market-metrics" aria-label="Marketplace summary">
            <div><CarFront size={22} aria-hidden="true" /><span><strong>{cars.length}</strong><small>Vehicle listings</small></span></div>
            <div><MapPin size={22} aria-hidden="true" /><span><strong>{locationCount}</strong><small>Locations</small></span></div>
            <div><ListChecks size={22} aria-hidden="true" /><span><strong>{availableCarCount}</strong><small>Available vehicles</small></span></div>
          </div>

          <div className="listing-toolbar auto-listing-heading" id="vehicle-listings">
            <div className="listing-heading">
              <p className="auto-form-kicker">BROWSE LISTINGS</p><h2>Explore available cars</h2>
              <p>
                Showing <strong>{sortedCars.length}</strong> of{" "}
                <strong>{cars.length}</strong> listings
              </p>
            </div>

            <div className="listing-actions">
              <Button as={Link} to="/favourites" variant="outline-danger">
                <Heart className="nav-icon" aria-hidden="true" />
                Favourites ({favourites.length})
              </Button>

              <Button as={Link} to="/compare" variant="outline-primary">
                Compare ({compareIds.length}/3)
              </Button>
            </div>
          </div>

          <div className="auto-listing-workspace">
            <Offcanvas responsive="lg" placement="start" show={filtersOpen} onHide={() => setFiltersOpen(false)} className="auto-filter-drawer" aria-labelledby="auto-filter-drawer-title">
              <Offcanvas.Header closeButton>
                <Offcanvas.Title id="auto-filter-drawer-title">Filter vehicles</Offcanvas.Title>
              </Offcanvas.Header>
              <Offcanvas.Body>
                <FilterPanel filters={filters} onFilterChange={setFilters} cars={cars} onReset={resetFilters} compact />
                <Button className="d-lg-none w-100 mt-3" onClick={() => setFiltersOpen(false)}>Show {sortedCars.length} vehicles <ArrowRight size={16} aria-hidden="true" /></Button>
              </Offcanvas.Body>
            </Offcanvas>
            <section className="auto-listing-results" aria-label="Vehicle listings">
              <div className="auto-results-toolbar">
                <Button variant="outline-secondary" className="d-lg-none auto-filter-button" onClick={() => setFiltersOpen(true)}>
                  <SlidersHorizontal size={17} aria-hidden="true" /> Filters {activeFilterCount > 0 && <span className="auto-filter-count">{activeFilterCount}</span>}
                </Button>
                <span className="auto-result-summary" aria-live="polite">{sortedCars.length} vehicles {activeFilterCount > 0 && <span>· {activeFilterCount} active filters</span>}</span>
                <SortDropdown sortOption={sortOption} onSortChange={setSortOption} />
              </div>
              {sortedCars.length > 0 ? (
                <CarList cars={sortedCars} favourites={favourites} onToggleFavourite={onToggleFavourite}
                  compareIds={compareIds} onToggleCompare={onToggleCompare} showcase />
              ) : (
                <div className="empty-state text-center">
                  <h4>No cars found</h4>
                  <p className="text-muted">Try changing your search or filters.</p>
                  <Button variant="primary" onClick={resetFilters}>Reset filters</Button>
                </div>
              )}
            </section>
          </div>
        </Container>
      </main>
    </>
  );
}

export default Home;
