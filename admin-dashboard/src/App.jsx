import { useState, useMemo } from 'react';
import summary from '../../scraper/output/scraping-summary.json';
import nwcUniversities from '../../scraper/output/newwindow-universities.json';
import portalUniversities from '../../scraper/output/universities.json';
import fees from '../../scraper/output/fees.json';
import failedUrls from '../../scraper/output/failed-urls.json';

function downloadJson(name, data) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = name;
  a.click();
  URL.revokeObjectURL(a.href);
}

export default function App() {
  const [tab, setTab] = useState('portal');
  const [feeCat, setFeeCat] = useState('all');

  const filteredFees = useMemo(() => {
    if (feeCat === 'all') return fees;
    return fees.filter((f) => f.student_category === feeCat);
  }, [feeCat]);

  return (
    <div>
      <header className="hdr">
        <div className="hdr-brand">
          <img src="/dedaphub-logo.jpg" alt="DedaHub" />
          <div>
            <h1 style={{ fontSize: 18, color: '#fff' }}>DedaHub Audit &amp; Scraping Dashboard</h1>
            <small style={{ color: '#D4DAE9' }}>React + Vite Utility &bull; Ref: newwindowconsultancy.com</small>
          </div>
        </div>
        <button className="btn-export" onClick={() => downloadJson('dedaphub-fees-export.json', filteredFees)}>
          Export Current Fees JSON
        </button>
      </header>

      <main className="wrap">
        <section className="grid">
          <div className="kpi"><span>URLs Discovered</span><strong>{summary.crawl_stats.urls_discovered}</strong></div>
          <div className="kpi"><span>Pages Crawled (200 OK)</span><strong>{summary.crawl_stats.successful_pages}</strong></div>
          <div className="kpi"><span>Failed URLs (404/Err)</span><strong>{summary.crawl_stats.failed_pages}</strong></div>
          <div className="kpi"><span>NWC Universities Parsed</span><strong>{summary.crawl_stats.nwc_unique_universities}</strong></div>
          <div className="kpi"><span>Portal Universities</span><strong>{portalUniversities.length}</strong></div>
          <div className="kpi"><span>Fee Records (Intl/MY)</span><strong>{fees.length}</strong></div>
        </section>

        <div className="tabs">
          <button className={`tab ${tab === 'portal' ? 'active' : ''}`} onClick={() => setTab('portal')}>Portal Universities ({portalUniversities.length})</button>
          <button className={`tab ${tab === 'fees' ? 'active' : ''}`} onClick={() => setTab('fees')}>Tuition Fees ({fees.length})</button>
          <button className={`tab ${tab === 'nwc' ? 'active' : ''}`} onClick={() => setTab('nwc')}>Scraped NWC TablePress ({nwcUniversities.length})</button>
          <button className={`tab ${tab === 'failed' ? 'active' : ''}`} onClick={() => setTab('failed')}>Failed URLs ({failedUrls.length})</button>
        </div>

        <section className="panel">
          {tab === 'portal' && (
            <table>
              <thead>
                <tr><th>Name</th><th>Type</th><th>City / State</th><th>Established</th><th>Status</th><th>Official Fee URL</th></tr>
              </thead>
              <tbody>
                {portalUniversities.map((u) => (
                  <tr key={u.slug}>
                    <td><strong>{u.name}</strong></td>
                    <td><span className="badge">{u.university_type.replace('_', ' ')}</span></td>
                    <td>{u.city}, {u.state}</td>
                    <td>{u.established_year}</td>
                    <td><span className="badge badge-gold">{u.verification_status}</span></td>
                    <td><a href={u.official_fee_url} target="_blank" rel="noreferrer">{u.official_fee_url}</a></td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {tab === 'fees' && (
            <>
              <div style={{ marginBottom: 12, display: 'flex', gap: 8 }}>
                {['all', 'international', 'malaysian'].map((c) => (
                  <button key={c} className={`tab ${feeCat === c ? 'active' : ''}`} onClick={() => setFeeCat(c)}>
                    {c.toUpperCase()}
                  </button>
                ))}
              </div>
              <table>
                <thead>
                  <tr><th>University</th><th>Level</th><th>Programme</th><th>Category</th><th>Range</th><th>Period</th><th>SST</th></tr>
                </thead>
                <tbody>
                  {filteredFees.map((f, idx) => (
                    <tr key={idx}>
                      <td><strong>{f.university_name}</strong></td>
                      <td style={{ textTransform: 'capitalize' }}>{f.study_level}</td>
                      <td>{f.programme_name}</td>
                      <td><span className="badge">{f.student_category}</span></td>
                      <td>{f.currency} {Number(f.tuition_fee_min).toLocaleString()} – {Number(f.tuition_fee_max).toLocaleString()}</td>
                      <td>{f.fee_period.replace('_', ' ')}</td>
                      <td>{f.sst_applicable ? '+6% SST' : 'No'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </>
          )}

          {tab === 'nwc' && (
            <table>
              <thead>
                <tr><th>Name</th><th>Tier / Category</th><th>Extracted Fee / Notes</th><th>Source Table</th></tr>
              </thead>
              <tbody>
                {nwcUniversities.map((u, idx) => (
                  <tr key={idx}>
                    <td><strong>{u.name}</strong></td>
                    <td><span className="badge">{u.category}</span></td>
                    <td>{u.price !== 'N/A' ? u.price : u.description}</td>
                    <td>{u.source_table || 'TablePress'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {tab === 'failed' && (
            <table>
              <thead>
                <tr><th>URL</th><th>Status</th><th>Reason</th><th>Recorded At</th></tr>
              </thead>
              <tbody>
                {failedUrls.map((f, idx) => (
                  <tr key={idx}>
                    <td><code>{f.url}</code></td>
                    <td><span className="badge badge-gold">{f.status_code}</span></td>
                    <td>{f.reason}</td>
                    <td>{f.recorded_at}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>
      </main>
    </div>
  );
}
