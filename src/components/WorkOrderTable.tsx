import { workOrders } from "../data/workOrders";

export default function WorkOrderTable() {
  return (
    <section className="panel">
      <h2>Work Orders</h2>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Department</th>
            <th>Priority</th>
            <th>Status</th>
            <th>Assigned To</th>
          </tr>
        </thead>
        <tbody>
          {workOrders.map((order) => (
            <tr key={order.id}>
              <td>{order.id}</td>
              <td>{order.title}</td>
              <td>{order.department}</td>
              <td>{order.priority}</td>
              <td>{order.status}</td>
              <td>{order.assignedTo}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}