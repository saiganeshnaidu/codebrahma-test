// import React, { useEffect, useState } from "react";

// export default function CompanyDashboard({ companyId }) {
//   const [invoices, setInvoices] = useState([]);
//   const [orders, setOrders] = useState([]);
//   const [expandedInvoices, setExpandedInvoices] = useState({});
//   const [expandedOrders, setExpandedOrders] = useState({});

//   useEffect(() => {
//     console.log(companyId);
//     fetch(`/users/company_data?company_id=${companyId}`)
//       .then((res) => res.json())
//       .then((data) => {
//         setInvoices(data.invoices);
//         setOrders(data.orders);
//       });
//   }, [companyId]);

//   const toggleInvoice = (id) =>
//     setExpandedInvoices((prev) => ({ ...prev, [id]: !prev[id] }));
//   const toggleOrder = (id) =>
//     setExpandedOrders((prev) => ({ ...prev, [id]: !prev[id] }));

//   return (
//     <div>
//       <h2>Invoices</h2>
//       <ul>
//         {invoices.map((inv) => (
//           <li key={inv.id}>
//             <div onClick={() => toggleInvoice(inv.id)}>
//               Invoice #{inv.invoice_number} ({inv.invoice_code})
//             </div>
//             {expandedInvoices[inv.id] && (
//               <ul>
//                 {inv.comments.map((c) => (
//                   <li key={c.id}>{c.body_string}</li>
//                 ))}
//               </ul>
//             )}
//           </li>
//         ))}
//       </ul>

//       <h2>Orders</h2>
//       <ul>
//         {orders.map((o) => (
//           <li key={o.id}>
//             <div onClick={() => toggleOrder(o.id)}>
//               Order #{o.order_number} ({o.name})
//             </div>
//             {expandedOrders[o.id] && (
//               <ul>
//                 {o.comments.map((c) => (
//                   <li key={c.id}>{c.body_string}</li>
//                 ))}
//               </ul>
//             )}
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }

import React, { useEffect, useState } from "react";
import ExpandableList from "./ExpandableList"; 

export default function CompanyDashboard({ companyId, userId }) {
  const [invoices, setInvoices] = useState([]);
  const [orders, setOrders] = useState([]);

  // useEffect(() => {
  //   fetch(`/users/company_data?company_id=${companyId}&user_id=${userId}`)
  //     .then((res) => res.json())
  //     .then((data) => {
  //       setInvoices(data.invoices || []);
  //       setOrders(data.orders || []);
  //     })
  //     .catch((err) => console.error("Error fetching company data:", err));
  // }, [companyId, userId]);

  useEffect(() => {
  fetch(`/users/company_data?company_id=${companyId}&user_id=${userId}`)
    .then(async (res) => {
      if (res.status === 422) {
        const errorData = await res.json();
        alert(errorData.errors.join(", "));
        window.location.href = "/"; // redirect to home page
        return;
      }
      return res.json();
    })
    .then((data) => {
      if (!data) return; // stop if redirected
      setInvoices(data.invoices || []);
      setOrders(data.orders || []);
    })
    .catch((err) => console.error("Error fetching company data:", err));
}, [companyId, userId]);

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <ExpandableList
        title="Invoices"
        items={invoices}
        idKey="id"
        type='Invoice'
        labelFn={(inv) => `Invoice #${inv.invoice_number} (${inv.invoice_code})`}
      />

      <ExpandableList
        title="Orders"
        type='Order'
        items={orders}
        idKey="id"
        labelFn={(o) => `Order #${o.order_number} (${o.name})`}
      />
    </div>
  );
}
