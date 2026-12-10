import Shots from './Shots.jsx'
import labelsPreview from '../assets/projects/labels-preview.webp'
import labelsPrint from '../assets/projects/labels-print.webp'
import labelsRequirements from '../assets/projects/labels-requirements.webp'
import bsHome from '../assets/projects/bookstore-home.webp'
import bsDetail from '../assets/projects/bookstore-detail.webp'
import bsCart from '../assets/projects/bookstore-cart.webp'
import bsLogin from '../assets/projects/bookstore-login.webp'
import bsAdmin from '../assets/projects/bookstore-admin.webp'
import erpHrm from '../assets/projects/erp-hrm-dashboard.webp'
import erpEmployees from '../assets/projects/erp-employees.webp'
import erpOrders from '../assets/projects/erp-sales-orders.webp'
import erpInventory from '../assets/projects/erp-inventory.webp'
import erpFinance from '../assets/projects/erp-finance.webp'

// Visuals for each project: code-drawn mock-ups, or real screenshots where available.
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

// Real screenshots of the bookstore app, run locally with its sample data.
const bookstoreShots = [
  { src: bsHome, w: 1440, h: 900, caption: { en: 'Storefront — categories, seller filter, product grid', vi: 'Trang chủ — danh mục, lọc nhà cung cấp, lưới sản phẩm' } },
  { src: bsDetail, w: 1440, h: 900, caption: { en: 'Book details & add to cart', vi: 'Chi tiết sách & thêm vào giỏ' } },
  { src: bsCart, w: 1440, h: 900, caption: { en: 'Cart & order summary', vi: 'Giỏ hàng & tóm tắt đơn' } },
  { src: bsLogin, w: 1440, h: 900, caption: { en: 'JWT sign-in', vi: 'Đăng nhập JWT' } },
  { src: bsAdmin, w: 1440, h: 900, caption: { en: 'Admin — product CRUD', vi: 'Trang quản trị — CRUD sản phẩm' } },
]

function Bookstore() {
  return <Shots shots={bookstoreShots} />
}

// Real screenshots of the label app; customer data is blurred before publishing.
const labelShots = [
  {
    src: labelsPreview,
    w: 1523,
    h: 892,
    caption: { en: 'Preview & create label — product data + customer template', vi: 'Xem trước & tạo tem — dữ liệu sản phẩm + mẫu tem khách hàng' },
  },
  {
    src: labelsPrint,
    w: 1484,
    h: 843,
    caption: { en: 'Print controller & generated ZPL', vi: 'Điều khiển in & lệnh ZPL sinh tự động' },
  },
  {
    src: labelsRequirements,
    w: 1606,
    h: 865,
    caption: { en: 'Customer label requirements', vi: 'Quản lý yêu cầu tem của khách hàng' },
  },
]

function Labels() {
  return <Shots shots={labelShots} />
}

// Real screenshots of the ERP portal (branch feature-frontend-hrm), run locally on its
// json-server sample data; personal details in that data were replaced before capture.
const erpShots = [
  { src: erpHrm, w: 1440, h: 900, caption: { en: 'HR dashboard — headcount, attendance, departments', vi: 'Dashboard Nhân sự — nhân sự, chuyên cần, phòng ban' } },
  { src: erpEmployees, w: 1440, h: 900, caption: { en: 'Employee records with filters & CRUD', vi: 'Hồ sơ nhân viên — bộ lọc & CRUD' } },
  { src: erpOrders, w: 1440, h: 900, caption: { en: 'Sales — order management', vi: 'Bán hàng — quản lý đơn hàng' } },
  { src: erpInventory, w: 1440, h: 900, caption: { en: 'Supply chain — stock on hand', vi: 'Chuỗi cung ứng — tồn kho' } },
  { src: erpFinance, w: 1440, h: 900, caption: { en: 'Finance & accounting dashboard', vi: 'Dashboard Tài chính – Kế toán' } },
]

function Erp() {
  return <Shots shots={erpShots} />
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
