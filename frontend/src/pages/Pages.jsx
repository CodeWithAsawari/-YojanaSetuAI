import { useEffect, useState } from "react";
const API_BASE = "http://127.0.0.1:8000";
import {
  ArrowDownToLine,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  BookOpen,
  Bot,
  BriefcaseBusiness,
  Check,
  CheckCircle2,
  ChevronRight,
  CircleHelp,
  Clock3,
  FileCheck2,
  FilePlus2,
  Files,
  GraduationCap,
  HeartPulse,
  Home,
  Landmark,
  Leaf,
  Lightbulb,
  MessageCircle,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
  Sprout,
  UserRound,
  UsersRound,
  X,
} from "lucide-react";
import {
  Link,
  useNavigate,
  useOutletContext,
  useParams,
} from "react-router-dom";
import {
  Button,
  EmptyState,
  Field,
  Notice,
  PageHeading,
  Panel,
  QuietLink,
  SectionTitle,
  StatusPill,
  StepIndicator,
} from "../components/ui.jsx";

const categories = [
  { id: "all", label: "All areas", icon: Sparkles },
  { id: "agriculture", label: "Agriculture", icon: Sprout },
  { id: "education", label: "Education", icon: GraduationCap },
  { id: "health", label: "Health", icon: HeartPulse },
  { id: "housing", label: "Housing", icon: Home },
  { id: "livelihood", label: "Livelihood", icon: BriefcaseBusiness },
];

const requiredDocuments = [
  { id: "identity", label: "Identity proof", detail: "A government-issued identity document" },
  { id: "residence", label: "Address proof", detail: "A document showing your current residence" },
  { id: "income", label: "Income proof", detail: "A certificate or other accepted income record" },
  { id: "bank", label: "Bank details", detail: "Only if required by the specific scheme" },
];

const profileFields = [
  { key: "fullName", label: "Full name", required: true },
  { key: "age", label: "Age", required: true },
  { key: "state", label: "State or union territory", required: true },
  { key: "district", label: "District", required: true },
  { key: "occupation", label: "Occupation", required: true },
  { key: "incomeBand", label: "Annual household income", required: true },
];

const formatTime = (value) =>
  new Intl.DateTimeFormat(undefined, { dateStyle: "medium", timeStyle: "short" }).format(new Date(value));

export function LandingPage() {
  return (
    <div className="marketing-page">
      <header className="marketing-header">
        <Link className="brand-lockup marketing-brand" to="/">
          <span className="brand-mark"><Landmark size={21} /></span>
          <span className="brand-copy"><strong>YojanaSetu<span> AI</span></strong><small>Benefits, made simpler</small></span>
        </Link>
        <nav className="marketing-nav" aria-label="Main">
          <a href="#how-it-works">How it works</a>
          <a href="#why-yojanasetu">Why YojanaSetu</a>
        </nav>
        <div className="marketing-actions">
          <Link className="marketing-signin" to="/dashboard">Sign in</Link>
          <Link className="button button-primary" to="/schemes">Explore schemes <ArrowRight size={16} /></Link>
        </div>
      </header>

      <main>
        <section className="landing-hero">
          <div className="hero-copy">
            <div className="hero-kicker"><span className="live-dot" /> CITIZEN-FIRST BENEFIT ACCESS</div>
            <h1>Make every benefit<br />feel <em>within reach.</em></h1>
            <p className="hero-description">A clearer way to discover government schemes, understand what you may need, and prepare your next step.</p>
            <div className="hero-actions">
              <Link className="button button-primary button-large" to="/schemes">Explore schemes <ArrowRight size={17} /></Link>
              <Link className="button button-outline button-large" to="/dashboard">Open your workspace <ArrowUpRight size={17} /></Link>
            </div>
            <div className="hero-reassurance"><ShieldCheck size={16} /> Clear guidance. Your decisions stay yours.</div>
          </div>
          <div className="hero-art" aria-label="Illustration of a citizen exploring public services">
            <div className="hero-orbit orbit-one" />
            <div className="hero-orbit orbit-two" />
            <div className="hero-sun" />
            <div className="hero-building">
              <div className="building-roof" />
              <div className="building-top"><span>✳</span><small>PUBLIC SERVICES</small></div>
              <div className="building-columns"><i /><i /><i /><i /></div>
              <div className="building-base" />
            </div>
            <div className="hero-art-caption"><span className="caption-icon"><Check size={15} /></span><span><strong>A more confident next step</strong><small>Information, organized around you</small></span></div>
            <span className="art-leaf leaf-one"><Leaf size={32} /></span>
            <span className="art-leaf leaf-two"><Leaf size={23} /></span>
          </div>
        </section>

        <section className="trust-strip" aria-label="Our principles">
          <span><ShieldCheck size={16} /> Built around clarity</span>
          <span><UsersRound size={16} /> Designed for citizens</span>
          <span><Landmark size={16} /> Public-benefit focused</span>
          <span><LanguagesIcon /> Made for many languages</span>
        </section>

        <section className="landing-section how-section" id="how-it-works">
          <div className="landing-section-heading">
            <span className="eyebrow">A SIMPLE PLACE TO BEGIN</span>
            <h2>From questions to a<br /><em>clearer next step.</em></h2>
            <p>Government support can be hard to navigate. YojanaSetu helps you approach it one step at a time.</p>
          </div>
          <div className="how-grid">
            {[
              { number: "01", icon: UserRound, title: "Tell us a little about you", description: "Build a profile with the details that can help you prepare for a scheme search." },
              { number: "02", icon: Search, title: "Explore support areas", description: "Browse by life need, then review the official requirements for a scheme." },
              { number: "03", icon: Files, title: "Get application-ready", description: "Keep track of the information and documents you may need along the way." },
            ].map(({ number, icon: Icon, title, description }) => (
              <article className="how-card" key={number}>
                <div className="how-card-top"><span>{number}</span><Icon size={20} /></div>
                <h3>{title}</h3><p>{description}</p>
                <div className="how-card-rule" />
              </article>
            ))}
          </div>
        </section>

        <section className="feature-section" id="why-yojanasetu">
          <div className="feature-visual">
            <div className="feature-orb" />
            <div className="feature-card feature-card-main">
              <span className="feature-card-icon"><ShieldCheck size={19} /></span>
              <span className="feature-card-copy"><strong>Guidance you can follow</strong><small>Requirements, explained in plain language</small></span>
              <ChevronRight size={17} />
            </div>
            <div className="feature-card feature-card-float">
              <span className="feature-float-icon"><Check size={17} /></span>
              <span><strong>Your pace, your path</strong><small>Pick up where you left off</small></span>
            </div>
            <div className="feature-dots" />
          </div>
          <div className="feature-copy">
            <span className="eyebrow">WHY YOJANASETU</span>
            <h2>Public support,<br /><em>without the guesswork.</em></h2>
            <p>One calm workspace for the questions that come before an application. Start with what you know, and take the next step when you are ready.</p>
            <ul className="feature-list">
              <li><span><Check size={14} /></span><div><strong>Understand before you apply</strong><small>See what information may be relevant and what is still missing.</small></div></li>
              <li><span><Check size={14} /></span><div><strong>Keep the process in view</strong><small>Organize your profile, document checklist, and preparation steps.</small></div></li>
              <li><span><Check size={14} /></span><div><strong>Stay in control</strong><small>Eligibility guidance is not an approval or a promise of benefits.</small></div></li>
            </ul>
            <Link className="text-link" to="/dashboard">Visit your workspace <ArrowRight size={16} /></Link>
          </div>
        </section>

        <section className="impact-section">
          <div className="impact-copy">
            <span className="eyebrow">OUR INTENT</span>
            <h2>Better access starts<br />with <em>better understanding.</em></h2>
            <p>We focus on making the journey to public benefits feel more legible—without inventing eligibility answers or replacing official decisions.</p>
          </div>
          <div className="impact-points">
            <div><span className="impact-number">01</span><span><strong>One connected journey</strong><small>Profile, discovery, and preparation in one place.</small></span></div>
            <div><span className="impact-number">02</span><span><strong>Plain-language guidance</strong><small>Understand what to check before taking action.</small></span></div>
            <div><span className="impact-number">03</span><span><strong>Transparent by design</strong><small>Know what is confirmed and what still needs review.</small></span></div>
          </div>
        </section>

        <section className="landing-cta">
          <div><span className="eyebrow">YOUR NEXT STEP STARTS HERE</span><h2>Let’s make the first step simpler.</h2><p>Start with your profile or browse the support areas that matter to you.</p></div>
          <div className="landing-cta-actions"><Link className="button button-white button-large" to="/dashboard">Open workspace <ArrowRight size={17} /></Link><Link className="cta-secondary" to="/schemes">Browse support areas <ArrowUpRight size={16} /></Link></div>
          <div className="cta-decoration" />
        </section>
      </main>

      <footer className="marketing-footer">
        <Link className="brand-lockup marketing-brand" to="/">
          <span className="brand-mark"><Landmark size={20} /></span>
          <span className="brand-copy"><strong>YojanaSetu<span> AI</span></strong><small>Benefits, made simpler</small></span>
        </Link>
        <p>Clarity for your journey to public benefits.</p>
        <div><Link to="/dashboard">Workspace</Link><Link to="/assistant">AI assistant</Link><Link to="/schemes">Explore schemes</Link></div>
        <small>Information is for preparation only. Verify current requirements with the relevant official authority.</small>
      </footer>
    </div>
  );
}

function LanguagesIcon() {
  return <span className="language-glyph" aria-hidden="true">अ</span>;
}

export function DashboardPage() {
  const { profile, documents, activity } = useOutletContext();
  const navigate = useNavigate();
  const populatedProfileFields = profileFields.filter(({ key }) => Boolean(profile[key])).length;
  const profileProgress = Math.round((populatedProfileFields / profileFields.length) * 100);
  const documentCount = Object.keys(documents).length;

  return (
    <div className="page-stack">
      <section className="dashboard-welcome">
        <div className="welcome-content">
          <span className="welcome-overline"><Sparkles size={14} /> YOUR CITIZEN WORKSPACE</span>
          <h1>{profile.fullName ? `Welcome, ${profile.fullName.split(" ")[0]}.` : "Good to have you here."}<br /><em>Let’s find your next step.</em></h1>
          <p>Discover support, get your information in order, and move forward with more confidence.</p>
          <Button onClick={() => navigate("/schemes")}>Explore support areas <ArrowRight size={16} /></Button>
        </div>
        <div className="welcome-art" aria-hidden="true">
          <div className="welcome-sun" />
          <div className="welcome-columns"><i /><i /><i /><i /></div>
          <div className="welcome-roof" />
          <span className="welcome-spark spark-a">✳</span>
          <span className="welcome-spark spark-b">✦</span>
        </div>
        <span className="welcome-orb welcome-orb-one" />
        <span className="welcome-orb welcome-orb-two" />
      </section>

      <div className="dashboard-stat-grid">
        <SummaryTile icon={UserRound} label="Profile details" value={`${populatedProfileFields} of ${profileFields.length}`} caption="Fields completed" tone="sage" to="/profile" />
        <SummaryTile icon={Files} label="Documents selected" value={`${documentCount}`} caption="This session only" tone="peach" to="/documents" />
        <SummaryTile icon={FileCheck2} label="Applications" value="Not connected" caption="No application records available" tone="lavender" to="/applications" />
      </div>

      <div className="dashboard-main-grid">
        <Panel className="dashboard-panel">
          <SectionTitle title="Start with what matters" description="Choose a step. You can come back to the others anytime." />
          <div className="action-grid">
            {[
              { icon: Search, title: "Explore schemes", description: "Browse support areas and search available schemes.", to: "/schemes", tone: "green" },
              { icon: UserRound, title: "Complete your profile", description: "Add the details that help you prepare for a search.", to: "/profile", tone: "blue" },
              { icon: ShieldCheck, title: "Check eligibility", description: "Review what is needed before scheme rules can be checked.", to: "/eligibility", tone: "lilac" },
              { icon: Files, title: "Prepare documents", description: "Keep a session-only checklist of documents you may need.", to: "/documents", tone: "amber" },
            ].map(({ icon: Icon, title, description, to, tone }) => (
              <Link className="action-card" key={to} to={to}>
                <span className={`action-icon tone-${tone}`}><Icon size={20} /></span>
                <span className="action-card-copy"><strong>{title}</strong><small>{description}</small></span>
                <ArrowUpRight className="action-arrow" size={16} />
              </Link>
            ))}
          </div>
        </Panel>

        <Panel className="setup-panel">
          <SectionTitle title="Your preparation" description="A personal checklist, not an application status." />
          <div className="setup-meter">
            <div className="meter-ring" style={{ "--progress": `${profileProgress}%` }}><strong>{profileProgress}%</strong><small>profile</small></div>
            <div><strong>{profileProgress === 100 ? "Profile details complete" : "Build your profile"}</strong><p>{populatedProfileFields} of {profileFields.length} useful details added in this session.</p></div>
          </div>
          <div className="setup-line"><span><UserRound size={16} /> Profile details</span><StatusPill tone={populatedProfileFields ? "success" : "neutral"}>{populatedProfileFields ? "In progress" : "Not started"}</StatusPill></div>
          <div className="setup-line"><span><Files size={16} /> Document checklist</span><StatusPill tone={documentCount ? "success" : "neutral"}>{documentCount ? `${documentCount} selected` : "Not started"}</StatusPill></div>
          <Link className="text-link setup-link" to="/profile">Continue preparation <ArrowRight size={15} /></Link>
        </Panel>
      </div>

      <div className="dashboard-lower-grid">
        <Panel>
          <SectionTitle title="Scheme discovery" description="Official scheme listings will appear here when a verified source is connected." action={<QuietLink to="/schemes">Open discovery</QuietLink>} />
          <EmptyState compact icon={Landmark} title="No live scheme listings yet" description="Browse support areas or continue preparing your profile while the scheme directory is unavailable." action={<Link className="text-link" to="/schemes">Browse support areas <ArrowRight size={14} /></Link>} />
        </Panel>
        <Panel>
          <SectionTitle title="Recent activity" description="Actions from your current session." />
          {activity.length ? (
            <ul className="activity-list">
              {activity.slice(0, 4).map((item, index) => (
                <li key={`${item.time}-${index}`}><span className="activity-dot"><Check size={12} /></span><span><strong>{item.label}</strong><small>{formatTime(item.time)}</small></span></li>
              ))}
            </ul>
          ) : (
            <EmptyState compact icon={Clock3} title="Nothing here yet" description="Your profile edits and checklist updates will show here during this visit." />
          )}
        </Panel>
      </div>

      <Notice>Eligibility depends on the current rules for each scheme. YojanaSetu preparation indicators are not a government decision or guarantee of benefits.</Notice>
    </div>
  );
}

function SummaryTile({ icon: Icon, label, value, caption, tone, to }) {
  return (
    <Link className="summary-tile" to={to}>
      <span className={`summary-icon summary-${tone}`}><Icon size={19} /></span>
      <span className="summary-copy"><small>{label}</small><strong>{value}</strong><span>{caption}</span></span>
      <ArrowUpRight className="summary-arrow" size={15} />
    </Link>
  );
}
export function SchemesPage() {
  const [schemes, setSchemes] = useState([]);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchSchemes = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(`${API_BASE}/schemes/`);

        if (!response.ok) {
          throw new Error("Unable to load schemes.");
        }

        const data = await response.json();
        setSchemes(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchSchemes();
  }, []);

  const filteredSchemes = schemes.filter((scheme) => {
    const matchesSearch =
      `${scheme.scheme_name} ${scheme.description || ""} ${scheme.category || ""}`
        .toLowerCase()
        .includes(search.trim().toLowerCase());

    const matchesCategory =
      activeCategory === "all" ||
      (scheme.category || "").toLowerCase() === activeCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="page-stack">
      <PageHeading
        eyebrow="DISCOVER SUPPORT"
        title="Find schemes"
        description="Explore available scheme records and review their details."
      />

      <section className="scheme-search-panel">
        <div className="scheme-search">
          <Search size={20} />

          <input
            aria-label="Search schemes"
            placeholder="Search by scheme name, category, or keyword"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />

          {search && (
            <button
              aria-label="Clear search"
              className="clear-search"
              onClick={() => setSearch("")}
            >
              <X size={16} />
            </button>
          )}
        </div>

        <div className="category-filter">
          {categories.map(({ id, label, icon: Icon }) => (
            <button
              className={`category-chip${
                activeCategory === id ? " category-active" : ""
              }`}
              key={id}
              onClick={() => setActiveCategory(id)}
              aria-pressed={activeCategory === id}
            >
              <Icon size={15} />
              {label}
            </button>
          ))}
        </div>
      </section>

      <div className="results-heading">
        <div>
          <h2>Available schemes</h2>
          <p>Scheme records retrieved from your database.</p>
        </div>

        <span className="results-count">
          {filteredSchemes.length} schemes
        </span>
      </div>

      {loading && (
        <Notice>Loading schemes from the database...</Notice>
      )}

      {error && (
        <Notice icon={CircleHelp}>
          {error} Please check that your backend is running.
        </Notice>
      )}

      {!loading && !error && filteredSchemes.length > 0 && (
        <section className="support-area-grid">
          {filteredSchemes.map((scheme) => (
            <Link
              className="area-card"
              key={scheme.scheme_id}
              to={`/schemes/${scheme.scheme_id}`}
            >
              <div className="area-card-icon area-sage">
                <Landmark size={21} />
              </div>

              <span className="area-card-meta">
                {scheme.category || "GENERAL SUPPORT"}
                <ArrowUpRight size={14} />
              </span>

              <h3>{scheme.scheme_name}</h3>

              <p>
                {scheme.description || "No description available yet."}
              </p>

              <p>
                <strong>Location:</strong>{" "}
                {scheme.state || "Not specified"}
              </p>

              <span className="area-card-footer">
                View scheme details <ArrowRight size={14} />
              </span>
            </Link>
          ))}
        </section>
      )}

      {!loading && !error && filteredSchemes.length === 0 && (
        <EmptyState
          icon={Search}
          title="No schemes found"
          description={
            schemes.length === 0
              ? "No scheme records are currently available in your database."
              : "Try another search keyword or category."
          }
          action={
            <Button
              variant="outline"
              onClick={() => {
                setSearch("");
                setActiveCategory("all");
              }}
            >
              Clear filters
            </Button>
          }
        />
      )}

      <Notice icon={ShieldCheck}>
        Scheme information is provided for prototype guidance.
        Always verify current requirements with the relevant official authority.
      </Notice>
    </div>
  );
}

 export function SchemeDetailPage() {
  const { schemeId } = useParams();

  const [scheme, setScheme] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchScheme = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `${API_BASE}/schemes/${schemeId}`
        );

        if (!response.ok) {
          throw new Error("Scheme not found.");
        }

        const data = await response.json();
        setScheme(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchScheme();
  }, [schemeId]);

  if (loading) {
    return (
      <div className="page-stack">
        <Notice>Loading scheme details...</Notice>
      </div>
    );
  }

  if (error || !scheme) {
    return (
      <div className="page-stack">
        <PageHeading
          eyebrow="SCHEME DETAILS"
          title="Scheme unavailable"
          description={error || "The requested scheme could not be found."}
        />
        <Link className="text-link" to="/schemes">
          ← Back to Scheme Discovery
        </Link>
      </div>
    );
  }

  return (
    <div className="page-stack">
      <div className="back-link-row">
        <Link className="back-link" to="/schemes">
          ← Back to schemes
        </Link>
        <span>SCHEME DETAILS</span>
      </div>

      <PageHeading
        eyebrow={scheme.category || "PUBLIC BENEFIT"}
        title={scheme.scheme_name}
        description={scheme.description || "Scheme description not available."}
      />

      <Panel className="scheme-detail-hero">
        <div className="detail-icon">
          <Landmark size={25} />
        </div>

        <StatusPill tone="success">DATABASE RECORD</StatusPill>

        <h2>{scheme.scheme_name}</h2>

        <p>{scheme.description || "No additional description available."}</p>

        <div className="review-list">
          <li>
            <CheckCircle2 size={17} />
            <strong>Category:</strong> {scheme.category || "Not specified"}
          </li>

          <li>
            <CheckCircle2 size={17} />
            <strong>Applicable state:</strong> {scheme.state || "Not specified"}
          </li>

          <li>
            <CheckCircle2 size={17} />
            <strong>Information source:</strong> {scheme.source_name || "Not specified"}
          </li>

          <li>
            <CheckCircle2 size={17} />
            <strong>Effective from:</strong> {scheme.effective_from || "Not specified"}
          </li>

          <li>
            <CheckCircle2 size={17} />
            <strong>Effective until:</strong> {scheme.effective_to || "No end date recorded"}
          </li>
        </div>

        <div className="detail-actions">
          <Link className="button button-primary" to="/eligibility">
            Check eligibility <ArrowRight size={16} />
          </Link>

          <Link className="button button-outline" to="/documents">
            Prepare documents <Files size={16} />
          </Link>
        </div>
      </Panel>

      <Notice icon={ShieldCheck}>
        Displaying a scheme record does not establish eligibility.
        Eligibility must be assessed against the applicable scheme rules.
      </Notice>
    </div>
  );
}

export function ProfilePage() {
  const { profile, setProfile, addActivity } = useOutletContext();
  const [saved, setSaved] = useState(false);
  const [form, setForm] = useState(() => ({
    fullName: profile.fullName || "",
    age: profile.age || "",
    gender: profile.gender || "",
    state: profile.state || "",
    district: profile.district || "",
    occupation: profile.occupation || "",
    incomeBand: profile.incomeBand || "",
    householdSize: profile.householdSize || "",
  }));
  const update = (event) => {
    setSaved(false);
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  };
  const submit = (event) => {
    event.preventDefault();
    setProfile(form);
    addActivity("Updated citizen profile");
    setSaved(true);
  };

  return (
    <div className="page-stack">
      <PageHeading eyebrow="YOUR INFORMATION" title="Citizen profile" description="A few details can help you organize your scheme search. Share only what you are comfortable providing." />
      <div className="profile-layout">
        <form className="profile-form" onSubmit={submit}>
          <Panel>
            <SectionTitle title="Personal information" description="Basic details for your preparation workspace." />
            <div className="form-grid">
              <Field label="Full name" name="fullName" value={form.fullName} onChange={update} placeholder="e.g. Asha Patil" autoComplete="name" required />
              <Field label="Age" name="age" type="number" min="1" max="120" value={form.age} onChange={update} placeholder="Your age" required />
              <Field label="Gender (optional)" name="gender" as="select" value={form.gender} onChange={update}>
                <option value="">Prefer not to say</option><option>Woman</option><option>Man</option><option>Non-binary</option><option>Self-describe</option>
              </Field>
              <Field label="Household size (optional)" name="householdSize" type="number" min="1" value={form.householdSize} onChange={update} placeholder="Number of people" />
            </div>
          </Panel>
          <Panel>
            <SectionTitle title="Income & occupation" description="Use an approximate range if you prefer. Scheme requirements vary." />
            <div className="form-grid">
              <Field label="Occupation" name="occupation" value={form.occupation} onChange={update} placeholder="e.g. Student, farmer, self-employed" required />
              <Field label="Annual household income" name="incomeBand" as="select" value={form.incomeBand} onChange={update} required>
                <option value="">Select a range</option><option>Below ₹1 lakh</option><option>₹1 lakh – ₹2.5 lakh</option><option>₹2.5 lakh – ₹5 lakh</option><option>₹5 lakh – ₹10 lakh</option><option>Above ₹10 lakh</option><option>Prefer not to say</option>
              </Field>
            </div>
          </Panel>
          <Panel>
            <SectionTitle title="Location" description="Location can be relevant to state and district schemes." />
            <div className="form-grid">
              <Field label="State or union territory" name="state" value={form.state} onChange={update} placeholder="Enter state or union territory" required />
              <Field label="District" name="district" value={form.district} onChange={update} placeholder="Enter district" required />
            </div>
          </Panel>
          <div className="form-footer">
            <span className="form-feedback" role="status">{saved ? <><CheckCircle2 size={16} /> Profile updated for this session.</> : "Your changes stay in this browser session."}</span>
            <Button type="submit">Save profile <Check size={16} /></Button>
          </div>
        </form>
        <aside className="profile-aside">
          <Panel className="profile-progress-card">
            <span className="aside-icon"><UserRound size={19} /></span>
            <span className="eyebrow">PROFILE OVERVIEW</span>
            <h3>It’s your information.</h3>
            <p>Your profile is used only to organize this session. It is not sent to a server or saved after you leave.</p>
            <div className="profile-checklist">
              {profileFields.map(({ key, label }) => <div key={key}><span className={form[key] ? "checklist-done" : ""}>{form[key] ? <Check size={11} /> : null}</span>{label}</div>)}
            </div>
          </Panel>
          <Notice icon={ShieldCheck}>Do not enter identity numbers, bank account details, or other highly sensitive information. A profile does not determine official eligibility.</Notice>
        </aside>
      </div>
    </div>
  );
}

export function EligibilityPage() {
  const { profile } = useOutletContext();
  const profileComplete = profileFields.every(({ key }) => Boolean(profile[key]));

  return (
    <div className="page-stack">
      <PageHeading eyebrow="UNDERSTAND THE REQUIREMENTS" title="Eligibility insights" description="Review the information you may want to prepare before checking a specific scheme." />
      <Panel className="eligibility-status-panel">
        <div className="eligibility-status-icon"><ShieldCheck size={24} /></div>
        <div className="eligibility-status-copy"><StatusPill tone="warning">NOT ASSESSED</StatusPill><h2>No scheme-specific assessment yet</h2><p>Eligibility can only be checked against the current official rules for a specific scheme. No live scheme catalogue or rules are connected here.</p></div>
        <Link className="button button-outline" to="/schemes">Browse support areas <ArrowRight size={15} /></Link>
      </Panel>
      <div className="eligibility-grid">
        <Panel>
          <SectionTitle title="Assessment prerequisites" description="Preparation checks only; these are not scheme eligibility rules." />
          <div className="rule-list">
            <RuleRow label="Select a specific scheme" detail="A current scheme record and its official criteria are needed." state="Unavailable" tone="neutral" />
            <RuleRow label="Profile details" detail={`${profileComplete ? "Your basic profile fields are filled in for this session." : "Add basic details to help prepare for a future review."}`} state={profileComplete ? "Prepared" : "Incomplete"} tone={profileComplete ? "success" : "warning"} />
            <RuleRow label="Official documents" detail="Document needs differ by scheme and issuing authority." state="Not checked" tone="neutral" />
            <RuleRow label="Final decision" detail="Only the relevant government authority can confirm eligibility." state="Authority review" tone="neutral" />
          </div>
        </Panel>
        <div className="eligibility-side">
          <Panel className="recommendation-card">
            <span className="recommendation-icon"><Lightbulb size={19} /></span><span className="eyebrow">A HELPFUL NEXT STEP</span>
            <h3>Start with the information you already have.</h3>
            <p>Keep your location, household context, and relevant documents handy. You do not need to share sensitive ID numbers here.</p>
            <Link className="text-link" to="/profile">Review your profile <ArrowRight size={15} /></Link>
          </Panel>
          <Notice icon={CircleHelp}>No eligibility result is calculated or implied on this page. Check the official scheme notice for current criteria.</Notice>
        </div>
      </div>
      <Panel>
        <SectionTitle title="How to read an eligibility result" description="A clear result should show where each requirement came from." />
        <div className="result-explainer-grid">
          <div><span className="explain-symbol explain-green"><Check size={15} /></span><strong>Meets a stated rule</strong><p>Your information matches a published criterion. This is not final approval.</p></div>
          <div><span className="explain-symbol explain-amber"><CircleHelp size={15} /></span><strong>More information needed</strong><p>A missing or unclear detail may prevent a useful assessment.</p></div>
          <div><span className="explain-symbol explain-grey"><Clock3 size={15} /></span><strong>Awaiting authority review</strong><p>The government authority makes the final decision on an application.</p></div>
        </div>
      </Panel>
    </div>
  );
}

function RuleRow({ label, detail, state, tone }) {
  return <div className="rule-row"><span><strong>{label}</strong><small>{detail}</small></span><StatusPill tone={tone}>{state}</StatusPill></div>;
}

export function DocumentsPage() {
  const { documents, setDocuments, addActivity } = useOutletContext();
  const [feedback, setFeedback] = useState("");
  const documentCount = Object.keys(documents).length;
  const progress = Math.round((documentCount / requiredDocuments.length) * 100);

  const selectDocument = (id, file) => {
    if (!file) return;
    setDocuments((current) => ({ ...current, [id]: file.name }));
    setFeedback(`${file.name} added to this session’s checklist. It was not uploaded.`);
    addActivity(`Added ${requiredDocuments.find((item) => item.id === id)?.label} to document checklist`);
  };
  const removeDocument = (id) => {
    setDocuments((current) => {
      const next = { ...current };
      delete next[id];
      return next;
    });
    setFeedback("Document selection removed from this session.");
  };

  return (
    <div className="page-stack">
      <PageHeading eyebrow="GET ORGANIZED" title="Document centre" description="Keep track of documents you may need. Exact requirements depend on the scheme and issuing authority." action={<StatusPill tone="neutral">{documentCount} selected this session</StatusPill>} />
      <Notice icon={ShieldCheck}>For privacy, files are not uploaded or stored. Only selected filenames stay in memory until you leave or refresh this page. Nothing is verified or submitted.</Notice>
      <div className="documents-overview">
        <Panel className="document-progress-panel">
          <div className="progress-heading"><div><span className="eyebrow">YOUR CHECKLIST</span><h2>Preparation progress</h2><p>Based on documents selected in this session.</p></div><span className="progress-big">{progress}<small>%</small></span></div>
          <div className="progress-track"><span style={{ width: `${progress}%` }} /></div>
          <div className="progress-foot"><span>{documentCount} of {requiredDocuments.length} common document types selected</span><span>Not scheme-specific</span></div>
        </Panel>
        <Panel className="document-tip-card">
          <span className="tip-icon"><CircleHelp size={18} /></span><span className="eyebrow">BEFORE YOU APPLY</span>
          <h3>Check the official checklist.</h3><p>A scheme may require different documents, formats, or issuing dates than the common types shown here.</p>
        </Panel>
      </div>
      <Panel>
        <SectionTitle title="Common document checklist" description="Select a filename to mark an item as prepared. This does not verify its contents." />
        <div className="document-list">
          {requiredDocuments.map(({ id, label, detail }) => (
            <div className="document-row" key={id}>
              <span className={`document-row-icon${documents[id] ? " document-selected" : ""}`}>{documents[id] ? <Check size={18} /> : <FilePlus2 size={18} />}</span>
              <span className="document-copy"><strong>{label}</strong><small>{documents[id] || detail}</small></span>
              {documents[id] ? (
                <><StatusPill tone="warning">Selected · not verified</StatusPill><Button variant="text" aria-label={`Remove ${label}`} onClick={() => removeDocument(id)}><X size={16} /></Button></>
              ) : (
                <label className="button button-soft upload-button"><ArrowDownToLine size={15} /> Choose file<input type="file" className="visually-hidden" onChange={(event) => selectDocument(id, event.target.files?.[0])} /></label>
              )}
            </div>
          ))}
        </div>
        <p aria-live="polite" className="document-feedback">{feedback}</p>
      </Panel>
      <Panel className="document-help-strip"><span className="help-strip-icon"><BadgeCheck size={19} /></span><span><strong>Selected does not mean verified</strong><small>YojanaSetu cannot confirm document authenticity or whether an authority will accept it.</small></span><Link className="text-link" to="/eligibility">Understand eligibility <ArrowRight size={15} /></Link></Panel>
    </div>
  );
}

export function AIAssistantPage() {
  const { messages, setMessages, addActivity } = useOutletContext();

  const [draft, setDraft] = useState("");
  const [loading, setLoading] = useState(false);
  const [schemes, setSchemes] = useState([]);
  const [language, setLanguage] = useState("en");

  const translations = {
    en: {
      title: "YojanaSetu AI Assistant",
      subtitle: "Your guide to government schemes",
      placeholder: "Ask me anything about government schemes...",
      welcome: "Hello! 👋 Welcome to YojanaSetu AI. I can help you explore schemes, understand eligibility, find required documents and prepare for applications. How can I help you today?",
      loading: "Finding information...",
      greeting: "Hello! 👋 How can I help you today?",
      thanks: "You're welcome! I'm always happy to help.",
      capabilities: "I can help you discover available schemes, understand eligibility requirements, find required documents and prepare for applications. You can also ask me general questions about government schemes.",
      unknown: "I couldn't find relevant information in the current database. You can ask about farmer, student, women, senior citizen or employment schemes.",
      error: "Something went wrong. Please check your backend connection.",
      disclaimer: "Information is based on available database records. Verify details through official government sources."
    },
    hi: {
      title: "योजना सेतु AI सहायक",
      subtitle: "सरकारी योजनाओं के लिए आपका मार्गदर्शक",
      placeholder: "सरकारी योजनाओं के बारे में कुछ भी पूछें...",
      welcome: "नमस्ते! 👋 योजना सेतु AI में आपका स्वागत है। मैं आपको सरकारी योजनाओं, पात्रता, आवश्यक दस्तावेज़ और आवेदन की तैयारी में मदद कर सकता हूँ। आज मैं आपकी कैसे सहायता कर सकता हूँ?",
      loading: "जानकारी खोजी जा रही है...",
      greeting: "नमस्ते! 👋 मैं आपकी कैसे सहायता कर सकता हूँ?",
      thanks: "आपका स्वागत है! आपकी सहायता करके खुशी हुई।",
      capabilities: "मैं आपको उपलब्ध सरकारी योजनाएँ खोजने, पात्रता समझने, आवश्यक दस्तावेज़ जानने और आवेदन की तैयारी करने में मदद कर सकता हूँ।",
      unknown: "मुझे वर्तमान डेटाबेस में संबंधित जानकारी नहीं मिली। आप किसान, विद्यार्थी, महिला, वरिष्ठ नागरिक या रोजगार योजनाओं के बारे में पूछ सकते हैं।",
      error: "कुछ समस्या हुई। कृपया बैकएंड कनेक्शन जाँचें।",
      disclaimer: "जानकारी उपलब्ध डेटाबेस रिकॉर्ड पर आधारित है। आवेदन से पहले आधिकारिक सरकारी स्रोतों से पुष्टि करें।"
    },
    mr: {
      title: "योजना सेतू AI सहाय्यक",
      subtitle: "सरकारी योजनांसाठी तुमचा मार्गदर्शक",
      placeholder: "सरकारी योजनांबद्दल काहीही विचारा...",
      welcome: "नमस्कार! 👋 योजना सेतू AI मध्ये तुमचे स्वागत आहे. मी तुम्हाला सरकारी योजना, पात्रता, आवश्यक कागदपत्रे आणि अर्जाच्या तयारीसाठी मदत करू शकतो. आज मी तुमची कशी मदत करू?",
      loading: "माहिती शोधत आहे...",
      greeting: "नमस्कार! 👋 मी तुमची कशी मदत करू शकतो?",
      thanks: "तुमचे स्वागत आहे! मदत करून आनंद झाला.",
      capabilities: "मी तुम्हाला उपलब्ध सरकारी योजना शोधणे, पात्रता समजून घेणे, आवश्यक कागदपत्रे जाणून घेणे आणि अर्जाची तयारी करणे यासाठी मदत करू शकतो.",
      unknown: "सध्याच्या डेटाबेसमध्ये संबंधित माहिती मिळाली नाही. तुम्ही शेतकरी, विद्यार्थी, महिला, ज्येष्ठ नागरिक किंवा रोजगार योजनांबद्दल विचारू शकता.",
      error: "काहीतरी चूक झाली. कृपया बॅकएंड कनेक्शन तपासा.",
      disclaimer: "माहिती उपलब्ध डेटाबेसवर आधारित आहे. अर्ज करण्यापूर्वी अधिकृत सरकारी स्रोतांवरून खात्री करा."
    }
  };

  const t = translations[language];

  useEffect(() => {
    fetch(`${API_BASE}/schemes/`)
      .then((res) => {
        if (!res.ok) throw new Error("Unable to load schemes");
        return res.json();
      })
      .then(setSchemes)
      .catch(console.error);
  }, []);

  function detectLanguage(question) {
    if (/[\u0900-\u097F]/.test(question)) {
      return "mr";
    }
    return language;
  }

  async function getSchemeDetails(scheme) {
    const [rulesResponse, docsResponse] = await Promise.all([
      fetch(`${API_BASE}/eligibility-rules/${scheme.scheme_id}`),
      fetch(`${API_BASE}/documents/${scheme.scheme_id}`)
    ]);

    const rules = rulesResponse.ok ? await rulesResponse.json() : [];
    const documents = docsResponse.ok ? await docsResponse.json() : [];

    return { rules, documents };
  }
 async function generateAnswer(question) {
  const languageNames = {
    en: "English",
    hi: "Hindi",
    mr: "Marathi"
  };

  const response = await fetch(`${API_BASE}/ai-chat/`, {
    method: "POST",

    headers: {
      "Content-Type": "application/json"
    },

    body: JSON.stringify({
      message: question,
      language: languageNames[language]
    })
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.detail || "AI response failed");
  }

  const data = await response.json();

  return data.reply;
}
  async function sendMessage(text = draft) {
    const question = text.trim();

    if (!question || loading) return;

    setDraft("");
    setLoading(true);

    setMessages((current) => [
      ...current,
      { role: "user", text: question }
    ]);

    try {
      const answer = await generateAnswer(question);

      setMessages((current) => [
        ...current,
        { role: "assistant", text: answer }
      ]);

      if (addActivity) {
        addActivity("AI Assistant", question);
      }
    } catch (error) {
      console.error(error);

      setMessages((current) => [
        ...current,
        { role: "assistant", text: t.error }
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="chat-layout">
      <div className="chat-panel">

        <div className="chat-header">
          <Bot size={24} />

          <div>
            <h2>{t.title}</h2>
            <p>{t.subtitle}</p>
          </div>

          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            aria-label="Select language"
          >
            <option value="en">English</option>
            <option value="hi">हिंदी</option>
            <option value="mr">मराठी</option>
          </select>
        </div>

        <div className="chat-transcript">

          {messages.length === 0 && (
            <div className="chat-message assistant">
              <p style={{ whiteSpace: "pre-wrap" }}>{t.welcome}</p>
            </div>
          )}

          {messages.map((message, index) => (
            <div key={index} className={`chat-message ${message.role}`}>
              <p style={{ whiteSpace: "pre-wrap" }}>{message.text}</p>
            </div>
          ))}

          {loading && <p>{t.loading}</p>}
        </div>

        <form
          className="chat-compose"
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage();
          }}
        >
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder={t.placeholder}
          />

          <button type="submit" disabled={loading || !draft.trim()}>
            <Send size={18} />
          </button>
        </form>

        <p className="chat-disclaimer">{t.disclaimer}</p>

      </div>
    </div>
  );
}
export function ApplicationsPage() {
  const { profile, documents } = useOutletContext();
  const navigate = useNavigate();

  const preparedFields = profileFields.filter(({ key }) =>
    Boolean(profile[key])
  ).length;

  const documentCount = Object.keys(documents).length;

  return (
    <div className="page-stack">
      <PageHeading
        eyebrow="KEEP YOUR NEXT STEPS IN VIEW"
        title="Application tracker"
        description="Prepare your information and documents before starting an official application."
      />

      <Panel className="tracker-empty">
        <div className="tracker-illustration">
          <div className="tracker-paper">
            <span />
            <span />
            <span />
            <i><Check size={17} /></i>
          </div>
          <span className="tracker-spark">✦</span>
          <span className="tracker-spark tracker-spark-two">✳</span>
        </div>

        <StatusPill>No applications started</StatusPill>

        <h2>Your application journey starts with a scheme.</h2>

        <p>
          There are no application records in this session. When you choose
          a scheme, follow the official application channel and return here
          to organize your preparation.
        </p>

        <div className="detail-actions">
          <Button onClick={() => navigate("/schemes")}>
            Explore support areas <ArrowRight size={16} />
          </Button>

          <Link className="button button-outline" to="/documents">
            Review documents <Files size={15} />
          </Link>
        </div>
      </Panel>

      <div className="tracker-lower-grid">
        <Panel>
          <SectionTitle
            title="Typical application journey"
            description="Steps vary by scheme and application channel."
          />

          <StepIndicator
            steps={[
              "Choose a scheme",
              "Check requirements",
              "Apply officially",
              "Await a decision"
            ]}
            currentStep={0}
          />
        </Panel>

        <Panel>
          <SectionTitle
            title="Your preparation"
            description="Based only on information added during this visit."
          />

          <div className="tracker-check-row">
            <span><UserRound size={17} /> Profile details</span>
            <StatusPill>{preparedFields} / {profileFields.length}</StatusPill>
          </div>

          <div className="tracker-check-row">
            <span><Files size={17} /> Document filenames</span>
            <StatusPill>{documentCount} selected</StatusPill>
          </div>

          <Link className="text-link tracker-link" to="/profile">
            Continue preparation <ArrowRight size={15} />
          </Link>
        </Panel>
      </div>

      <Notice icon={ShieldCheck}>
        This tracker does not submit or monitor applications on a government portal.
      </Notice>
    </div>
  );
}
export function NotFoundPage() {
  return (
    <div className="not-found-page">
      <div className="not-found-mark">
        <Landmark size={22} />
      </div>

      <span className="eyebrow">PAGE NOT FOUND</span>

      <h1>
        Let’s get you
        <br />
        <em>back on track.</em>
      </h1>

      <p>
        This page may have moved, or the address may be incorrect.
      </p>

      <div className="detail-actions">
        <Link className="button button-primary" to="/dashboard">
          Go to workspace <ArrowRight size={15} />
        </Link>

        <Link className="button button-outline" to="/">
          Visit home
        </Link>
      </div>
    </div>
  );
}