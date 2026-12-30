
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import './App.css'

import Class10 from './pages/Class10'
import SST from './pages/SST'
import History from './pages/History'
import Geography from './pages/Geography'
import Civics from './pages/Civics'
import Economics from './pages/Economics'
import Science from './pages/Science'
import Physics from './pages/Physics'
import Chemistry from './pages/Chemistry'
import Biology from './pages/Biology'
import Mathematics from './pages/Mathematics'
import English from './pages/English'
import FirstFlight from './pages/FirstFlight'
import Footprints from './pages/Footprints'
import Prose from './pages/Prose'
import Poems from './pages/Poems'
import ChapterPage from './components/ChapterPage'
import ResourcePage from './pages/ResourcePage'
import Upload from './pages/Upload'
import AdminLogin from './pages/AdminLogin'
import AdminRoute from './pages/AdminRoute'

function Home() {
  return (
    <div className="website">

      {/* NAVIGATION */}
      <nav className="navbar">
        <Link to="/" className="logo">Brainfuel</Link>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <a href="#resources">Resources</a>
          <a href="#about">About</a>
          <a href="#team">Our Team</a>
        </div>

        <Link to="/class-10" className="nav-button">
          Explore Resources →
        </Link>
      </nav>

      <main>

        {/* HERO SECTION */}
        <section className="hero">
          <div className="hero-content">
            <p className="eyebrow">YOUR FREE CBSE STUDY COMPANION</p>

            <h1>
              Fuel your mind.
              <br />
              <span>Build your future.</span>
            </h1>

            <p className="hero-description">
              Your learning journey deserves better resources.
              Find organised notes, mind maps and important questions
              — all in one place, completely free.
            </p>

            <Link to="/class-10" className="primary-button">
              Get Resources →
            </Link>

            <p className="free-note">✦ Free learning. For everyone.</p>
          </div>

          <div className="hero-art">
            <div className="art-circle">
              <span>✦</span>
              <div className="book">📚</div>
              <p>LEARN • GROW • ACHIEVE</p>
            </div>
          </div>
        </section>

        {/* RESOURCES SECTION */}
        <section className="resources" id="resources">
          <div className="section-heading">
            <p className="eyebrow">START LEARNING</p>
            <h2>Choose your class</h2>
            <p>Find everything you need to study smarter.</p>
          </div>

          <div className="class-grid">

            <div className="class-card">
              <span className="class-number">09</span>
              <h3>Class 9</h3>
              <p>Study resources coming soon.</p>
              <span className="coming-soon">Coming soon</span>
            </div>

            <Link to="/class-10" className="class-card featured">
              <span className="class-number">10</span>
              <h3>Class 10</h3>
              <p>Notes, mind maps and PYQs.</p>
              <span className="available">Explore resources →</span>
            </Link>

            <div className="class-card">
              <span className="class-number">11</span>
              <h3>Class 11</h3>
              <p>Study resources coming soon.</p>
              <span className="coming-soon">Coming soon</span>
            </div>

            <div className="class-card">
              <span className="class-number">12</span>
              <h3>Class 12</h3>
              <p>Study resources coming soon.</p>
              <span className="coming-soon">Coming soon</span>
            </div>

          </div>
        </section>

        {/* ABOUT SECTION */}
        <section className="about" id="about">
          <p className="eyebrow">WHY BRAINFUEL?</p>
          <h2>Everything you need. Nothing you don't.</h2>
          <p>
            Organised study materials designed to make learning
            simpler, clearer and more accessible for every student.
          </p>
        </section>

        {/* PEOPLE BEHIND BRAINFUEL */}
        <section className="team-section" id="team">
          <div className="section-heading">
            <p className="eyebrow">THE PEOPLE BEHIND THE PLATFORM</p>
            <h2>Meet the Minds Behind Brainfuel</h2>
            <p>
              Every great idea starts with a vision and grows through creation.
            </p>
          </div>

          <div className="team-grid">

            {/* IDEA BEHIND BRAINFUEL */}
            <article className="team-card">
              <div className="team-image-wrapper">
                <img
                  src="/images/pradhee.jpg"
                  alt="Pradhee Singh"
                  className="team-image"
                />
              </div>

              <h3>Pradhee Singh</h3>
              <p className="team-role">
                The Idea Behind Brainfuel
              </p>

              <p className="team-description">
                The vision and idea that inspired Brainfuel.
              </p>
            </article>

            {/* WEBSITE DEVELOPER */}
            <article className="team-card">
              <div className="team-image-wrapper">
                <img
                  src="/images/yashaswi.jpg"
                  alt="Yashaswi Singh"
                  className="team-image"
                />
              </div>

              <h3>Yashaswi Singh</h3>
              <p className="team-role">
                Website Developer
              </p>

              <p className="team-description">
                The person who brought Brainfuel to life through
                design and development.
              </p>
            </article>

          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer>
        <Link to="/" className="logo">Brainfuel</Link>
        <p>Made for learners, powered by curiosity. © 2026 Brainfuel.</p>
      </footer>

    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/admin-login" element={<AdminLogin />} />

        <Route path="/class-10" element={<Class10 />} />

        <Route path="/class-10/sst" element={<SST />} />
        <Route path="/class-10/sst/history" element={<History />} />
        <Route path="/class-10/sst/geography" element={<Geography />} />
        <Route path="/class-10/sst/civics" element={<Civics />} />
        <Route path="/class-10/sst/economics" element={<Economics />} />

        <Route path="/class-10/science" element={<Science />} />
        <Route path="/class-10/science/physics" element={<Physics />} />
        <Route path="/class-10/science/chemistry" element={<Chemistry />} />
        <Route path="/class-10/science/biology" element={<Biology />} />

        <Route path="/class-10/mathematics" element={<Mathematics />} />

        <Route path="/class-10/english" element={<English />} />
        <Route path="/class-10/english/first-flight" element={<FirstFlight />} />
        <Route path="/class-10/english/first-flight/prose" element={<Prose />} />
        <Route path="/class-10/english/first-flight/poems" element={<Poems />} />
        <Route path="/class-10/english/footprints" element={<Footprints />} />

        <Route
          path="/resource/:chapterSlug/:resourceType"
          element={<ResourcePage />}
        />

        <Route
          path="/upload"
          element={
            <AdminRoute>
              <Upload />
            </AdminRoute>
          }
        />

        <Route path="/class-10/*" element={<ChapterPage />} />

      </Routes>
    </BrowserRouter>
  )
}

export default App
