import React, { useState, useEffect } from 'react';
import { 
  BarChart3, Wallet, Trophy, Settings, PlusCircle, List, 
  CheckCircle2, DollarSign, TrendingUp, ArrowRight, Activity, AlertCircle, LayoutDashboard, X
} from 'lucide-react';
import './index.css';

const mockMarkets = [
  { id: 1, title: "Will Bitcoin exceed $100k by December?", category: "CRYPTO", yesProb: 65, noProb: 35, volume: "1.2M", status: "Active" },
  { id: 2, title: "Will SpaceX land humans on Mars by 2026?", category: "SPACE", yesProb: 30, noProb: 70, volume: "450K", status: "Active" },
  { id: 3, title: "Will ETH flip BTC market cap this cycle?", category: "CRYPTO", yesProb: 15, noProb: 85, volume: "800K", status: "Active" },
  { id: 4, title: "Federal Reserve to cut interest rates next meeting?", category: "MACRO", yesProb: 80, noProb: 20, volume: "2.5M", status: "Pending" }
];

export default function App() {
  return (
    <div className="app-container">
       <Navbar />
       <div className="main-layout">
          <UserSide />
       </div>
    </div>
  );
}

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo-area">
        <Activity size={24} color="#3b82f6" />
        Predix User
      </div>
      <div className="nav-actions">
        <button className="btn btn-primary" style={{ padding: '0.5rem 1rem' }}>
          Connect Wallet
        </button>
      </div>
    </nav>
  );
}

// ================= USER PANEL =================
function UserSide() {
  const [activeTab, setActiveTab] = useState('markets');
  const [selectedMarketId, setSelectedMarketId] = useState(null);

  const tabs = [
    { id: 'markets', label: 'Markets', icon: <TrendingUp size={18} /> },
    { id: 'bets', label: 'My Bets', icon: <Wallet size={18} /> },
    { id: 'leaderboard', label: 'Leaderboard', icon: <Trophy size={18} /> }
  ];

  const handleTabClick = (id) => {
    setActiveTab(id);
    setSelectedMarketId(null);
  };

  const handleMarketClick = (id) => {
    setSelectedMarketId(id);
    setActiveTab('detail');
  };

  return (
    <>
      <aside className="sidebar">
        {tabs.map(tab => (
          <button 
            key={tab.id}
            className={`nav-item ${activeTab === tab.id || (activeTab === 'detail' && tab.id === 'markets') ? 'active' : ''}`}
            onClick={() => handleTabClick(tab.id)}
          >
            {tab.icon} {tab.label}
          </button>
        ))}
      </aside>
      <main className="content-area">
        {activeTab === 'markets' && !selectedMarketId && <MarketsFeed onSelect={handleMarketClick} />}
        {activeTab === 'detail' && selectedMarketId && <MarketDetail marketId={selectedMarketId} onBack={() => handleTabClick('markets')} />}
        {activeTab === 'bets' && <MyBets />}
        {activeTab === 'leaderboard' && <Leaderboard />}
      </main>
    </>
  );
}

function MarketsFeed({ onSelect }) {
  return (
    <>
      <div className="page-header">
        <div>
          <h1 className="page-title">Live Markets</h1>
          <p className="page-subtitle">Predict the future and earn rewards.</p>
        </div>
        <div style={{display: 'flex', gap: '0.5rem'}}>
          <select className="form-control" style={{width: 'auto'}}>
            <option>All Categories</option>
            <option>Crypto</option>
            <option>Politics</option>
            <option>Sports</option>
          </select>
        </div>
      </div>

      <div className="grid-cards">
        {mockMarkets.map(m => (
          <div key={m.id} className="card" onClick={() => onSelect(m.id)} style={{cursor: 'pointer'}}>
            <div className="market-header">
              <span className="category-tag">{m.category}</span>
              <span className="badge badge-active">{m.volume} Vol</span>
            </div>
            <h3 className="market-title">{m.title}</h3>
            
            <div className="odds-bar-container">
              <div className="odds-labels">
                <span className="color-yes">Yes {m.yesProb}%</span>
                <span className="color-no">No {m.noProb}%</span>
              </div>
              <div className="odds-bar">
                <div className="odds-yes" style={{width: `${m.yesProb}%`}}></div>
                <div className="odds-no" style={{width: `${m.noProb}%`}}></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

function MarketDetail({ marketId, onBack }) {
  const market = mockMarkets.find(m => m.id === marketId);
  const [betSide, setBetSide] = useState(null);
  const [amount, setAmount] = useState('');

  const potentialPayout = amount && !isNaN(amount) ? (parseFloat(amount) * (100 / (betSide === 'YES' ? market.yesProb : market.noProb))).toFixed(2) : '0.00';

  if (!market) return null;

  return (
    <div style={{maxWidth: '800px', margin: '0 auto', width: '100%'}}>
      <button onClick={onBack} className="btn" style={{marginBottom: '1rem', padding: '0'}}>
        <ArrowRight size={18} style={{transform: 'rotate(180deg)'}}/> Back to Markets
      </button>
      
      <div className="detail-header">
        <span className="category-tag" style={{marginBottom: '1rem', display: 'inline-block'}}>{market.category}</span>
        <h1 className="page-title" style={{fontSize: '2.5rem', marginBottom: '1rem'}}>{market.title}</h1>
        <div style={{display: 'flex', justifyContent: 'center', gap: '2rem', color: 'var(--text-secondary)'}}>
          <span>Volume: <strong>${market.volume}</strong></span>
          <span>Status: <strong className="color-yes">{market.status}</strong></span>
        </div>
      </div>

      <div className="calculator-card">
        <h3 style={{marginBottom: '1.5rem', fontSize: '1.25rem'}}>Make Your Prediction</h3>
        
        <div className="bet-options">
          <button 
            className={`btn btn-yes ${betSide === 'YES' ? 'active' : ''}`}
            onClick={() => setBetSide('YES')}
            style={{padding: '1.5rem', fontSize: '1.25rem'}}
          >
            YES {market.yesProb}%
          </button>
          <button 
            className={`btn btn-no ${betSide === 'NO' ? 'active' : ''}`}
            onClick={() => setBetSide('NO')}
            style={{padding: '1.5rem', fontSize: '1.25rem'}}
          >
            NO {market.noProb}%
          </button>
        </div>

        <div className="form-group">
          <label className="form-label">Amount (USDC)</label>
          <input 
            type="number" 
            className="form-control" 
            placeholder="0.00" 
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </div>

        <div className="payout-box">
          <div>
            <div className="stat-label">Potential Payout</div>
            <div className="stat-value color-yes">{amount ? `$${potentialPayout}` : '-'}</div>
          </div>
          <div>
            <div className="stat-label">Estimated ROI</div>
            <div className="stat-value">{amount && parseFloat(amount) > 0 ? `${(((parseFloat(potentialPayout) - amount) / amount) * 100).toFixed(0)}%` : '-'}</div>
          </div>
        </div>

        <button 
          className="btn btn-primary" 
          style={{width: '100%', marginTop: '2rem', padding: '1rem'}}
          disabled={!betSide || !amount}
        >
          {betSide ? `Confirm ${betSide} Position` : 'Select a Side'}
        </button>
      </div>
    </div>
  );
}

function MyBets() {
  return (
    <>
      <div className="page-header">
        <div>
          <h1 className="page-title">My Positions</h1>
          <p className="page-subtitle">Track your active bets and claim rewards.</p>
        </div>
      </div>
      
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-label">Total Staked</div>
          <div className="stat-value">$1,240.50</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Total Value</div>
          <div className="stat-value color-yes">$1,530.25</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Claimable Rewards</div>
          <div className="stat-value" style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
            $350.00
            <button className="btn btn-primary" style={{padding: '0.25rem 0.75rem', fontSize: '0.75rem'}}>Claim</button>
          </div>
        </div>
      </div>

      <div className="card" style={{padding: '0', overflow: 'hidden'}}>
        <table className="data-table">
          <thead>
            <tr>
              <th>Market</th>
              <th>Side</th>
              <th>Stake</th>
              <th>Current Value</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={{fontWeight: '500'}}>Will Bitcoin exceed $100k by December?</td>
              <td><span className="color-yes" style={{fontWeight: '600'}}>YES</span></td>
              <td>$500.00</td>
              <td className="color-yes">$650.00</td>
              <td><span className="badge badge-active">Live</span></td>
            </tr>
            <tr>
              <td style={{fontWeight: '500'}}>Will SpaceX land humans on Mars by 2026?</td>
              <td><span className="color-no" style={{fontWeight: '600'}}>NO</span></td>
              <td>$740.50</td>
              <td className="color-yes">$880.25</td>
              <td><span className="badge badge-active">Live</span></td>
            </tr>
            <tr>
              <td style={{fontWeight: '500'}}>Ethereum Cancun Upgrade in Q1?</td>
              <td><span className="color-yes" style={{fontWeight: '600'}}>YES</span></td>
              <td>$200.00</td>
              <td className="color-yes">$350.00</td>
              <td><span className="badge badge-resolved">Resolved</span></td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
}

function Leaderboard() {
  return (
    <div style={{maxWidth: '800px', margin: '0 auto', width: '100%'}}>
      <div className="page-header">
        <div>
          <h1 className="page-title">Leaderboard</h1>
          <p className="page-subtitle">Rankings based on total profit.</p>
        </div>
      </div>
      
      <div className="card" style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem', border: '1px solid var(--accent-base)'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: '1rem'}}>
          <div style={{background: 'var(--accent-base)', color: 'white', width: '40px', height: '40px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold'}}>#42</div>
          <div>
            <div style={{fontWeight: '600'}}>Your Rank</div>
            <div style={{fontSize: '0.875rem', color: 'var(--text-secondary)'}}>Top 5% of predictors</div>
          </div>
        </div>
        <div style={{textAlign: 'right'}}>
          <div style={{fontWeight: '600', color: 'var(--success)'}}>+$4,250.00</div>
          <div style={{fontSize: '0.875rem', color: 'var(--text-secondary)'}}>Total Profit</div>
        </div>
      </div>

      <div className="card" style={{padding: '0', overflow: 'hidden'}}>
        <table className="data-table">
          <thead>
            <tr>
              <th>Rank</th>
              <th>Address</th>
              <th>Win Rate</th>
              <th>Total Profit</th>
            </tr>
          </thead>
          <tbody>
            {[1,2,3,4,5].map(i => (
              <tr key={i}>
                <td><span className="badge" style={{background: i === 1 ? 'gold' : i === 2 ? 'silver' : i === 3 ? '#cd7f32' : 'var(--bg-secondary)', color: i <= 3 ? 'black' : 'inherit'}}>{i}</span></td>
                <td style={{fontFamily: 'monospace'}}>0x{Math.random().toString(16).slice(2, 6)}...{Math.random().toString(16).slice(2, 6)}</td>
                <td>{90 - (i*5)}%</td>
                <td className="color-yes">+${(15000 - i * 2000).toLocaleString()}.00</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ================= ADMIN PANEL =================
function AdminSide() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [resolvingMarket, setResolvingMarket] = useState(null);

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={18} /> },
    { id: 'create', label: 'Create Market', icon: <PlusCircle size={18} /> },
    { id: 'manage', label: 'Manage Markets', icon: <List size={18} /> },
    { id: 'resolve', label: 'Resolve', icon: <CheckCircle2 size={18} /> },
    { id: 'fees', label: 'Platform Fees', icon: <DollarSign size={18} /> }
  ];

  const handleResolveAction = (market) => {
    setResolvingMarket(market);
    setActiveTab('resolve');
  }

  return (
    <>
      <aside className="sidebar">
        {tabs.map(tab => (
          <button 
            key={tab.id}
            className={`nav-item ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => { setActiveTab(tab.id); setResolvingMarket(null); }}
          >
            {tab.icon} {tab.label}
          </button>
        ))}
      </aside>
      <main className="content-area">
        {activeTab === 'dashboard' && <AdminDashboard onJumpResolve={() => setActiveTab('resolve')} />}
        {activeTab === 'create' && <CreateMarket />}
        {activeTab === 'manage' && <ManageMarkets onResolve={handleResolveAction} />}
        {activeTab === 'resolve' && <ResolveMarket preselected={resolvingMarket} onBack={() => setActiveTab('manage')} />}
        {activeTab === 'fees' && <PlatformFees />}
      </main>
    </>
  );
}

function AdminDashboard({ onJumpResolve }) {
  return (
    <>
      <div className="page-header">
        <div>
          <h1 className="page-title">Admin Dashboard</h1>
          <p className="page-subtitle">Platform overview and urgent actions.</p>
        </div>
      </div>
      
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-label">Total Value Locked (TVL)</div>
          <div className="stat-value">$1,452,000</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">24h Volume</div>
          <div className="stat-value">$245,600</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Collected Fees</div>
          <div className="stat-value color-yes">$12,450</div>
        </div>
        <div className="stat-card" style={{border: '1px solid var(--warning)'}}>
          <div className="stat-label" style={{color: 'var(--warning)'}}><AlertCircle size={14} style={{display:'inline', verticalAlign:'middle'}}/> Needs Resolution</div>
          <div className="stat-value">2 Markets</div>
          <button className="btn" style={{marginTop: '0.5rem', background: 'var(--warning)', color: 'white', padding: '0.25rem 0.5rem', fontSize: '0.75rem'}} onClick={onJumpResolve}>Go to Resolve</button>
        </div>
      </div>

      <h3 style={{marginBottom: '1rem'}}>Recent Activity</h3>
      <div className="card" style={{padding: '0', overflow: 'hidden'}}>
        <table className="data-table">
          <thead>
            <tr>
              <th>Event</th>
              <th>Details</th>
              <th>Time</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span className="badge badge-active">New Market</span></td>
              <td>"Will ETH flip BTC?" created by Admin.</td>
              <td>2 mins ago</td>
            </tr>
            <tr>
              <td><span className="badge badge-resolved">Resolution</span></td>
              <td>"Ethereum Cancun Upgrade" resolved to YES.</td>
              <td>1 hour ago</td>
            </tr>
            <tr>
              <td><span className="badge" style={{background: 'var(--bg-secondary)'}}>Fee Claim</span></td>
              <td>$4,000 USDC withdrawn from treasury.</td>
              <td>1 day ago</td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
}

function CreateMarket() {
  return (
    <div style={{maxWidth: '600px'}}>
      <div className="page-header">
        <div>
          <h1 className="page-title">Create Market</h1>
          <p className="page-subtitle">Deploy a new prediction market on-chain.</p>
        </div>
      </div>

      <div className="card">
        <div className="form-group">
          <label className="form-label">Market Question</label>
          <input type="text" className="form-control" placeholder="e.g. Will Bitcoin exceed $100k by December?" />
        </div>
        
        <div className="form-group">
          <label className="form-label">Category</label>
          <select className="form-control">
            <option>CRYPTO</option>
            <option>POLITICS</option>
            <option>SPORTS</option>
            <option>TECH</option>
            <option>MACRO</option>
          </select>
        </div>

        <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem'}}>
          <div className="form-group">
            <label className="form-label">Resolution Date</label>
            <input type="datetime-local" className="form-control" />
          </div>
          <div className="form-group">
            <label className="form-label">Initial Liquidity (USDC)</label>
            <input type="number" className="form-control" placeholder="1000" />
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Resolution Source URL (Optional)</label>
          <input type="url" className="form-control" placeholder="https://api.coingecko.com/..." />
        </div>

        <button className="btn btn-primary" style={{width: '100%', marginTop: '1rem'}}>
          Deploy Market Contract
        </button>
      </div>
    </div>
  );
}

function ManageMarkets({ onResolve }) {
  return (
    <>
      <div className="page-header">
        <div>
          <h1 className="page-title">Manage Markets</h1>
          <p className="page-subtitle">Pause trading or initiate resolution for live markets.</p>
        </div>
      </div>

      <div className="card" style={{padding: '0', overflow: 'hidden'}}>
        <table className="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Market Title</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {mockMarkets.map(m => (
              <tr key={m.id}>
                <td>#{m.id}</td>
                <td style={{fontWeight: '500'}}>{m.title}</td>
                <td>
                  <span className={`badge ${m.status === 'Active' ? 'badge-active' : 'badge-urgent'}`}>
                    {m.status}
                  </span>
                </td>
                <td style={{display: 'flex', gap: '0.5rem'}}>
                  <button className="btn btn-secondary" style={{padding: '0.25rem 0.75rem', fontSize: '0.75rem'}}>Pause</button>
                  <button className="btn btn-primary" style={{padding: '0.25rem 0.75rem', fontSize: '0.75rem'}} onClick={() => onResolve(m)}>Resolve</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

function ResolveMarket({ preselected, onBack }) {
  const [selectedMarketId, setSelectedMarketId] = useState(preselected ? preselected.id : '');
  const [outcome, setOutcome] = useState(null);
  
  return (
    <div style={{maxWidth: '600px'}}>
      {preselected && (
        <button onClick={onBack} className="btn" style={{marginBottom: '1rem', padding: '0'}}>
          <ArrowRight size={18} style={{transform: 'rotate(180deg)'}}/> Back to Management
        </button>
      )}

      <div className="page-header">
        <div>
          <h1 className="page-title">Resolve Market</h1>
          <p className="page-subtitle color-no"><AlertCircle size={14} style={{display:'inline'}}/> Critical Action: Submitting resolution is irreversible on-chain.</p>
        </div>
      </div>

      <div className="card" style={{border: '1px solid var(--danger)'}}>
        <div className="form-group">
          <label className="form-label">Select Market to Resolve</label>
          <select 
            className="form-control" 
            value={selectedMarketId}
            onChange={(e) => setSelectedMarketId(e.target.value)}
          >
            <option value="" disabled>-- Select a pending market --</option>
            {mockMarkets.map(m => <option key={m.id} value={m.id}>#{m.id} - {m.title}</option>)}
          </select>
        </div>

        <div className="form-group">
          <label className="form-label">Winning Outcome</label>
          <div className="bet-options" style={{marginBottom: '0'}}>
             <button 
                className={`btn btn-yes ${outcome === 'YES' ? 'active' : ''}`}
                onClick={() => setOutcome('YES')}
                style={{padding: '1rem', fontSize: '1.25rem'}}
              >
                YES
              </button>
              <button 
                className={`btn btn-no ${outcome === 'NO' ? 'active' : ''}`}
                onClick={() => setOutcome('NO')}
                style={{padding: '1rem', fontSize: '1.25rem'}}
              >
                NO
              </button>
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Proof URL (Reference String)</label>
          <input type="url" className="form-control" placeholder="https://..." />
        </div>

        <button 
          className="btn btn-danger" 
          style={{width: '100%', marginTop: '1rem', padding: '1rem', fontWeight: 'bold'}}
          disabled={!selectedMarketId || !outcome}
        >
          Confirm On-Chain Resolution: {outcome ? outcome : '---'}
        </button>
      </div>
    </div>
  );
}

function PlatformFees() {
  return (
    <div style={{maxWidth: '600px'}}>
      <div className="page-header">
        <div>
          <h1 className="page-title">Platform Fees</h1>
          <p className="page-subtitle">Revenue collected from market trading.</p>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card" style={{gridColumn: '1 / -1'}}>
          <div className="stat-label">Available to Withdraw</div>
          <div className="stat-value" style={{fontSize: '3rem', color: 'var(--success)'}}>$12,450.00 USDC</div>
        </div>
      </div>

      <div className="card">
        <div className="form-group">
          <label className="form-label">Withdrawal Amount (USDC)</label>
          <input type="number" className="form-control" placeholder="12450.00" />
        </div>
        
        <div className="form-group">
          <label className="form-label">Destination Address</label>
          <input type="text" className="form-control" defaultValue="0xAdminMultisigAddress1234567890abcdef" />
        </div>

        <button className="btn btn-primary" style={{width: '100%'}}>
          Withdraw Revenue
        </button>
      </div>
    </div>
  );
}
