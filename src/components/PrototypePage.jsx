import { useState } from "react";
import { useLanguage } from "../i18n";

const COPY = {
  en: {
    sample: "Interactive demo · Sample data",
    back: "Back to Nirvor",
    chooseRole: "Choose a demo role",
    roles: { borrower: "Borrower", lender: "Lender", admin: "Admin" },
    nav: {
      overview: "Overview",
      applications: "Applications",
      profile: "Trust profile",
      partners: "Partners",
      borrowers: "Borrowers",
      reviews: "Reviews",
    },
    titles: {
      borrower: "Your financial story, made clearer.",
      lender: "A clearer view of every application.",
      admin: "A healthier lending network starts here.",
    },
    intro: "Here is your latest financial snapshot.",
    score: "Trust score",
    tier: "Silver tier",
    verified: "Identity verified",
    consent: "Data sharing consent",
    active: "Active",
    paused: "Paused",
    toggleConsent: "Withdraw consent",
    restoreConsent: "Give consent",
    signals: "Your profile signals",
    history: "6 months of activity",
    viewProfile: "View full profile",
    recommended: "Recommended next step",
    upload: "Add a recent statement",
    uploadNote: "A longer record can help lenders understand your patterns.",
    applicationsTitle: "Lender connections",
    applicationsIntro: "Choose an organisation to share your profile with.",
    apply: "Request a review",
    requested: "Request sent",
    detail: "Review applicant",
    applicants: "Applicant queue",
    decision: "Record a sample decision",
    accept: "Select for loan",
    decline: "Decline",
    pending: "Awaiting review",
    accepted: "Selected",
    declined: "Not selected",
    reviewDetails: "Evidence summary",
    factors: "Positive signals",
    factorList: ["Consistent income", "Regular account use", "Verified identity"],
    organizations: "Partner organisations",
    partner: "Partner",
    approval: "Approval status",
    approve: "Approve organisation",
    approved: "Approved",
    awaiting: "Awaiting review",
    borrowers: "Registered borrowers",
    reviews: "Open fraud reviews",
    review: "Review case",
    clear: "Mark as reviewed",
    cleared: "Reviewed",
    demoNote:
      "This is a presentation prototype. Sample actions update this screen only and are not saved to a live account.",
    scoreCaption: "A human makes every lending decision.",
    greetingAdmin: "Good morning, platform team",
    greetingLender: "Good morning, Shapla Finance",
    orgNames: ["Shapla Finance", "Ujjibon Cooperative", "Nodi Microcredit"],
    people: ["Samira Akter", "Farhan Hossain", "Nusrat Jahan"],
    status: "Status",
    reviewed: "Case reviewed",
  },
  bn: {
    sample: "ইন্টারঅ্যাকটিভ ডেমো · নমুনা তথ্য",
    back: "Nirvor-এ ফিরুন",
    chooseRole: "ডেমো ভূমিকা বেছে নিন",
    roles: { borrower: "ঋণগ্রহীতা", lender: "ঋণদাতা", admin: "অ্যাডমিন" },
    nav: {
      overview: "সারসংক্ষেপ",
      applications: "আবেদন",
      profile: "ট্রাস্ট প্রোফাইল",
      partners: "অংশীদার",
      borrowers: "ঋণগ্রহীতা",
      reviews: "পর্যালোচনা",
    },
    titles: {
      borrower: "আপনার আর্থিক গল্প, এখন আরও পরিষ্কার।",
      lender: "প্রতিটি আবেদনের স্পষ্ট চিত্র।",
      admin: "এখান থেকেই শক্তিশালী ঋণ নেটওয়ার্ক শুরু।",
    },
    intro: "আপনার সর্বশেষ আর্থিক সারসংক্ষেপ দেখুন।",
    score: "ট্রাস্ট স্কোর",
    tier: "সিলভার টিয়ার",
    verified: "পরিচয় যাচাইকৃত",
    consent: "তথ্য শেয়ারের সম্মতি",
    active: "সক্রিয়",
    paused: "স্থগিত",
    toggleConsent: "সম্মতি প্রত্যাহার",
    restoreConsent: "সম্মতি দিন",
    signals: "আপনার প্রোফাইল সংকেত",
    history: "৬ মাসের কার্যক্রম",
    viewProfile: "সম্পূর্ণ প্রোফাইল দেখুন",
    recommended: "পরবর্তী পদক্ষেপ",
    upload: "সাম্প্রতিক স্টেটমেন্ট যোগ করুন",
    uploadNote: "দীর্ঘ রেকর্ড ঋণদাতাদের আপনার অভ্যাস বুঝতে সাহায্য করে।",
    applicationsTitle: "ঋণদাতা প্রতিষ্ঠান",
    applicationsIntro: "আপনার প্রোফাইল শেয়ার করতে একটি প্রতিষ্ঠান বেছে নিন।",
    apply: "পর্যালোচনার অনুরোধ",
    requested: "অনুরোধ পাঠানো হয়েছে",
    detail: "আবেদন পর্যালোচনা",
    applicants: "আবেদনকারীর তালিকা",
    decision: "নমুনা সিদ্ধান্ত নথিভুক্ত করুন",
    accept: "ঋণের জন্য নির্বাচন",
    decline: "নির্বাচন করবেন না",
    pending: "পর্যালোচনার অপেক্ষায়",
    accepted: "নির্বাচিত",
    declined: "নির্বাচিত নয়",
    reviewDetails: "প্রমাণের সারসংক্ষেপ",
    factors: "ইতিবাচক সংকেত",
    factorList: ["নিয়মিত আয়", "নিয়মিত অ্যাকাউন্ট ব্যবহার", "পরিচয় যাচাইকৃত"],
    organizations: "অংশীদার প্রতিষ্ঠান",
    partner: "অংশীদার",
    approval: "অনুমোদনের অবস্থা",
    approve: "প্রতিষ্ঠান অনুমোদন",
    approved: "অনুমোদিত",
    awaiting: "পর্যালোচনার অপেক্ষায়",
    borrowers: "নিবন্ধিত ঋণগ্রহীতা",
    reviews: "জালিয়াতি পর্যালোচনা",
    review: "কেস পর্যালোচনা",
    clear: "পর্যালোচনা সম্পন্ন",
    cleared: "পর্যালোচিত",
    demoNote:
      "এটি একটি প্রেজেন্টেশন প্রোটোটাইপ। নমুনা কার্যক্রম শুধু এই স্ক্রিনে পরিবর্তন হয়, বাস্তব অ্যাকাউন্টে সংরক্ষিত হয় না।",
    scoreCaption: "ঋণের প্রতিটি সিদ্ধান্ত নেন একজন মানুষ।",
    greetingAdmin: "শুভ সকাল, প্ল্যাটফর্ম টিম",
    greetingLender: "শুভ সকাল, শাপলা ফাইন্যান্স",
    orgNames: ["শাপলা ফাইন্যান্স", "উজ্জীবন কো-অপারেটিভ", "নদী মাইক্রোক্রেডিট"],
    people: ["সামিরা আক্তার", "ফারহান হোসেন", "নুসরাত জাহান"],
    status: "অবস্থা",
    reviewed: "কেস পর্যালোচনা হয়েছে",
  },
};

const INITIAL_APPLICATIONS = [
  { id: "request-1", name: "Samira Akter", score: 78, amount: "৳42,000", status: "pending" },
  { id: "request-2", name: "Farhan Hossain", score: 84, amount: "৳28,000", status: "pending" },
  { id: "request-3", name: "Nusrat Jahan", score: 66, amount: "৳65,000", status: "accepted" },
];

const INITIAL_PARTNERS = [
  { id: "partner-1", name: "Shapla Finance", status: "approved" },
  { id: "partner-2", name: "Ujjibon Cooperative", status: "pending" },
  { id: "partner-3", name: "Nodi Microcredit", status: "pending" },
];

function Logo({ className = "" }) {
  return (
    <img
      className={className}
      src="/Nirvor%20Growth%20Finance%20Logo.png"
      alt="Nirvor Growth Finance"
      width="160"
      height="80"
    />
  );
}

function Stat({ label, value, detail, tone = "" }) {
  return (
    <article className={`prototype-stat ${tone}`}>
      <p>{label}</p>
      <strong>{value}</strong>
      {detail && <span>{detail}</span>}
    </article>
  );
}

function Status({ status, copy }) {
  return <span className={`prototype-status is-${status}`}>{copy[status]}</span>;
}

function ProfileSignals({ copy }) {
  const signals = [
    ["Income consistency", 82],
    ["Account activity", 74],
    ["Identity checks", 100],
  ];

  return (
    <div className="prototype-panel">
      <div className="prototype-panel-heading">
        <div>
          <p className="prototype-eyebrow">{copy.signals}</p>
          <h3>{copy.history}</h3>
        </div>
        <span className="prototype-icon">↗</span>
      </div>
      <div className="prototype-signals">
        {signals.map(([label, value], index) => (
          <div className="prototype-signal" key={label}>
            <div className="prototype-signal-label">
              <span>{copy.factorList[index] || label}</span>
              <strong>{value}%</strong>
            </div>
            <span className="prototype-progress">
              <i style={{ width: `${value}%` }} />
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ApplicationsTable({ applications, onSelect, copy, language }) {
  return (
    <div className="prototype-panel">
      <div className="prototype-panel-heading">
        <div>
          <p className="prototype-eyebrow">{copy.nav.applications}</p>
          <h3>{copy.applicants}</h3>
        </div>
        <span className="prototype-count">{applications.length} requests</span>
      </div>
      <div className="prototype-table-wrap">
        <table className="prototype-table">
          <thead>
            <tr>
              <th>{language === "bn" ? "আবেদনকারী" : "Applicant"}</th>
              <th>{copy.score}</th>
              <th>{copy.status}</th>
              <th aria-label={copy.detail} />
            </tr>
          </thead>
          <tbody>
            {applications.map((application) => (
              <tr key={application.id}>
                <td>
                  <strong>{application.name}</strong>
                  <span>{application.amount}</span>
                </td>
                <td>
                  <span className="prototype-score-pill">{application.score}</span>
                </td>
                <td><Status status={application.status} copy={copy} /></td>
                <td>
                  <button
                    className="prototype-text-button"
                    type="button"
                    onClick={() => onSelect(application.id)}
                  >
                    {copy.detail} <span aria-hidden="true">→</span>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function PrototypePage() {
  const { language } = useLanguage();
  const copy = COPY[language] || COPY.en;
  const [role, setRole] = useState("borrower");
  const [section, setSection] = useState("overview");
  const [consent, setConsent] = useState(true);
  const [applications, setApplications] = useState(INITIAL_APPLICATIONS);
  const [partners, setPartners] = useState(INITIAL_PARTNERS);
  const [requests, setRequests] = useState([]);
  const [reviewed, setReviewed] = useState(false);
  const [selectedId, setSelectedId] = useState(INITIAL_APPLICATIONS[0].id);
  const [notice, setNotice] = useState("");

  const navigation = role === "borrower"
    ? ["overview", "applications", "profile"]
    : role === "lender"
      ? ["overview", "applications", "profile"]
      : ["overview", "partners", "borrowers", "reviews"];
  const selectedApplication =
    applications.find((item) => item.id === selectedId) || applications[0];
  const pendingCount = applications.filter((item) => item.status === "pending").length;
  const pendingPartners = partners.filter((item) => item.status === "pending").length;

  const changeRole = (nextRole) => {
    setRole(nextRole);
    setSection("overview");
    setNotice("");
  };

  const updateApplication = (id, status) => {
    setApplications((items) =>
      items.map((item) => (item.id === id ? { ...item, status } : item)),
    );
    setNotice(copy[status]);
  };

  const requestReview = (id) => {
    setRequests((current) => [...new Set([...current, id])]);
    setNotice(copy.requested);
  };

  const approvePartner = (id) => {
    setPartners((items) =>
      items.map((item) => (item.id === id ? { ...item, status: "approved" } : item)),
    );
    setNotice(copy.approved);
  };

  return (
    <div className="prototype-page">
      <header className="prototype-header">
        <a className="prototype-brand" href="/" aria-label={copy.back}>
          <Logo />
        </a>
        <div className="prototype-header-tools">
          <span className="prototype-demo-badge"><i />{copy.sample}</span>
          <div className="prototype-role-switch" role="group" aria-label={copy.chooseRole}>
            {["borrower", "lender", "admin"].map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={role === item}
                onClick={() => changeRole(item)}
              >
                {copy.roles[item]}
              </button>
            ))}
          </div>
          <a className="prototype-back-link" href="/">
            <span aria-hidden="true">←</span> {copy.back}
          </a>
        </div>
      </header>

      <div className="prototype-layout">
        <aside className="prototype-sidebar">
          <div className="prototype-user">
            <span className="prototype-avatar">{role === "borrower" ? "S" : role === "lender" ? "SF" : "N"}</span>
            <span>
              <strong>
                {role === "borrower" ? "Samira Akter" : role === "lender" ? copy.greetingLender : "Nirvor team"}
              </strong>
              <small>{copy.roles[role]} workspace</small>
            </span>
          </div>
          <nav className="prototype-side-nav" aria-label={copy.roles[role]}>
            {navigation.map((item, index) => (
              <button
                key={item}
                type="button"
                aria-current={section === item ? "page" : undefined}
                onClick={() => {
                  setSection(item);
                  setNotice("");
                }}
              >
                <span className="prototype-nav-icon" aria-hidden="true">
                  {["◫", "↗", "◉", "◇"][index % 4]}
                </span>
                {copy.nav[item]}
                {role === "lender" && item === "applications" && pendingCount > 0 && (
                  <span className="prototype-nav-count">{pendingCount}</span>
                )}
              </button>
            ))}
          </nav>
          <div className="prototype-sidebar-note">
            <span>✦</span>
            <p>{copy.scoreCaption}</p>
          </div>
        </aside>

        <main className="prototype-main">
          <div className="prototype-main-heading">
            <div>
              <p className="prototype-eyebrow">NIRVOR / {copy.roles[role]}</p>
              <h1>{copy.titles[role]}</h1>
              <p>{role === "borrower" ? copy.intro : role === "lender" ? copy.greetingLender : copy.greetingAdmin}</p>
            </div>
            <span className="prototype-date">● {language === "bn" ? "আজকের সারসংক্ষেপ" : "TODAY'S SNAPSHOT"}</span>
          </div>

          <div className="prototype-info-banner" role="note">
            <span aria-hidden="true">i</span>
            <p>{copy.demoNote}</p>
          </div>
          {notice && <p className="prototype-notice" role="status">{notice}</p>}

          {role === "borrower" && section === "overview" && (
            <>
              <div className="prototype-stats">
                <Stat label={copy.score} value="78 / 100" detail={copy.tier} tone="is-featured" />
                <Stat label={copy.nav.applications} value="2" detail={copy.requested} />
                <Stat label={copy.verified} value="✓" detail={language === "bn" ? "নিরাপদ ও যাচাইকৃত" : "Secure and verified"} />
              </div>
              <div className="prototype-content-grid">
                <div className="prototype-main-column">
                  <ProfileSignals copy={copy} />
                  <div className="prototype-panel prototype-next-step">
                    <span className="prototype-next-icon">↗</span>
                    <div>
                      <p className="prototype-eyebrow">{copy.recommended}</p>
                      <h3>{copy.upload}</h3>
                      <p>{copy.uploadNote}</p>
                    </div>
                    <button className="prototype-button is-secondary" type="button" onClick={() => setSection("profile")}>
                      {copy.viewProfile}
                    </button>
                  </div>
                </div>
                <aside className="prototype-panel prototype-consent">
                  <p className="prototype-eyebrow">{copy.consent}</p>
                  <div className="prototype-consent-state">
                    <span className={`prototype-consent-dot ${consent ? "is-on" : ""}`} />
                    <strong>{consent ? copy.active : copy.paused}</strong>
                  </div>
                  <p>{language === "bn" ? "আপনার তথ্য শেয়ার হবে কি না তা আপনি নিয়ন্ত্রণ করেন।" : "You stay in control of how your profile is shared."}</p>
                  <button className="prototype-button is-secondary" type="button" onClick={() => setConsent((value) => !value)}>
                    {consent ? copy.toggleConsent : copy.restoreConsent}
                  </button>
                </aside>
              </div>
            </>
          )}

          {role === "borrower" && section === "applications" && (
            <div className="prototype-panel">
              <div className="prototype-panel-heading">
                <div>
                  <p className="prototype-eyebrow">{copy.nav.applications}</p>
                  <h3>{copy.applicationsTitle}</h3>
                  <p>{copy.applicationsIntro}</p>
                </div>
              </div>
              <div className="prototype-partner-list">
                {copy.orgNames.map((name, index) => {
                  const requested = requests.includes(`org-${index}`);
                  return (
                    <div className="prototype-partner-row" key={name}>
                      <span className="prototype-partner-icon">{name.slice(0, 1)}</span>
                      <span><strong>{name}</strong><small>{copy.partner} · {language === "bn" ? "বাংলাদেশ" : "Bangladesh"}</small></span>
                      <button className={`prototype-button ${requested ? "is-secondary" : ""}`} type="button" onClick={() => requestReview(`org-${index}`)} disabled={requested}>
                        {requested ? copy.requested : copy.apply}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {role === "borrower" && section === "profile" && (
            <div className="prototype-content-grid">
              <div className="prototype-panel">
                <p className="prototype-eyebrow">{copy.nav.profile}</p>
                <h3>Samira Akter</h3>
                <div className="prototype-details">
                  {[
                    [language === "bn" ? "মোবাইল" : "Mobile number", "01••• ••• 248"],
                    [language === "bn" ? "পরিচয় যাচাই" : "Identity status", copy.verified],
                    [language === "bn" ? "প্রোফাইল টিয়ার" : "Profile tier", copy.tier],
                    [language === "bn" ? "রেকর্ডের দৈর্ঘ্য" : "Record length", copy.history],
                  ].map(([label, value]) => <div key={label}><span>{label}</span><strong>{value}</strong></div>)}
                </div>
              </div>
              <ProfileSignals copy={copy} />
            </div>
          )}

          {role === "lender" && section === "overview" && (
            <>
              <div className="prototype-stats">
                <Stat label={copy.nav.applications} value="18" detail={language === "bn" ? "এই মাসে" : "This month"} />
                <Stat label={copy.pending} value={pendingCount} detail={language === "bn" ? "পর্যালোচনা প্রয়োজন" : "Need your review"} tone="is-warm" />
                <Stat label={copy.approved} value="12" detail={language === "bn" ? "সম্পন্ন আবেদন" : "Completed requests"} />
              </div>
              <ApplicationsTable applications={applications} onSelect={(id) => { setSelectedId(id); setSection("profile"); }} copy={copy} language={language} />
            </>
          )}

          {role === "lender" && section === "applications" && (
            <ApplicationsTable applications={applications} onSelect={(id) => { setSelectedId(id); setSection("profile"); }} copy={copy} language={language} />
          )}

          {role === "lender" && section === "profile" && selectedApplication && (
            <div className="prototype-review-grid">
              <div className="prototype-panel">
                <button className="prototype-text-button" type="button" onClick={() => setSection("applications")}>← {copy.nav.applications}</button>
                <div className="prototype-review-header">
                  <span className="prototype-avatar is-large">{selectedApplication.name.slice(0, 1)}</span>
                  <div><p className="prototype-eyebrow">{copy.roles.borrower}</p><h3>{selectedApplication.name}</h3></div>
                  <span className="prototype-score-large">{selectedApplication.score}<small>/100</small></span>
                </div>
                <div className="prototype-amount"><span>{language === "bn" ? "অনুরোধকৃত পরিমাণ" : "Requested amount"}</span><strong>{selectedApplication.amount}</strong></div>
                <div className="prototype-panel-heading"><h3>{copy.reviewDetails}</h3><Status status={selectedApplication.status} copy={copy} /></div>
                <ul className="prototype-factor-list">{copy.factorList.map((factor) => <li key={factor}><span>✓</span>{factor}</li>)}</ul>
              </div>
              <aside className="prototype-panel prototype-decision">
                <p className="prototype-eyebrow">{copy.decision}</p>
                <h3>{copy.scoreCaption}</h3>
                <button className="prototype-button" type="button" onClick={() => updateApplication(selectedApplication.id, "accepted")}>{copy.accept}</button>
                <button className="prototype-button is-secondary" type="button" onClick={() => updateApplication(selectedApplication.id, "declined")}>{copy.decline}</button>
                <p>{copy.demoNote}</p>
              </aside>
            </div>
          )}

          {role === "admin" && section === "overview" && (
            <>
              <div className="prototype-stats">
                <Stat label={copy.organizations} value={partners.length} detail={copy.partner} />
                <Stat label={copy.awaiting} value={pendingPartners} detail={language === "bn" ? "অ্যাকশন প্রয়োজন" : "Action needed"} tone="is-warm" />
                <Stat label={copy.borrowers} value="1,284" detail={language === "bn" ? "যাচাইকৃত প্রোফাইল" : "Verified profiles"} />
              </div>
              <div className="prototype-content-grid">
                <PartnerList partners={partners} onApprove={approvePartner} copy={copy} />
                <div className="prototype-panel prototype-review-card">
                  <p className="prototype-eyebrow">{copy.reviews}</p>
                  <h3>{copy.people[1]}</h3>
                  <p>{language === "bn" ? "একটি লেনদেনের ধরন যাচাইয়ের অপেক্ষায় আছে।" : "A transaction pattern is waiting for a second look."}</p>
                  <Status status={reviewed ? "cleared" : "pending"} copy={copy} />
                  <button className="prototype-button is-secondary" type="button" onClick={() => { setReviewed(true); setNotice(copy.reviewed); }}>
                    {reviewed ? copy.cleared : copy.review}
                  </button>
                </div>
              </div>
            </>
          )}

          {role === "admin" && section === "partners" && (
            <PartnerList partners={partners} onApprove={approvePartner} copy={copy} />
          )}

          {role === "admin" && section === "borrowers" && (
            <div className="prototype-panel">
              <div className="prototype-panel-heading"><div><p className="prototype-eyebrow">{copy.nav.borrowers}</p><h3>{copy.borrowers}</h3></div><span className="prototype-count">1,284 accounts</span></div>
              <div className="prototype-partner-list">
                {copy.people.map((name, index) => <div className="prototype-partner-row" key={name}><span className="prototype-partner-icon">{name.slice(0, 1)}</span><span><strong>{name}</strong><small>01••• ••• {["248", "914", "603"][index]} · {copy.verified}</small></span><Status status="approved" copy={copy} /></div>)}
              </div>
            </div>
          )}

          {role === "admin" && section === "reviews" && (
            <div className="prototype-panel prototype-review-card">
              <p className="prototype-eyebrow">{copy.reviews}</p>
              <h3>{copy.people[1]}</h3>
              <p>{language === "bn" ? "একটি লেনদেনের ধরন যাচাইয়ের অপেক্ষায় আছে।" : "A transaction pattern is waiting for a second look."}</p>
              <Status status={reviewed ? "cleared" : "pending"} copy={copy} />
              <button className="prototype-button" type="button" onClick={() => { setReviewed(true); setNotice(copy.reviewed); }}>
                {reviewed ? copy.cleared : copy.clear}
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

function PartnerList({ partners, onApprove, copy }) {
  return (
    <div className="prototype-panel">
      <div className="prototype-panel-heading">
        <div><p className="prototype-eyebrow">{copy.organizations}</p><h3>{copy.partner}</h3></div>
        <span className="prototype-count">{partners.length} organisations</span>
      </div>
      <div className="prototype-partner-list">
        {partners.map((partner) => (
          <div className="prototype-partner-row" key={partner.id}>
            <span className="prototype-partner-icon">{partner.name.slice(0, 1)}</span>
            <span><strong>{partner.name}</strong><small>{copy.approval}: {partner.status === "approved" ? copy.approved : copy.awaiting}</small></span>
            {partner.status === "approved" ? (
              <Status status="approved" copy={copy} />
            ) : (
              <button className="prototype-button is-small" type="button" onClick={() => onApprove(partner.id)}>{copy.approve}</button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
