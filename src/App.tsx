import type { ReactElement } from 'react';
import results from '../data.json';

export default function App(): ReactElement {
  return (
    <main className="results-card">
      <section className="result" aria-labelledby="result-title">
        <h1 id="result-title">Your Result</h1>
        <p className="result-score"><strong>76</strong> <span>of 100</span></p>
        <div className="result-feedback">
          <h2>Great</h2>
          <p>You scored higher than 65% of the people who have taken these tests.</p>
        </div>
      </section>

      <section className="summary" aria-labelledby="summary-title">
        <h2 id="summary-title">Summary</h2>
        <ul className="summary-list">
          {results.map(({ category, icon, score }) => (
            <li key={category} data-category={category}>
              <img src={icon} alt="" width="20" height="20" />
              <span>{category}</span>
              <span className="category-score"><strong>{score}</strong> <span>/ 100</span></span>
            </li>
          ))}
        </ul>
        <button className="continue" type="button">Continue</button>
      </section>
    </main>
  );
}
