import { Link, useNavigate } from "react-router";

import { useAuth } from "../context/AuthContext";
import useApi from "../hooks/useApi";
import useDocumentTitle from "../hooks/useDocumentTitle";

import { getOrdersForUser } from "../api/orders";
import { formatPrice } from "../utils/format";

import Button from "../components/ui/Button";
import Spinner from "../components/ui/Spinner";
import ErrorMessage from "../components/ui/ErrorMessage";
import EmptyState from "../components/ui/EmptyState";

export default function Account() {
  const { user, logout } = useAuth();

  const navigate = useNavigate();

  const {
    data: orders,
    loading,
    error,
  } = useApi(
    () => getOrdersForUser(user.username),
    [user.username]
  );

  useDocumentTitle("My account");

  // Handle logout
  function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <section>
      <h1>My account</h1>

      <div className="summary">
        <h2>Profile</h2>

        <p>
          <strong>
            {user.firstName} {user.lastName}
          </strong>
        </p>

        <p>Username: {user.username}</p>
        <p>Email: {user.email}</p>

        <Button
          variant="secondary"
          onClick={handleLogout}
        >
          Log out
        </Button>
      </div>

      <h2>Order history</h2>

      {loading && <Spinner text="Loading orders..." />}

      {error && <ErrorMessage message={error} />}

      {orders && orders.length === 0 && (
        <EmptyState title="No orders yet">
          <Link to="/products">Start shopping</Link>
        </EmptyState>
      )}

      {orders && orders.length > 0 && (
        <table>
          <thead>
            <tr>
              <th>Order</th>
              <th>Date</th>
              <th>Items</th>
              <th>Total</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {orders.map((o) => (
              <tr key={o.id}>
                <td>
                  <Link to={`/order-success/${o.id}`}>
                    {o.id}
                  </Link>
                </td>

                <td>
                  {new Date(o.createdAt).toLocaleDateString()}
                </td>

                <td>
                  {o.items.reduce(
                    (sum, i) => sum + i.quantity,
                    0
                  )}
                </td>

                <td>{formatPrice(o.total)}</td>

                <td>{o.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}