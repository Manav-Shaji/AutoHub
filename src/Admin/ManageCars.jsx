import { useParams } from "react-router-dom";
import Admin from "../pages/Admin.jsx";

function ManageCars(props) {
  const { id } = useParams();
  return <Admin key={id || "list"} {...props} editingId={id} />;
}

export default ManageCars;
