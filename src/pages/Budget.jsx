import { useState } from "react";
import { Link } from "react-router-dom";
import "../css/budget.css";
import useDocumentTitle from "../hooks/useDocumentTitle.js";
import EMICalculator from "../components/EMICalculator.jsx";

const budgetItems = [
  { key: "land", label: "Land Cost", amount: 9000000, percent: 36, note: "Plot acquisition, registration and legal fees." },
  { key: "construction", label: "Construction", amount: 8500000, percent: 34, note: "Structure, roofing, plumbing, electrical and finishing work." },
  { key: "interior", label: "Interior", amount: 3500000, percent: 14, note: "Flooring, false ceiling, wardrobes and modular kitchen." },
  { key: "furniture", label: "Furniture", amount: 1800000, percent: 7, note: "Sofas, beds, dining set, lighting fixtures and decor." },
  { key: "garden", label: "Garden", amount: 1200000, percent: 5, note: "Landscaping, irrigation, fountain and outdoor seating." },
  { key: "parking", label: "Parking", amount: 1000000, percent: 4, note: "Garage construction, automatic gate and EV charging point." },
];

const totalBudget = budgetItems.reduce((sum, item) => sum + item.amount, 0);

const formatINR = (amount) =>
  `₹${amount.toLocaleString("en-IN")}`;

const progressColors = {
  land: "budget-bar--brass",
  construction: "budget-bar--ink",
  interior: "budget-bar--sage",
  furniture: "budget-bar--brass",
  garden: "budget-bar--sage",
  parking: "budget-bar--ink",
};

const Budget = () => {
  useDocumentTitle("Budget");

  const [openItem, setOpenItem] = useState("land");

  return (
    <>
      <section className="page-header">
        <div className="container">
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb page-header__breadcrumb">
              <li className="breadcrumb-item"><Link to="/">Home</Link></li>
              <li className="breadcrumb-item active" aria-current="page">Budget</li>
            </ol>
          </nav>
          <span className="eyebrow">Cost Plan</span>
          <h1 className="page-header__title">What a house like this costs</h1>
          <p className="section-lede">
            An indicative budget split across every part of the build — from the land itself to
            the last piece of garden furniture.
          </p>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <div className="row g-5">
            {/* Bootstrap Table */}
            <div className="col-lg-7">
              <div className="table-responsive budget-table-wrap">
                <table className="table budget-table align-middle">
                  <thead>
                    <tr>
                      <th scope="col">Category</th>
                      <th scope="col">Share</th>
                      <th scope="col" className="text-end">Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {budgetItems.map((item) => (
                      <tr key={item.key}>
                        <td>{item.label}</td>
                        <td>
                          <div className="progress budget-progress" role="progressbar" aria-valuenow={item.percent} aria-valuemin="0" aria-valuemax="100">
                            <div
                              className={`progress-bar ${progressColors[item.key]}`}
                              style={{ width: `${item.percent}%` }}
                            >
                              {item.percent}%
                            </div>
                          </div>
                        </td>
                        <td className="text-end">{formatINR(item.amount)}</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr className="budget-table__total">
                      <th scope="row">Total Budget</th>
                      <td>100%</td>
                      <td className="text-end">{formatINR(totalBudget)}</td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>

            {/* Bootstrap Accordion — what's included per category */}
            <div className="col-lg-5">
              <span className="eyebrow">What's Included</span>
              <h2 className="section-heading budget-accordion-heading">Category breakdown</h2>

              <div className="accordion budget-accordion mt-3" id="budgetAccordion">
                {budgetItems.map((item) => (
                  <div className="accordion-item" key={item.key}>
                    <h3 className="accordion-header">
                      <button
                        className={`accordion-button ${openItem === item.key ? "" : "collapsed"}`}
                        type="button"
                        onClick={() => setOpenItem(openItem === item.key ? "" : item.key)}
                      >
                        {item.label}
                        <span className="badge budget-accordion__badge">{formatINR(item.amount)}</span>
                      </button>
                    </h3>
                    <div className={`accordion-collapse collapse ${openItem === item.key ? "show" : ""}`}>
                      <div className="accordion-body">{item.note}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--tight bg-linen-deep">
        <div className="container">
          <EMICalculator totalBudget={totalBudget} />
        </div>
      </section>
    </>
  );
};

export default Budget;
