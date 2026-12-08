import type { ReactElement } from 'react';
import results from '../data.json';

export default function App(): ReactElement {
  return (
    <>
      <main>
        <section>
          <h1>Your Result</h1>
          <p><strong>76</strong> of 100</p>
          <h2>Great</h2>
          <p>You scored higher than 65% of the people who have taken these tests.</p>
        </section>

        <section>
          <h2>Summary</h2>
          <ul className="summary-list">
            {results.map(({ category, icon, score }) => (
              <li key={category}>
                <img src={icon} alt="" width="20" height="20" />
                <span>{category}</span>
                <span><strong>{score}</strong> / 100</span>
              </li>
            ))}
          </ul>
          <button type="button">Continue</button>
        </section>
      </main>

      <footer className="attribution">
        Challenge by <a href="https://www.frontendmentor.io?ref=challenge">Frontend Mentor</a>.
        {' '}Coded by <a href="#">Your Name Here</a>.
      </footer>
    </>
  );
}
