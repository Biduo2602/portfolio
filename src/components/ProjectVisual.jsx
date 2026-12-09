// Code-drawn visuals for each project (no screenshots needed).
// Each project gets a grid of three tiles, echoing the reference's image collages.

const Win = ({ title, children, dark = false, className = '' }) => (
  <div className={`win ${dark ? 'win--dark' : ''} ${className}`}>
    <div className="win__bar">
      <i />
      <i />
      <i />
      <span>{title}</span>
    </div>
    <div className="win__body">{children}</div>
  </div>
)

const K = ({ c, children }) => <span className={`tok-${c}`}>{children}</span>

// Deterministic pseudo-QR pattern.
function QR({ seed = 7, n = 17 }) {
  const cells = []
  let x = seed
  for (let i = 0; i < n * n; i++) {
    x = (x * 1103515245 + 12345) & 0x7fffffff
    const r = Math.floor(i / n)
    const c = i % n
    const finder = (r < 5 && c < 5) || (r < 5 && c >= n - 5) || (r >= n - 5 && c < 5)
    if (finder) {
      const rr = r >= n - 5 ? r - (n - 5) : r
      const cc = c >= n - 5 ? c - (n - 5) : c
      const on = rr === 0 || rr === 4 || cc === 0 || cc === 4 || (rr === 2 && cc === 2)
      if (on) cells.push(<rect key={i} x={c} y={r} width="1" height="1" />)
    } else if (x % 3 === 0) {
      cells.push(<rect key={i} x={c} y={r} width="1" height="1" />)
    }
  }
  return (
    <svg viewBox={`0 0 ${n} ${n}`} className="qr" aria-hidden="true">
      {cells}
    </svg>
  )
}

function Bookstore() {
  const books = ['#4B4FE8', '#F2B544', '#1B1B5E', '#E86A4B', '#59C3A6', '#C9B8F5', '#F2D4C4', '#2E2E8F']
  return (
    <div className="pv">
      <Win title="bookstore.app" className="pv__wide">
        <div className="shop">
          <div className="shop__nav">
            <b>BOOK·STORE</b>
            <span>Fiction</span>
            <span>Tech</span>
            <span>Kids</span>
            <span className="shop__cart">
              Cart <em>3</em>
            </span>
          </div>
          <div className="shop__grid">
            {books.map((c, i) => (
              <div className="book" key={i}>
                <div className="book__cover" style={{ background: c }}>
                  <span />
                  <span />
                </div>
                <div className="book__line" />
                <div className="book__line book__line--short" />
              </div>
            ))}
          </div>
        </div>
      </Win>
      <Win title="routes/api.js" dark>
        <pre className="code">
          <K c="m">GET</K>   /api/products{'\n'}
          <K c="m">GET</K>   /api/products/<K c="v">:id</K>{'\n'}
          <K c="p">POST</K>  /api/cart{'\n'}
          <K c="p">POST</K>  /api/orders{'\n'}
          <K c="p">POST</K>  /api/auth/login{'\n'}
          <K c="c">// JWT-protected routes</K>
        </pre>
      </Win>
      <div className="pv__stat pv__stat--blue">
        <strong>REST</strong>
        <span>Node.js · Express · React</span>
      </div>
    </div>
  )
}

function Labels() {
  return (
    <div className="pv">
      <div className="pv__wide label-sheet">
        <div className="label">
          <div className="label__head">
            <b>PRODUCT LABEL</b>
            <span>TPL-04 · 100×60</span>
          </div>
          <div className="label__body">
            <div>
              <p className="label__sku">SKU 8935-0217</p>
              <p className="label__name">Sample product · 50 ml</p>
              <div className="barcode" aria-hidden="true" />
              <p className="label__code">8 935021 704512</p>
            </div>
            <QR seed={11} />
          </div>
        </div>
        <div className="label label--ghost" aria-hidden="true" />
      </div>
      <Win title="schema.sql">
        <pre className="code code--light">
          <K c="k">label_templates</K>{'\n'}  id · name · size · layout{'\n'}
          <K c="k">print_jobs</K>{'\n'}  id · template_id · qty · status{'\n'}
          <K c="k">print_history</K>{'\n'}  id · job_id · printed_at
        </pre>
      </Win>
      <Win title="services.py" dark>
        <pre className="code">
          <K c="k">def</K> <K c="f">export_golabel</K>(job):{'\n'}
          {'  '}tpl = repo.<K c="f">template</K>(job.tpl_id){'\n'}
          {'  '}<K c="k">return</K> render_cmd(tpl, job){'\n'}
          {'\n'}
          <K c="c"># barcode / QR → .cmd</K>
        </pre>
      </Win>
    </div>
  )
}

function Erp() {
  const bars = [40, 65, 52, 80, 58, 92, 70]
  return (
    <div className="pv">
      <Win title="erp / dashboard" className="pv__wide">
        <div className="erp">
          <aside className="erp__side">
            <b>ERP</b>
            <span className="is-on">Inventory</span>
            <span>Sales</span>
            <span>HR</span>
            <span>Reports</span>
          </aside>
          <div className="erp__main">
            <div className="erp__cards">
              <div>
                <small>Stock items</small>
                <b>1 248</b>
              </div>
              <div>
                <small>Orders</small>
                <b>86</b>
              </div>
              <div>
                <small>Staff</small>
                <b>42</b>
              </div>
            </div>
            <div className="erp__chart">
              {bars.map((h, i) => (
                <span key={i} style={{ height: `${h}%` }} />
              ))}
            </div>
          </div>
        </div>
      </Win>
      <div className="pv__modules">
        <span>Inventory</span>
        <span>Sales</span>
        <span>HR</span>
      </div>
      <Win title="src/modules" dark>
        <pre className="code">
          <K c="k">modules/</K>{'\n'}
          {'  '}inventory/{'\n'}
          {'  '}sales/{'\n'}
          {'  '}hr/{'\n'}
          <K c="k">components/</K>{'\n'}
          {'  '}<K c="f">DataTable.jsx</K>
        </pre>
      </Win>
    </div>
  )
}

function Vinfast() {
  return (
    <div className="pv">
      <div className="pv__wide arch">
        <svg viewBox="0 0 520 300" role="img" aria-label="HA architecture: virtual IP, HAProxy, middleware nodes, Patroni PostgreSQL cluster with etcd">
          <defs>
            <marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
              <path d="M0 0 10 5 0 10z" fill="currentColor" />
            </marker>
          </defs>
          <g className="arch__edge" markerEnd="url(#ah)">
            <path d="M260 52 V78" />
            <path d="M200 112 L140 140" />
            <path d="M320 112 L380 140" />
            <path d="M140 176 L230 210" />
            <path d="M380 176 L290 210" />
          </g>
          <g className="arch__node arch__node--accent">
            <rect x="170" y="14" width="180" height="38" rx="19" />
            <text x="260" y="38">Virtual IP · Keepalived</text>
          </g>
          <g className="arch__node">
            <rect x="180" y="80" width="160" height="34" rx="8" />
            <text x="260" y="102">HAProxy</text>
          </g>
          <g className="arch__node">
            <rect x="60" y="142" width="160" height="34" rx="8" />
            <text x="140" y="164">Middleware · node 1</text>
          </g>
          <g className="arch__node">
            <rect x="300" y="142" width="160" height="34" rx="8" />
            <text x="380" y="164">Middleware · node 2</text>
          </g>
          <g className="arch__node arch__node--db">
            <rect x="150" y="212" width="220" height="70" rx="10" />
            <text x="260" y="236">PostgreSQL · Patroni</text>
            <text x="260" y="262" className="arch__small">leader  ⇄  replica   ·   etcd DCS</text>
          </g>
          <g className="arch__side">
            <text x="20" y="250">AMR</text>
            <text x="20" y="266">software</text>
            <text x="500" y="250" textAnchor="end">ESP32</text>
            <text x="500" y="266" textAnchor="end">hardware</text>
          </g>
        </svg>
      </div>
      <Win title="failover-test.sh" dark>
        <pre className="code">
          <K c="c"># stop leader, watch VIP move</K>{'\n'}
          $ systemctl stop patroni{'\n'}
          $ patronictl list{'\n'}
          <K c="v">node2</K>  Leader   running{'\n'}
          <K c="m">node1</K>  Replica  streaming
        </pre>
      </Win>
      <div className="pv__stat pv__stat--navy">
        <strong>HA</strong>
        <span>VRRP · Patroni · etcd · HAProxy</span>
      </div>
    </div>
  )
}

const map = { bookstore: Bookstore, labels: Labels, erp: Erp, vinfast: Vinfast }

export default function ProjectVisual({ id }) {
  const C = map[id]
  return C ? <C /> : null
}
