// // import React from "react";
// // import ReactDOM from "react-dom/client";
// // import App from "./components/App";

// // const root = ReactDOM.createRoot(document.getElementById("root"));
// // root.render(<App />);

// // // import React from "react";
// // // import ReactDOM from "react-dom/client";
// // // import CompanyDashboard from "./components/CompanyDashboard";

// // // const rootDiv = document.getElementById("root");
// // // if (rootDiv) {
// // //   const companyId = rootDiv.dataset.companyId;
// // //   const root = ReactDOM.createRoot(rootDiv);
// // //   root.render(<CompanyDashboard companyId={companyId} />);
// // // }

// // import React from "react";
// // import ReactDOM from "react-dom/client";
// // import UserForm from "./components/UserForm";

// // const rootDiv = document.getElementById("root");
// // if (rootDiv) {
// //   const root = ReactDOM.createRoot(rootDiv);
// //   root.render(<UserForm />);

// import React from "react";
// import ReactDOM from "react-dom/client";
// import UserForm from "./components/UserForm";
// import CompanyDashboard from "./components/CompanyDashboard";

// const rootDiv = document.getElementById("root");

// // If we’re on the home page (form)
// if (rootDiv && rootDiv.dataset.page === "home") {
//   const root = ReactDOM.createRoot(rootDiv);
//   root.render(<UserForm />);
// }

// // If we’re on the dashboard page
// if (rootDiv && rootDiv.dataset.page === "dashboard") {
//   const companyId = rootDiv.dataset.companyId;
//   const root = ReactDOM.createRoot(rootDiv);
//   root.render(<CompanyDashboard companyId={companyId} />);
// }

// import React from "react";
// import ReactDOM from "react-dom/client";
// import UserForm from "./components/UserForm";
// import CompanyDashboard from "./components/CompanyDashboard";

// const rootDiv = document.getElementById("root");

// if (rootDiv) {
//   const page = rootDiv.dataset.page;
//   console.log(page);
//   if (page === "home") {
//     const root = ReactDOM.createRoot(rootDiv);
//     root.render(<UserForm />);
//   }

//   if (page === "dashboard") {
//     const companyId = rootDiv.dataset.companyId;
//     const root = ReactDOM.createRoot(rootDiv);
//     root.render(<CompanyDashboard companyId={companyId} />);
//   }
// }

import React from "react";
import ReactDOM from "react-dom/client";
import UserForm from "./components/UserForm";
import CompanyDashboard from "./components/CompanyDashboard";

// HOME page
const homeDiv = document.getElementById("home-root");
if (homeDiv) {
  ReactDOM.createRoot(homeDiv).render(<UserForm />);
}

// DASHBOARD page
const dashboardDiv = document.getElementById("dashboard-root");
if (dashboardDiv) {
  const companyId = dashboardDiv.dataset.companyId;
  const userId = dashboardDiv.dataset.userId;
  ReactDOM.createRoot(dashboardDiv).render(<CompanyDashboard companyId={companyId} userId={userId} />);
}
