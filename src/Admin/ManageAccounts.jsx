import { Badge, Container, Form, Table } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import {
  changeUserRole,
  changeUserStatus,
  USER_ROLES,
} from "../redux/userSlice.js";


const EMPTY_LIST = [];

const STATUS_COLORS = {
  Active: "success",
  Inactive: "secondary",
};

function ManageAccounts() {
  const dispatch = useDispatch();
  const accounts = useSelector((state) => state.user.accounts || EMPTY_LIST);

  const handleRoleChange = (email, role) => {
    dispatch(changeUserRole({ email, role }));
    toast.success("Account role updated.");
  };

  const handleStatusChange = (email, status) => {
    dispatch(changeUserStatus({ email, status }));
    toast.success(`Account status updated to ${status}.`);
  };

  return (
    <main className="admin-page" style={{ padding: "2rem" }}>
      <Container>
        <header className="mb-4">
          <p className="section-eyebrow mb-1">Administration</p>
          <h1 className="mb-1">AutoHub accounts</h1><p className="text-body-secondary mb-0">Manage roles and account access.</p>
        </header>

        <div className="table-responsive auto-dashboard-table auto-account-table">
          <Table bordered hover className="align-middle mb-0">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {accounts.length === 0 ? (
                <tr>
                  <td colSpan={4} className="text-center">
                    No registered accounts found.
                  </td>
                </tr>
              ) : (
                accounts.map((account) => {
                  const status = account.status || "Active";
                  const isAdmin = account.role === "admin";
                  const accountName = account.name || account.fullName || "N/A";
                  const avatarName = account.name || account.fullName || account.email || "?";
                  const accountInitial = avatarName.charAt(0).toUpperCase();
                  const statusColor = STATUS_COLORS[status] || "warning";
                  return (
                    <tr key={account.email}>
                      <td>
                        <div className="auto-account-person">
                          <span className="auto-account-initial">{accountInitial}</span>
                          <strong>{accountName}</strong>
                        </div>
                      </td>
                      <td>{account.email}</td>
                      <td>
                        <Form.Select
                          aria-label={`Role for ${account.email}`}
                          value={account.role || "user"}
                          disabled={isAdmin}
                          onChange={(event) =>
                            handleRoleChange(account.email, event.target.value)
                          }>
                          {USER_ROLES.map((role) => (
                            <option key={role} value={role}>
                              {role.charAt(0).toUpperCase() + role.slice(1)}
                            </option>
                          ))}
                        </Form.Select>
                      </td>
                      <td>
                        <div className="d-flex align-items-center gap-2">
                          <Badge bg={statusColor}>{status}</Badge>
                          <Form.Check
                            type="switch"
                            id={`autohub-status-${account.email}`}
                            checked={status === "Active"}
                            disabled={isAdmin}
                            onChange={(event) =>
                              handleStatusChange(
                                account.email,
                                event.target.checked ? "Active" : "Inactive",
                              )
                            }
                            aria-label={`Toggle status for ${account.name || account.email}`}
                          />
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </Table>
        </div>
      </Container>
    </main>
  );
}

export default ManageAccounts;
