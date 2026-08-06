import React, { useState, useEffect, useRef, useCallback } from 'react';
import './App.css';
import { TN_DATA, ALL_CITIES, USERS, generateBins, generateNotifications } from './data';

// ─── Helpers ─────────────────────────────────────────────────────
const fillColor  = f => f >= 80 ? '#ef4444' : f >= 50 ? '#f59e0b' : '#22c55e';
const statusBg   = s => s === 'FULL' ? '#fef2f2' : s === 'HALF' ? '#fffbeb' : '#f0fdf4';
const statusText = s => s === 'FULL' ? '#dc2626' : s === 'HALF' ? '#d97706' : '#16a34a';

function FillBar({ pct }) {
  return (
    <div className="fill-bar-wrap">
      <div className="fill-bar-inner"
        style={{ width: `${pct}%`, background: fillColor(pct) }} />
    </div>
  );
}

// ─── SPLASH ──────────────────────────────────────────────────────
function Splash() {
  return (
    <div style={{
      minHeight:'100vh',
      background:'linear-gradient(135deg,#0f4c2a 0%,#1a7a42 50%,#0d3a20 100%)',
      display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center',
      fontFamily:"'Inter',sans-serif"
    }}>
      <div style={{ animation:'pulse 2s infinite', fontSize:80, marginBottom:20 }}>♻️</div>
      <div style={{ color:'#fff', fontSize:32, fontWeight:800, letterSpacing:2, textAlign:'center', animation:'fadeIn 0.7s ease both 0.2s', opacity:0 }}>
        SMART WASTE
      </div>
      <div style={{ color:'#86efac', fontSize:20, letterSpacing:4, animation:'fadeIn 0.7s ease both 0.4s', opacity:0 }}>
        COLLECTION SYSTEM
      </div>
      <div style={{ color:'#bbf7d0', fontSize:12, marginTop:6, letterSpacing:2, animation:'fadeIn 0.7s ease both 0.6s', opacity:0 }}>
        TAMIL NADU MUNICIPAL CORPORATION
      </div>
      <div className="spinner" style={{ marginTop:48 }} />
    </div>
  );
}

// ─── LOGIN ───────────────────────────────────────────────────────
function Login({ onLogin }) {
  const [loginType, setLoginType] = useState(null);
  const [form, setForm]           = useState({ username:'', password:'' });
  const [err, setErr]             = useState('');
  const [showPwd, setShowPwd]     = useState(false);

  function handleLogin() {
    const u = USERS[form.username.trim()];
    if (!u || u.password !== form.password) { setErr('Invalid username or password'); return; }
    if (loginType === 'admin' && u.role !== 'admin') { setErr('This is not an admin account'); return; }
    if (loginType === 'user'  && u.role !== 'user')  { setErr('This is not a user account');  return; }
    onLogin({ ...u, username: form.username.trim() });
  }

  return (
    <div style={{
      minHeight:'100vh',
      background:'linear-gradient(160deg,#052e16 0%,#14532d 40%,#166534 100%)',
      display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center',
      padding:16, fontFamily:"'Inter',sans-serif"
    }}>
      <div style={{
        background:'rgba(255,255,255,0.05)', backdropFilter:'blur(20px)',
        border:'1px solid rgba(255,255,255,0.12)', borderRadius:24,
        padding:40, width:'100%', maxWidth:440, animation:'fadeIn 0.5s ease'
      }}>
        {/* Logo */}
        <div style={{ textAlign:'center', marginBottom:28 }}>
          <div style={{ fontSize:52 }}>♻️</div>
          <div style={{ color:'#fff', fontSize:20, fontWeight:700, marginTop:8 }}>Smart Waste System</div>
          <div style={{ color:'#86efac', fontSize:11, letterSpacing:3, marginTop:3 }}>TAMIL NADU</div>
        </div>

        {!loginType ? (
          <>
            <p style={{ color:'#d1fae5', textAlign:'center', marginBottom:20, fontSize:14 }}>Select Login Type</p>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:14 }}>
              {[
                { type:'user',  icon:'👤', label:'User Login',  sub:'Resident / Citizen' },
                { type:'admin', icon:'🛡️', label:'Admin Login', sub:'Municipal Officer'  },
              ].map(({ type, icon, label, sub }) => (
                <button key={type} onClick={() => setLoginType(type)} style={{
                  background:'rgba(255,255,255,0.07)', border:'2px solid rgba(134,239,172,0.25)',
                  borderRadius:14, padding:'22px 12px', cursor:'pointer', textAlign:'center',
                  transition:'all 0.2s'
                }}
                  onMouseEnter={e => e.currentTarget.style.borderColor='rgba(134,239,172,0.7)'}
                  onMouseLeave={e => e.currentTarget.style.borderColor='rgba(134,239,172,0.25)'}
                >
                  <div style={{ fontSize:32 }}>{icon}</div>
                  <div style={{ color:'#fff', fontWeight:700, fontSize:13, marginTop:6 }}>{label}</div>
                  <div style={{ color:'#86efac', fontSize:11, marginTop:3 }}>{sub}</div>
                </button>
              ))}
            </div>
            <div style={{ color:'#4b7a5a', fontSize:11, textAlign:'center', marginTop:22, lineHeight:1.7 }}>
              Demo credentials:<br />
              admin / admin123 &nbsp;·&nbsp; user1 / user123 &nbsp;·&nbsp; user2 / user123
            </div>
          </>
        ) : (
          <>
            <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:22 }}>
              <button onClick={() => { setLoginType(null); setErr(''); }}
                style={{ background:'none', border:'none', color:'#86efac', cursor:'pointer', fontSize:22, lineHeight:1 }}>
                ←
              </button>
              <span style={{ color:'#fff', fontWeight:700, fontSize:15 }}>
                {loginType === 'admin' ? '🛡️ Admin Login' : '👤 User Login'}
              </span>
            </div>

            {/* Username */}
            <div style={{ marginBottom:14 }}>
              <label style={{ color:'#86efac', fontSize:11, letterSpacing:1, display:'block', marginBottom:6, fontWeight:600 }}>USERNAME</label>
              <input className="inp" type="text" placeholder="Enter username"
                value={form.username} onChange={e => setForm(p => ({ ...p, username: e.target.value }))}
                onKeyDown={e => e.key === 'Enter' && handleLogin()} />
            </div>

            {/* Password */}
            <div style={{ marginBottom:16 }}>
              <label style={{ color:'#86efac', fontSize:11, letterSpacing:1, display:'block', marginBottom:6, fontWeight:600 }}>PASSWORD</label>
              <div style={{ position:'relative' }}>
                <input className="inp" type={showPwd ? 'text' : 'password'} placeholder="Enter password"
                  value={form.password} onChange={e => setForm(p => ({ ...p, password: e.target.value }))}
                  onKeyDown={e => e.key === 'Enter' && handleLogin()} style={{ paddingRight:42 }} />
                <button onClick={() => setShowPwd(p => !p)} style={{
                  position:'absolute', right:12, top:'50%', transform:'translateY(-50%)',
                  background:'none', border:'none', color:'#86efac', cursor:'pointer', fontSize:16
                }}>
                  {showPwd ? '🙈' : '👁️'}
                </button>
              </div>
            </div>

            {err && (
              <div style={{ color:'#fca5a5', fontSize:13, marginBottom:12, background:'rgba(239,68,68,0.12)', padding:'9px 12px', borderRadius:8 }}>
                ❌ {err}
              </div>
            )}

            <button className="btn-primary" onClick={handleLogin} style={{ width:'100%', marginTop:4 }}>
              LOGIN →
            </button>
          </>
        )}
      </div>
    </div>
  );
}

// ─── MAIN APP ────────────────────────────────────────────────────
export default function App() {
  const [screen, setScreen]       = useState('splash');
  const [user, setUser]           = useState(null);
  const [tab, setTab]             = useState('dashboard');
  const [bins, setBins]           = useState(() => generateBins());
  const [notifications, setNots]  = useState([]);
  const [unread, setUnread]       = useState(0);
  const [selectedCity, setCity]   = useState('Chennai');
  const [selectedStreet, setStr]  = useState('');
  const [searchQ, setSearch]      = useState('');
  const [liveMode, setLive]       = useState(false);
  const [schedModal, setModal]    = useState(null);
  const [schedForm, setSchedForm] = useState({ time:'', interval:15, collector:'' });
  const [toast, setToast]         = useState(null);
  const liveRef = useRef(null);

  // Splash timer
  useEffect(() => { setTimeout(() => setScreen('login'), 2400); }, []);

  // Live simulation
  useEffect(() => {
    if (liveMode) {
      liveRef.current = setInterval(() => {
        setBins(prev => prev.map(b => {
          const newFill = Math.max(0, Math.min(100, b.fill + Math.floor(Math.random() * 6 - 2)));
          return { ...b, fill: newFill, status: newFill>=80?'FULL':newFill>=50?'HALF':'EMPTY', lastUpdated: new Date().toISOString() };
        }));
      }, 3000);
    } else {
      clearInterval(liveRef.current);
    }
    return () => clearInterval(liveRef.current);
  }, [liveMode]);

  // Notifications
  useEffect(() => {
    if (!user) return;
    let n = [];
    if (user.role === 'user') {
      n = generateNotifications(bins, user.city, user.street);
    } else {
      n = bins.filter(b => b.fill >= 80).map(b => ({
        id: b.id, type:'alert',
        message:`${b.city} / ${b.street} — Bin ${b.id} is FULL (${b.fill}%)`,
        time:'Now', read:false
      }));
    }
    setNots(n.slice(0,10));
    setUnread(n.filter(x => !x.read).length);
  }, [user, bins]);

  const showToast = useCallback((msg, type='success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  }, []);

  function handleLogin(u) {
    setUser(u); setScreen('app');
    setTab('dashboard');
    if (u.role === 'user') { setCity(u.city); setStr(u.street); }
  }

  function handleLogout() {
    setUser(null); setScreen('login'); setLive(false);
  }

  function saveSchedule() {
    if (!schedForm.time) { showToast('Please enter a time','error'); return; }
    setBins(prev => prev.map(b => b.id === schedModal.id
      ? { ...b, scheduleTime: schedForm.time, interval: schedForm.interval, collectorName: schedForm.collector || b.collectorName }
      : b
    ));
    showToast(`Schedule updated for ${schedModal.street}!`);
    setModal(null);
  }

  // Filtered bins
  const filteredBins = bins.filter(b => {
    if (user?.role === 'user') return b.city === user.city && b.street === user.street;
    const cm = !selectedCity   || b.city   === selectedCity;
    const sm = !selectedStreet || b.street === selectedStreet;
    const qm = !searchQ || b.id.includes(searchQ.toUpperCase()) || b.street.toLowerCase().includes(searchQ.toLowerCase()) || b.city.toLowerCase().includes(searchQ.toLowerCase());
    return cm && sm && qm;
  });

  const stats = {
    total: filteredBins.length,
    full:  filteredBins.filter(b => b.status === 'FULL').length,
    half:  filteredBins.filter(b => b.status === 'HALF').length,
    empty: filteredBins.filter(b => b.status === 'EMPTY').length,
    avg:   filteredBins.length ? Math.round(filteredBins.reduce((s,b) => s+b.fill,0)/filteredBins.length) : 0,
  };

  // ── Renders ────────────────────────────────────────────────────
  if (screen === 'splash') return <Splash />;
  if (screen === 'login')  return <Login onLogin={handleLogin} />;

  const isAdmin = user?.role === 'admin';

  const navItems = isAdmin
    ? [{ id:'dashboard',icon:'📊',label:'Dashboard'},{ id:'bins',icon:'🗑️',label:'All Bins'},
       { id:'schedule',icon:'⏰',label:'Schedule'},{ id:'map',icon:'🗺️',label:'City Map'},
       { id:'alerts',icon:'🔔',label:'Alerts'},{ id:'reports',icon:'📈',label:'Reports'}]
    : [{ id:'dashboard',icon:'📊',label:'My Area'},{ id:'schedule',icon:'⏰',label:'Schedule'},
       { id:'alerts',icon:'🔔',label:'Alerts'},{ id:'profile',icon:'👤',label:'Profile'}];

  return (
    <div style={{ minHeight:'100vh', background:'#f0fdf4', fontFamily:"'Inter',sans-serif", display:'flex', flexDirection:'column' }}>

      {/* ── HEADER ── */}
      <header style={{
        background:'linear-gradient(135deg,#14532d,#166534)',
        padding:'0 20px', height:60, display:'flex', alignItems:'center',
        justifyContent:'space-between', boxShadow:'0 2px 12px rgba(0,0,0,0.2)',
        position:'sticky', top:0, zIndex:100, flexShrink:0
      }}>
        <div style={{ display:'flex', alignItems:'center', gap:10 }}>
          <span style={{ fontSize:26 }}>♻️</span>
          <div>
            <div style={{ color:'#fff', fontWeight:700, fontSize:15, lineHeight:1.2 }}>Smart Waste System</div>
            <div style={{ color:'#86efac', fontSize:9.5, letterSpacing:2 }}>TAMIL NADU MUNICIPAL CORPORATION</div>
          </div>
        </div>

        <div style={{ display:'flex', alignItems:'center', gap:12 }}>
          {isAdmin && (
            <button onClick={() => setLive(p => !p)} style={{
              background: liveMode ? '#16a34a' : 'rgba(255,255,255,0.12)',
              border:'none', borderRadius:20, padding:'5px 14px',
              color:'#fff', fontSize:11, cursor:'pointer', fontWeight:700, display:'flex', alignItems:'center', gap:5
            }}>
              {liveMode && <span className="live-dot" />}
              {liveMode ? 'LIVE ON' : 'LIVE OFF'}
            </button>
          )}

          <div style={{ position:'relative', cursor:'pointer' }} onClick={() => setTab('alerts')}>
            <span style={{ fontSize:20 }}>🔔</span>
            {unread > 0 && (
              <span style={{
                position:'absolute', top:-5, right:-5,
                background:'#ef4444', color:'#fff', fontSize:9, fontWeight:700,
                borderRadius:'50%', width:16, height:16, display:'flex', alignItems:'center', justifyContent:'center'
              }}>{unread > 9 ? '9+' : unread}</span>
            )}
          </div>

          <div style={{
            display:'flex', alignItems:'center', gap:8,
            background:'rgba(255,255,255,0.10)', borderRadius:20, padding:'5px 12px'
          }}>
            <span style={{ fontSize:16 }}>{isAdmin ? '🛡️' : '👤'}</span>
            <div>
              <div style={{ color:'#fff', fontSize:12, fontWeight:600 }}>{user.name}</div>
              <div style={{ color:'#86efac', fontSize:10 }}>{isAdmin ? 'Admin' : user.city}</div>
            </div>
          </div>

          <button onClick={handleLogout} style={{
            background:'rgba(239,68,68,0.18)', border:'1px solid rgba(239,68,68,0.35)',
            borderRadius:8, padding:'6px 12px', color:'#fca5a5', fontSize:12, cursor:'pointer', fontWeight:500
          }}>Logout</button>
        </div>
      </header>

      <div style={{ display:'flex', flex:1, overflow:'hidden' }}>
        {/* ── SIDEBAR ── */}
        <nav style={{
          width:185, background:'#fff', borderRight:'1px solid #dcfce7',
          padding:'16px 8px', display:'flex', flexDirection:'column', gap:3,
          flexShrink:0, overflowY:'auto'
        }}>
          {navItems.map(item => (
            <button key={item.id} className="nav-item" onClick={() => setTab(item.id)} style={{
              display:'flex', alignItems:'center', gap:10,
              padding:'10px 12px', border:'none', borderRadius:10,
              cursor:'pointer', textAlign:'left', fontSize:13,
              fontFamily:"'Inter',sans-serif", fontWeight: tab===item.id ? 600 : 400,
              background: tab===item.id ? 'linear-gradient(135deg,#dcfce7,#bbf7d0)' : 'transparent',
              color: tab===item.id ? '#15803d' : '#374151'
            }}>
              <span style={{ fontSize:16 }}>{item.icon}</span>
              {item.label}
              {item.id==='alerts' && unread>0 && (
                <span style={{ marginLeft:'auto', background:'#ef4444', color:'#fff', fontSize:9, borderRadius:10, padding:'2px 6px' }}>{unread}</span>
              )}
            </button>
          ))}

          <div style={{ flex:1 }} />
          <div style={{ background:'#f0fdf4', borderRadius:12, padding:12, textAlign:'center', fontSize:11 }}>
            <div style={{ fontSize:22, marginBottom:3 }}>🌱</div>
            <div style={{ fontWeight:700, color:'#166534' }}>Eco Score</div>
            <div style={{ fontSize:22, fontWeight:800, color:'#16a34a' }}>87</div>
            <div style={{ color:'#6b7280', fontSize:10 }}>This Week</div>
          </div>
        </nav>

        {/* ── CONTENT ── */}
        <main style={{ flex:1, padding:24, overflowY:'auto' }}>

          {/* ════ DASHBOARD ════ */}
          {tab === 'dashboard' && (
            <div className="fade-in">
              <div style={{ marginBottom:20 }}>
                <h2 style={{ margin:0, color:'#14532d', fontSize:20, fontWeight:700 }}>
                  {isAdmin ? '📊 Admin Dashboard' : `📊 ${user.street} — Live Status`}
                </h2>
                <p style={{ margin:'3px 0 0', color:'#6b7280', fontSize:12 }}>
                  {isAdmin ? 'Tamil Nadu — All Districts Overview' : `${user.city}, Tamil Nadu`}
                </p>
              </div>

              {/* Stat cards */}
              <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(140px,1fr))', gap:14, marginBottom:20 }}>
                {[
                  { label:'Total Bins', value:stats.total, icon:'🗑️', color:'#166534', bg:'#dcfce7' },
                  { label:'Full (Alert)', value:stats.full,  icon:'🔴', color:'#dc2626', bg:'#fef2f2' },
                  { label:'Half Full',  value:stats.half,  icon:'🟡', color:'#d97706', bg:'#fffbeb' },
                  { label:'Empty/OK',   value:stats.empty, icon:'🟢', color:'#16a34a', bg:'#f0fdf4' },
                  { label:'Avg Fill %', value:`${stats.avg}%`, icon:'📊', color:'#1d4ed8', bg:'#eff6ff' },
                ].map(s => (
                  <div key={s.label} className="bin-card" style={{
                    background:s.bg, borderRadius:14, padding:'16px 14px',
                    border:`1px solid ${s.color}22`, boxShadow:'0 2px 8px rgba(0,0,0,0.06)'
                  }}>
                    <div style={{ fontSize:26 }}>{s.icon}</div>
                    <div style={{ fontSize:26, fontWeight:800, color:s.color, marginTop:4 }}>{s.value}</div>
                    <div style={{ fontSize:11, color:'#6b7280', marginTop:2 }}>{s.label}</div>
                  </div>
                ))}
              </div>

              {/* Admin filters */}
              {isAdmin && (
                <div style={{ background:'#fff', borderRadius:14, padding:14, marginBottom:18, display:'flex', gap:10, flexWrap:'wrap', boxShadow:'0 2px 8px rgba(0,0,0,0.05)' }}>
                  <select className="inp-light" style={{ flex:'0 0 auto', width:160 }}
                    value={selectedCity} onChange={e => { setCity(e.target.value); setStr(''); }}>
                    <option value="">All Cities</option>
                    {ALL_CITIES.map(c => <option key={c}>{c}</option>)}
                  </select>
                  <select className="inp-light" style={{ flex:'0 0 auto', width:170 }}
                    value={selectedStreet} onChange={e => setStr(e.target.value)}>
                    <option value="">All Streets</option>
                    {(TN_DATA[selectedCity] || []).map(s => <option key={s}>{s}</option>)}
                  </select>
                  <input className="inp-light" style={{ flex:1, minWidth:180 }}
                    placeholder="🔍 Search bin ID, street or city..."
                    value={searchQ} onChange={e => setSearch(e.target.value)} />
                </div>
              )}

              {/* Bin grid */}
              <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(270px,1fr))', gap:14 }}>
                {filteredBins.slice(0,12).map(bin => (
                  <div key={bin.id} className="bin-card" style={{
                    background:'#fff', borderRadius:14, padding:16,
                    boxShadow:'0 2px 8px rgba(0,0,0,0.07)',
                    border:`2px solid ${bin.status==='FULL'?'#fca5a5':bin.status==='HALF'?'#fcd34d':'#bbf7d0'}`
                  }}>
                    <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:10 }}>
                      <div>
                        <div style={{ fontWeight:700, color:'#14532d', fontSize:13 }}>{bin.id}</div>
                        <div style={{ color:'#6b7280', fontSize:11, marginTop:1 }}>{bin.street}, {bin.city}</div>
                      </div>
                      <span className={`badge badge-${bin.status.toLowerCase()}`}>{bin.status}</span>
                    </div>

                    <div style={{ marginBottom:10 }}>
                      <div style={{ display:'flex', justifyContent:'space-between', fontSize:11, color:'#6b7280', marginBottom:4 }}>
                        <span>Fill Level</span>
                        <span style={{ fontWeight:700, color:fillColor(bin.fill) }}>{bin.fill}%</span>
                      </div>
                      <FillBar pct={bin.fill} />
                    </div>

                    <div style={{ display:'flex', justifyContent:'space-between', fontSize:11, color:'#6b7280' }}>
                      <span>⏰ {bin.scheduleTime}</span>
                      <span>🚛 {bin.collectorName}</span>
                    </div>

                    {isAdmin && (
                      <button onClick={() => { setModal(bin); setSchedForm({ time:bin.scheduleTime, interval:bin.interval, collector:bin.collectorName }); }}
                        style={{ marginTop:10, width:'100%', padding:'7px', background:'#dcfce7', border:'none', borderRadius:8, color:'#15803d', fontSize:12, cursor:'pointer', fontWeight:600 }}>
                        ✏️ Edit Schedule
                      </button>
                    )}

                    {!isAdmin && bin.status === 'FULL' && (
                      <div style={{ marginTop:10, background:'#fef2f2', border:'1px solid #fca5a5', borderRadius:8, padding:'8px 10px', fontSize:11, color:'#dc2626' }}>
                        ⚠️ Bin is FULL — Collection dispatched. Use next nearest bin.
                      </div>
                    )}
                  </div>
                ))}
                {filteredBins.length === 0 && (
                  <div style={{ gridColumn:'1/-1', textAlign:'center', color:'#6b7280', padding:48, fontSize:15 }}>
                    No bins found matching filters
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ════ ALL BINS TABLE ════ */}
          {tab === 'bins' && isAdmin && (
            <div className="fade-in">
              <h2 style={{ color:'#14532d', marginBottom:16, fontSize:20, fontWeight:700 }}>
                🗑️ All Bins — {filteredBins.length} records
              </h2>
              <div style={{ background:'#fff', borderRadius:14, overflow:'hidden', boxShadow:'0 2px 8px rgba(0,0,0,0.07)' }}>
                <div style={{ overflowX:'auto' }}>
                  <table className="data-table">
                    <thead>
                      <tr>
                        {['Bin ID','City','Street','Fill %','Status','Schedule','Collector','Action'].map(h => (
                          <th key={h}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {filteredBins.map(bin => (
                        <tr key={bin.id}>
                          <td style={{ fontWeight:700, color:'#14532d' }}>{bin.id}</td>
                          <td>{bin.city}</td>
                          <td>{bin.street}</td>
                          <td>
                            <div style={{ display:'flex', alignItems:'center', gap:8, minWidth:90 }}>
                              <div style={{ flex:1 }}><FillBar pct={bin.fill} /></div>
                              <span style={{ color:fillColor(bin.fill), fontWeight:700, fontSize:12, minWidth:32 }}>{bin.fill}%</span>
                            </div>
                          </td>
                          <td><span className={`badge badge-${bin.status.toLowerCase()}`}>{bin.status}</span></td>
                          <td>{bin.scheduleTime}</td>
                          <td>{bin.collectorName}</td>
                          <td>
                            <button onClick={() => { setModal(bin); setSchedForm({ time:bin.scheduleTime, interval:bin.interval, collector:bin.collectorName }); }}
                              style={{ background:'#dcfce7', border:'none', borderRadius:6, padding:'5px 10px', color:'#15803d', fontSize:11, cursor:'pointer', fontWeight:600 }}>
                              Edit
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ════ SCHEDULE ════ */}
          {tab === 'schedule' && (
            <div className="fade-in">
              <h2 style={{ color:'#14532d', marginBottom:6, fontSize:20, fontWeight:700 }}>⏰ Collection Schedule</h2>
              <p style={{ color:'#6b7280', fontSize:12, marginBottom:18 }}>
                15-minute pickup interval per street. Residents notified automatically before each pickup.
              </p>

              {isAdmin && (
                <div style={{ background:'#fff', borderRadius:14, padding:12, marginBottom:16, display:'flex', gap:10, flexWrap:'wrap', boxShadow:'0 2px 8px rgba(0,0,0,0.05)' }}>
                  <select className="inp-light" style={{ width:160 }} value={selectedCity} onChange={e => { setCity(e.target.value); setStr(''); }}>
                    {ALL_CITIES.map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
              )}

              <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
                {filteredBins.slice(0, isAdmin?30:5).map(bin => (
                  <div key={bin.id} style={{
                    background:'#fff', borderRadius:12, padding:'14px 18px',
                    boxShadow:'0 2px 8px rgba(0,0,0,0.06)', display:'flex', alignItems:'center', gap:14, flexWrap:'wrap'
                  }}>
                    <div style={{ background:'#dcfce7', borderRadius:10, padding:'8px 12px', textAlign:'center', minWidth:68 }}>
                      <div style={{ fontWeight:800, color:'#14532d', fontSize:16, lineHeight:1 }}>{bin.scheduleTime.split(' ')[0]}</div>
                      <div style={{ color:'#16a34a', fontSize:10, marginTop:2 }}>{bin.scheduleTime.split(' ')[1]}</div>
                    </div>
                    <div style={{ flex:1, minWidth:180 }}>
                      <div style={{ fontWeight:700, color:'#14532d', fontSize:14 }}>{bin.street}</div>
                      <div style={{ color:'#6b7280', fontSize:11, marginTop:1 }}>{bin.city} — {bin.id}</div>
                      <div style={{ color:'#6b7280', fontSize:11, marginTop:2 }}>
                        🔄 Every {bin.interval} min &nbsp;·&nbsp; 🚛 {bin.collectorName} &nbsp;·&nbsp; 📞 {bin.collectorPhone}
                      </div>
                    </div>
                    <span className={`badge badge-${bin.status.toLowerCase()}`}>{bin.status}</span>
                    {isAdmin && (
                      <button onClick={() => { setModal(bin); setSchedForm({ time:bin.scheduleTime, interval:bin.interval, collector:bin.collectorName }); }}
                        className="btn-primary" style={{ padding:'7px 16px', fontSize:12 }}>
                        Edit
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ════ CITY MAP ════ */}
          {tab === 'map' && isAdmin && (
            <div className="fade-in">
              <h2 style={{ color:'#14532d', marginBottom:6, fontSize:20, fontWeight:700 }}>🗺️ Tamil Nadu — City Overview</h2>
              <p style={{ color:'#6b7280', fontSize:12, marginBottom:18 }}>Click a city to filter the dashboard</p>
              <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(230px,1fr))', gap:14 }}>
                {ALL_CITIES.map(city => {
                  const cb = bins.filter(b => b.city === city);
                  const full = cb.filter(b => b.status === 'FULL').length;
                  const avg  = Math.round(cb.reduce((s,b) => s+b.fill,0) / cb.length);
                  return (
                    <div key={city} className="bin-card" onClick={() => { setCity(city); setTab('dashboard'); }}
                      style={{
                        background:'#fff', borderRadius:14, padding:16, cursor:'pointer',
                        boxShadow:'0 2px 8px rgba(0,0,0,0.07)',
                        border:`2px solid ${full>2?'#fca5a5':'#bbf7d0'}`
                      }}>
                      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:10 }}>
                        <div style={{ fontWeight:700, color:'#14532d', fontSize:14 }}>📍 {city}</div>
                        {full>0 && <span style={{ background:'#fef2f2', color:'#dc2626', fontSize:10, fontWeight:700, padding:'2px 8px', borderRadius:20 }}>{full} FULL</span>}
                      </div>
                      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:4, fontSize:12, marginBottom:10 }}>
                        {[['Bins',cb.length],['Streets',TN_DATA[city].length],['Avg Fill',`${avg}%`],['Alerts',full]].map(([k,v]) => (
                          <div key={k}>
                            <span style={{ color:'#6b7280' }}>{k}: </span>
                            <span style={{ fontWeight:700, color: k==='Alerts'&&v>0?'#dc2626':'#14532d' }}>{v}</span>
                          </div>
                        ))}
                      </div>
                      <FillBar pct={avg} />
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ════ ALERTS ════ */}
          {tab === 'alerts' && (
            <div className="fade-in">
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:18 }}>
                <h2 style={{ color:'#14532d', margin:0, fontSize:20, fontWeight:700 }}>🔔 Notifications</h2>
                <button onClick={() => { setNots(p => p.map(n=>({...n,read:true}))); setUnread(0); }}
                  className="btn-secondary" style={{ fontSize:12, padding:'7px 14px' }}>
                  Mark All Read
                </button>
              </div>
              <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
                {notifications.length === 0 && (
                  <div style={{ textAlign:'center', color:'#6b7280', padding:48 }}>No notifications yet</div>
                )}
                {notifications.map(n => (
                  <div key={n.id} style={{
                    background:'#fff', borderRadius:12, padding:'13px 16px',
                    boxShadow:'0 2px 8px rgba(0,0,0,0.06)',
                    display:'flex', gap:12, alignItems:'flex-start',
                    border:`2px solid ${n.read?'#f1f5f9':n.type==='alert'?'#fca5a5':'#bbf7d0'}`
                  }}>
                    <span style={{ fontSize:24, flexShrink:0 }}>
                      {n.type==='alert'?'⚠️':n.type==='schedule'?'🚛':'✅'}
                    </span>
                    <div style={{ flex:1 }}>
                      <div style={{ color:'#14532d', fontSize:13, fontWeight:n.read?400:600 }}>{n.message}</div>
                      <div style={{ color:'#9ca3af', fontSize:11, marginTop:3 }}>{n.time}</div>
                    </div>
                    {!n.read && <div style={{ width:8, height:8, background:'#22c55e', borderRadius:'50%', marginTop:5, flexShrink:0 }} />}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ════ REPORTS ════ */}
          {tab === 'reports' && isAdmin && (
            <div className="fade-in">
              <h2 style={{ color:'#14532d', marginBottom:18, fontSize:20, fontWeight:700 }}>📈 District Reports</h2>
              <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(280px,1fr))', gap:16 }}>
                {ALL_CITIES.map(city => {
                  const cb = bins.filter(b => b.city === city);
                  return (
                    <div key={city} className="bin-card" style={{ background:'#fff', borderRadius:14, padding:18, boxShadow:'0 2px 8px rgba(0,0,0,0.07)' }}>
                      <div style={{ fontWeight:700, color:'#14532d', fontSize:14, marginBottom:12 }}>📍 {city}</div>
                      {['FULL','HALF','EMPTY'].map(s => {
                        const count = cb.filter(b => b.status===s).length;
                        const pct   = cb.length ? Math.round(count/cb.length*100) : 0;
                        return (
                          <div key={s} style={{ marginBottom:8 }}>
                            <div style={{ display:'flex', justifyContent:'space-between', fontSize:11, color:'#6b7280', marginBottom:3 }}>
                              <span>{s}</span><span>{count} bins ({pct}%)</span>
                            </div>
                            <FillBar pct={pct} />
                          </div>
                        );
                      })}
                      <div style={{ marginTop:12, padding:'7px 10px', borderRadius:8, fontSize:12, background: cb.filter(b=>b.status==='FULL').length>1?'#fef2f2':'#f0fdf4', color: cb.filter(b=>b.status==='FULL').length>1?'#dc2626':'#16a34a' }}>
                        {cb.filter(b=>b.status==='FULL').length > 1 ? `⚠️ ${cb.filter(b=>b.status==='FULL').length} bins need urgent collection` : `✅ District is under control`}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ════ PROFILE ════ */}
          {tab === 'profile' && !isAdmin && (
            <div className="fade-in" style={{ maxWidth:460 }}>
              <h2 style={{ color:'#14532d', marginBottom:18, fontSize:20, fontWeight:700 }}>👤 My Profile</h2>
              <div style={{ background:'#fff', borderRadius:18, padding:26, boxShadow:'0 2px 12px rgba(0,0,0,0.08)' }}>
                <div style={{ textAlign:'center', marginBottom:22 }}>
                  <div style={{ width:70, height:70, background:'linear-gradient(135deg,#dcfce7,#86efac)', borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', fontSize:30, margin:'0 auto 10px' }}>👤</div>
                  <div style={{ fontWeight:700, color:'#14532d', fontSize:17 }}>{user.name}</div>
                  <div style={{ color:'#6b7280', fontSize:12 }}>Registered Resident</div>
                </div>
                {[
                  { label:'City',     value:user.city,     icon:'🏙️' },
                  { label:'Street',   value:user.street,   icon:'🛣️' },
                  { label:'Phone',    value:user.phone,    icon:'📞' },
                  { label:'Email',    value:user.email,    icon:'📧' },
                  { label:'Username', value:user.username, icon:'🔑' },
                ].map(row => (
                  <div key={row.label} style={{ display:'flex', alignItems:'center', gap:12, padding:'11px 0', borderBottom:'1px solid #f1f5f9' }}>
                    <span style={{ fontSize:20 }}>{row.icon}</span>
                    <div>
                      <div style={{ fontSize:10, color:'#9ca3af', fontWeight:500 }}>{row.label}</div>
                      <div style={{ fontWeight:600, color:'#14532d', fontSize:14 }}>{row.value}</div>
                    </div>
                  </div>
                ))}
                <div style={{ marginTop:16, background:'#f0fdf4', borderRadius:10, padding:14, fontSize:12, color:'#15803d' }}>
                  <div style={{ fontWeight:700, marginBottom:6 }}>📱 Active Notifications</div>
                  {['Pickup reminder (15 min before)','Bin overflow alerts','Weekly collection summary'].map(s => (
                    <div key={s} style={{ display:'flex', alignItems:'center', gap:6, marginTop:5 }}>
                      <span style={{ color:'#22c55e', fontWeight:700 }}>✓</span> {s}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

        </main>
      </div>

      {/* ── SCHEDULE MODAL ── */}
      {schedModal && (
        <div className="modal-backdrop">
          <div className="modal-box">
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:18 }}>
              <div>
                <div style={{ fontWeight:700, color:'#14532d', fontSize:15 }}>✏️ Edit Schedule</div>
                <div style={{ color:'#6b7280', fontSize:12, marginTop:2 }}>{schedModal.street} — {schedModal.id}</div>
              </div>
              <button onClick={() => setModal(null)} style={{ background:'none', border:'none', fontSize:20, cursor:'pointer', color:'#6b7280' }}>✕</button>
            </div>

            {[
              { label:'Pickup Time', key:'time', type:'text', placeholder:'e.g. 06:15 AM' },
              { label:'Interval (minutes)', key:'interval', type:'number', placeholder:'15' },
              { label:'Collector Name', key:'collector', type:'text', placeholder:'Collector name' },
            ].map(f => (
              <div key={f.key} style={{ marginBottom:14 }}>
                <label style={{ fontSize:12, color:'#6b7280', display:'block', marginBottom:5, fontWeight:500 }}>{f.label}</label>
                <input className="inp-light" type={f.type} placeholder={f.placeholder}
                  value={schedForm[f.key]} onChange={e => setSchedForm(p => ({...p,[f.key]:e.target.value}))} />
              </div>
            ))}

            <div style={{ background:'#fffbeb', border:'1px solid #fcd34d', borderRadius:9, padding:'10px 13px', fontSize:12, color:'#92400e', marginBottom:16 }}>
              ℹ️ Residents on <strong>{schedModal.street}</strong> will receive a push notification 15 minutes before this pickup time.
            </div>

            <div style={{ display:'flex', gap:10 }}>
              <button className="btn-secondary" onClick={() => setModal(null)} style={{ flex:1 }}>Cancel</button>
              <button className="btn-primary"   onClick={saveSchedule}         style={{ flex:1 }}>Save Schedule</button>
            </div>
          </div>
        </div>
      )}

      {/* ── TOAST ── */}
      {toast && (
        <div className="toast" style={{ background: toast.type==='error'?'#dc2626':'#16a34a' }}>
          {toast.type==='error' ? '❌' : '✅'} {toast.msg}
        </div>
      )}
    </div>
  );
}
