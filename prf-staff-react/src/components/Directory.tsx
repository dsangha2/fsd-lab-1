import { useEffect, useState } from "react";
import type { EmployeeDirectory } from "../types";

export default function Directory() {
  const [data, setData] = useState<EmployeeDirectory>({});

  useEffect(() => {
    fetch("/employees.json")
      .then(r => r.json())
      .then(setData)
      .catch(err => console.error("Failed to load employees.json", err));
  }, []);

  return (
    <main id="main-content">
      <h2>Employee Directory</h2>
      <section className="directory" aria-label="Employee directory by department">
        {Object.entries(data).map(([dept, people]) => (
          <article key={dept} className="dept-card">
            <h4>{dept}</h4>
            <div className="dept-box">
              <ul>
                {people.map(name => <li key={name}>{name}</li>)}
              </ul>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
