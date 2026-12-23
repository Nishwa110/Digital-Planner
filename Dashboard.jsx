import { Link } from "react-router";

function Dashboard() {
  return (
    <main className="dashboard">
      <header className="top">
        <p className="eyebrow">Wednesday, 23 December</p>
        <h1>Hello, <span>lovely</span> &#127800;</h1>
      </header>

      {/* Three category boxes */}
      <section className="categories">
        <Link className="category personal" to="/tasks/personal">
          <span className="category-icon">&#127872;</span>
          <h2>Personal tasks</h2>
          <p className="count"><span>0</span> remaining</p>
          <span className="view">View all &rarr;</span>
        </Link>

        <a className="category university" href="#">
          <span className="category-icon">&#127891;</span>
          <h2>University goals</h2>
          <p className="count"><span>0</span> remaining</p>
          <span className="view">View all &rarr;</span>
        </a>

        <a className="category office" href="#">
          <span className="category-icon">&#128188;</span>
          <h2>Office goals</h2>
          <p className="count"><span>0</span> remaining</p>
          <span className="view">View all &rarr;</span>
        </a>
      </section>

      <div className="row">
        {/* Your day so far */}
        <section className="card day">
          <h2>Your day so far</h2>

          <div className="day-top">
            {/* "--percent" goes from 0 to 100 */}
            <div className="ring" style={{ "--percent": 0 }}>
              <span className="ring-text"><span>0</span>%</span>
            </div>
            <div>
              <p className="done"><span>0</span> of <span>0</span> done</p>
              <p className="muted">You&apos;re doing lovely, keep going.</p>
            </div>
          </div>

          {/* "--value" goes from 0 to 100 */}
          <div className="bar-row">
            <div className="bar-label"><span>Personal</span><span>0%</span></div>
            <div className="bar"><div className="fill pink" style={{ "--value": 0 }}></div></div>
          </div>

          <div className="bar-row">
            <div className="bar-label"><span>University</span><span>0%</span></div>
            <div className="bar"><div className="fill lilac" style={{ "--value": 0 }}></div></div>
          </div>

          <div className="bar-row">
            <div className="bar-label"><span>Office</span><span>0%</span></div>
            <div className="bar"><div className="fill mint" style={{ "--value": 0 }}></div></div>
          </div>
        </section>

        {/* Note to self (fill it from your API) */}
        <section className="card note">
          <h2>Note to self &#128140;</h2>
          <blockquote>Your note will show up here...</blockquote>
          <p className="muted" id="note-author"></p>
          <button type="button">New note</button>
        </section>
      </div>
    </main>
  );
}

export default Dashboard;
