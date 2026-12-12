import reactIcon from '../assets/tech/react.svg'
import jsIcon from '../assets/tech/javascript.svg'
import nodeIcon from '../assets/tech/nodejs.svg'
import pythonIcon from '../assets/tech/python.svg'
import javaIcon from '../assets/tech/java.svg'
import mysqlIcon from '../assets/tech/mysql.svg'
import postgresIcon from '../assets/tech/postgresql.svg'
import dockerIcon from '../assets/tech/docker.svg'
import gitIcon from '../assets/tech/git.svg'

// All portfolio content lives here, so updating the CV never touches the components.
// A value is either a plain string (same in every language) or { en, vi }.

export const profile = {
  name: 'Bui Binh Duong',
  shortName: 'Duong Bui',
  initials: 'DB',
  role: { en: 'Software Developer', vi: 'Lập trình viên phần mềm' },
  location: { en: 'Hanoi, Vietnam', vi: 'Hà Nội, Việt Nam' },
  email: 'duong.binhbui2602@gmail.com',
  phone: '+84 353 948 466',
  phoneHref: 'tel:+84353948466',
  github: 'https://github.com/Biduo2602',
  githubLabel: 'github.com/Biduo2602',
  linkedin: 'https://www.linkedin.com/in/b%C3%B9i-b%C3%ACnh-d%C6%B0%C6%A1ng-232986259/',
  linkedinLabel: 'linkedin.com/in/bùi-bình-dương',
  cv: { en: '/Bui-Binh-Duong-CV.pdf', vi: '/Bui-Binh-Duong-CV-VI.pdf' },
  // Put a portrait at public/avatar.jpg — the About section falls back to initials if it is missing.
  avatar: '/avatar.jpg',
  year: '2026',
}

export const ui = {
  nav: {
    about: { en: 'About', vi: 'Giới thiệu' },
    skills: { en: 'Skills', vi: 'Kỹ năng' },
    experience: { en: 'Experience', vi: 'Kinh nghiệm' },
    projects: { en: 'Projects', vi: 'Dự án' },
    contact: { en: 'Contact', vi: 'Liên hệ' },
  },
  downloadCv: { en: 'Download CV', vi: 'Tải CV' },
  openToWork: { en: 'Open to Software Developer roles', vi: 'Sẵn sàng cho vị trí Lập trình viên' },
  heroKicker: { en: 'Software Developer', vi: 'Software Developer' },
  heroBy: { en: 'by', vi: 'bởi' },
  heroTagline: {
    en: 'Full-stack web · REST APIs · SQL databases · High-availability infrastructure',
    vi: 'Web full-stack · REST API · Cơ sở dữ liệu SQL · Hạ tầng sẵn sàng cao',
  },
  marquee: ['BUI BINH DUONG', '2026', 'PORTFOLIO', 'SOFTWARE DEVELOPER'],
  aboutTitle: { en: 'About me', vi: 'Về tôi' },
  contactTitle: { en: 'Contact', vi: 'Liên hệ' },
  educationTitle: { en: 'Education', vi: 'Học vấn' },
  techTitle: { en: 'Tech stack', vi: 'Công nghệ' },
  languagesTitle: { en: 'Languages', vi: 'Ngôn ngữ' },
  interestsTitle: { en: 'Interests', vi: 'Sở thích' },
  leadershipTitle: { en: 'Leadership', vi: 'Hoạt động' },
  experienceBand: { en: 'Experience', vi: 'Kinh nghiệm' },
  projectsBand: { en: 'Projects', vi: 'Dự án' },
  projectsKicker: { en: 'Portfolio', vi: 'Portfolio' },
  role: { en: 'Role', vi: 'Vai trò' },
  type: { en: 'Type', vi: 'Hình thức' },
  stack: { en: 'Stack', vi: 'Công nghệ' },
  viewCode: { en: 'View code', vi: 'Xem mã nguồn' },
  privateRepo: { en: 'Client project · private code', vi: 'Dự án khách hàng · mã nguồn riêng' },
  contactBandTop: { en: "Let's build", vi: 'Cùng xây' },
  contactBandBottom: { en: 'something', vi: 'sản phẩm' },
  contactText: {
    en: "I'm looking for a Software Developer position where I can build reliable products end-to-end. If my profile fits your team, I'd love to talk.",
    vi: 'Tôi đang tìm vị trí Lập trình viên phần mềm để xây dựng sản phẩm từ đầu đến cuối. Nếu hồ sơ của tôi phù hợp với đội ngũ của bạn, rất mong được trao đổi.',
  },
  sayHello: { en: 'Send me an email', vi: 'Gửi email cho tôi' },
  emailVia: { en: 'Write to me with', vi: 'Gửi email bằng' },
  emailApp: { en: 'Mail app on this device', vi: 'Ứng dụng email trên máy' },
  emailCopy: { en: 'Copy', vi: 'Sao chép' },
  emailCopied: { en: 'Email address copied', vi: 'Đã sao chép địa chỉ email' },
  emailSubject: { en: 'Job opportunity for Bui Binh Duong', vi: 'Cơ hội việc làm cho Bùi Bình Dương' },
  rights: { en: 'Designed & built with React + Vite', vi: 'Thiết kế & lập trình bằng React + Vite' },
  backToTop: { en: 'Back to top', vi: 'Lên đầu trang' },
}

export const about = {
  text: {
    en: "I'm Bui Binh Duong, a software developer who graduated with Distinction in Information Technology from Thang Long University (GPA 8.6/10). Through two hands-on internships — IT Support at Prostech and Dev Intern at Rozitek — I've worked across frontend and backend on real projects: building REST APIs, designing databases and deploying server infrastructure at the VinFast Hai Phong factory.",
    vi: 'Tôi là Bùi Bình Dương — lập trình viên phần mềm, tốt nghiệp loại Giỏi ngành Công nghệ Thông tin tại Đại học Thăng Long (GPA 8.6/10). Qua hai vị trí thực tập — IT Support tại Prostech và Dev Intern tại Rozitek — tôi đã làm cả Frontend lẫn Backend trên dự án thực tế: xây dựng REST API, thiết kế cơ sở dữ liệu và triển khai hạ tầng server tại nhà máy VinFast Hải Phòng.',
  },
  points: [
    {
      label: { en: 'Strengths', vi: 'Điểm mạnh' },
      text: {
        en: 'I work independently across several stacks (React, Python, MySQL/PostgreSQL) and think in systems. I communicate well with clients: I have worked with them directly, written technical documentation and presented solutions to enterprise partners.',
        vi: 'Làm việc độc lập trên nhiều tech stack (React, Python, MySQL/PostgreSQL), tư duy hệ thống tốt. Giao tiếp tốt: từng làm việc trực tiếp với khách hàng, soạn tài liệu kỹ thuật và trình bày giải pháp cho đối tác doanh nghiệp.',
      },
    },
    {
      label: { en: 'Improving', vi: 'Đang cải thiện' },
      text: {
        en: 'As a fresher, my experience with large-scale software is still limited, so I am actively studying design patterns, clean code and Agile/Scrum.',
        vi: 'Là Fresher nên kinh nghiệm với phần mềm quy mô lớn còn hạn chế; tôi đang chủ động học design pattern, clean code và quy trình Agile/Scrum.',
      },
    },
    {
      label: { en: 'Goal', vi: 'Mục tiêu' },
      text: {
        en: 'Follow a long-term path to become a full-stack developer who brings real value to the team and the project.',
        vi: 'Xây dựng lộ trình dài hạn để trở thành Fullstack Developer, đóng góp giá trị thực cho đội nhóm và dự án.',
      },
    },
  ],
  stats: [
    { value: '8.6', unit: '/10', label: { en: 'GPA · Distinction', vi: 'GPA · loại Giỏi' } },
    { value: '2+', unit: { en: 'yrs', vi: 'năm' }, label: { en: 'Industry experience', vi: 'Kinh nghiệm đi làm' } },
    { value: '70', unit: '%', label: { en: 'Less manual data entry', vi: 'Giảm nhập liệu thủ công' } },
    { value: '4', unit: '', label: { en: 'Featured projects', vi: 'Dự án tiêu biểu' } },
  ],
}

export const education = {
  degree: { en: 'Bachelor of Science in Information Technology', vi: 'Cử nhân Công nghệ Thông tin' },
  school: { en: 'Thang Long University, Hanoi', vi: 'Đại học Thăng Long, Hà Nội' },
  graduated: { en: 'Graduated Feb 2026 — Distinction', vi: 'Tốt nghiệp 02/2026 — loại Giỏi' },
  gpa: { en: 'GPA 8.6/10 · Merit Scholarship for Excellent Academic Performance', vi: 'GPA 8.6/10 · Học bổng Khuyến khích học tập loại Xuất sắc' },
  coursework: [
    { en: 'Data Structures & Algorithms', vi: 'Cấu trúc dữ liệu & Giải thuật' },
    { en: 'Object-oriented Programming', vi: 'Lập trình hướng đối tượng' },
    { en: 'Software Development', vi: 'Phát triển phần mềm' },
    { en: 'Web Development', vi: 'Phát triển Web' },
    { en: 'Introduction to Computing', vi: 'Nhập môn Tin học' },
  ],
}

// Tech logos: original-colour SVGs from Devicon (MIT, see src/assets/tech/LICENSE-devicon.txt).
export const techTiles = [
  { name: 'React', icon: reactIcon },
  { name: 'JavaScript', icon: jsIcon },
  { name: 'Node.js', icon: nodeIcon },
  { name: 'Python', icon: pythonIcon },
  { name: 'Java', icon: javaIcon },
  { name: 'MySQL', icon: mysqlIcon },
  { name: 'PostgreSQL', icon: postgresIcon },
  { name: 'Docker', icon: dockerIcon },
  { name: 'Git', icon: gitIcon },
]

export const skillGroups = [
  {
    title: { en: 'Backend', vi: 'Backend' },
    items: ['RESTful API design', 'Node.js / Express', 'Python', 'OOP', 'HTTP & Authentication', 'DS & Algorithms'],
  },
  {
    title: { en: 'Frontend', vi: 'Frontend' },
    items: ['React', 'Next.js', 'JavaScript', 'HTML', 'CSS', 'Responsive UI'],
  },
  {
    title: { en: 'Data & Infra', vi: 'Dữ liệu & Hạ tầng' },
    items: ['MySQL', 'PostgreSQL', 'Docker', 'Linux', 'Patroni + etcd', 'HAProxy', 'Keepalived'],
  },
  {
    title: { en: 'Tools', vi: 'Công cụ' },
    items: ['Git / GitHub', 'VS Code', 'Jira', 'Streamlit', 'WordPress', 'Google Apps Script', 'Figma'],
  },
]

export const languages = [
  { name: { en: 'Vietnamese', vi: 'Tiếng Việt' }, level: { en: 'Native', vi: 'Bản ngữ' } },
  { name: { en: 'English', vi: 'Tiếng Anh' }, level: { en: 'Fluent', vi: 'Thành thạo' } },
  { name: 'TOEIC (L&R)', level: { en: 'In progress', vi: 'Đang ôn thi' } },
]

export const interests = [
  { en: 'New frameworks', vi: 'Framework mới' },
  { en: 'System design', vi: 'Thiết kế hệ thống' },
  { en: 'AI tools', vi: 'Công cụ AI' },
  { en: 'Graphic design', vi: 'Thiết kế đồ họa' },
  { en: 'Sports', vi: 'Thể thao' },
]

export const leadership = [
  {
    when: '2022 – 2025',
    title: { en: 'Vice President', vi: 'Phó Chủ nhiệm' },
    org: { en: 'IT Club (TLIT) — Thang Long University', vi: 'CLB Công nghệ thông tin (TLIT) — ĐH Thăng Long' },
    note: {
      en: 'Member → Head of Communications (2023) → Vice President (2024). Organised Chao Khoa orientation and the TFI (Tools For Idea) competition.',
      vi: 'Thành viên → Trưởng ban Truyền thông (2023) → Phó Chủ nhiệm (2024). Tổ chức Chào Khóa và cuộc thi TFI (Tools For Idea).',
    },
  },
  {
    when: { en: '2022 – Present', vi: '2022 – nay' },
    title: { en: 'Design Collaborator', vi: 'Cộng tác viên thiết kế' },
    org: { en: 'FTU Internal Newsletter — Foreign Trade University', vi: 'Bản tin nội bộ FTU — ĐH Ngoại thương' },
    note: {
      en: 'Layout and visual design with Adobe Illustrator & Photoshop for the Communications Department.',
      vi: 'Dàn trang và thiết kế hình ảnh bằng Adobe Illustrator & Photoshop cho Phòng Truyền thông.',
    },
  },
]

export const experience = [
  {
    when: { en: 'Feb 2026 – Oct 2026', vi: '02/2026 – 10/2026' },
    company: 'Rozitek Intralogistic Solution Co., Ltd',
    role: 'DevOps',
    place: { en: 'Hanoi, Vietnam', vi: 'Hà Nội' },
    points: [
      {
        en: 'Designed and built a **Label Management System** with **Python** and **MySQL** — relational schema, label-lifecycle business logic and CRUD operations — replacing manual Excel-based processes.',
        vi: 'Thiết kế và xây dựng **Hệ thống quản lý nhãn** bằng **Python** và **MySQL** — thiết kế CSDL quan hệ, nghiệp vụ vòng đời nhãn và các thao tác CRUD — thay thế quy trình thủ công trên Excel.',
      },
      {
        en: 'Supported the **high-availability** server setup and middleware configuration for the **VinFast AMR** project at the Hai Phong factory: Keepalived (VRRP), Patroni + etcd and HAProxy.',
        vi: 'Tham gia dựng máy chủ **sẵn sàng cao (HA)** và cấu hình middleware cho dự án **VinFast AMR** tại nhà máy Hải Phòng: Keepalived (VRRP), Patroni + etcd và HAProxy.',
      },
      {
        en: 'Ran **client-facing technical meetings** on the HA architecture and prepared System Architecture documents and requirements for customer approval.',
        vi: 'Chủ trì **họp kỹ thuật với khách hàng** về kiến trúc HA; soạn tài liệu Kiến trúc hệ thống và yêu cầu kỹ thuật để khách hàng phê duyệt.',
      },
    ],
    tags: ['Python', 'MySQL', 'Linux', 'PostgreSQL', 'HAProxy'],
  },
  {
    when: { en: 'Mar 2024 – Jan 2026', vi: '03/2024 – 01/2026' },
    company: 'Prostech Vietnam Technology Co., Ltd',
    role: 'IT Support',
    place: { en: 'Hanoi, Vietnam', vi: 'Hà Nội' },
    points: [
      {
        en: 'Automated marketing workflows with **Google Apps Script (JavaScript)** to sync leads from website forms and bulk-upload products — cutting manual data entry by an estimated **70%**.',
        vi: 'Tự động hóa quy trình Marketing bằng **Google Apps Script (JavaScript)**: đồng bộ lead từ form website và đăng sản phẩm hàng loạt — giảm khoảng **70%** thời gian nhập liệu thủ công.',
      },
      {
        en: 'Developed and optimised the company website **prostech.vn** on WordPress with PHP, JavaScript, HTML and CSS — customising plugins and UI/UX to improve **page speed** and user experience.',
        vi: 'Phát triển và tối ưu website công ty **prostech.vn** trên WordPress với PHP, JavaScript, HTML, CSS — tùy biến plugin và UI/UX để cải thiện **tốc độ tải trang** và trải nghiệm người dùng.',
      },
      {
        en: 'Managed company **IT infrastructure** — domain, hosting, servers and hardware — and resolved technical issues for staff across all departments.',
        vi: 'Quản lý **hạ tầng CNTT** của công ty — tên miền, hosting, máy chủ, thiết bị — và xử lý sự cố kỹ thuật cho nhân viên mọi phòng ban.',
      },
    ],
    tags: ['JavaScript', 'Apps Script', 'WordPress', 'PHP'],
  },
]

export const projects = [
  {
    id: 'bookstore',
    category: { en: 'Full-stack web app', vi: 'Ứng dụng web full-stack' },
    title: 'Online Bookstore',
    role: { en: 'Frontend Developer', vi: 'Frontend Developer' },
    type: { en: 'Team project', vi: 'Dự án nhóm' },
    summary: {
      en: 'An e-commerce web app for selling books: a REST API backend in Node.js/Express and a responsive React storefront with product listing and cart.',
      vi: 'Ứng dụng thương mại điện tử bán sách: backend REST API bằng Node.js/Express và giao diện React responsive với danh sách sản phẩm và giỏ hàng.',
    },
    points: [
      {
        en: 'RESTful endpoints for products, cart, orders and user authentication.',
        vi: 'Các endpoint RESTful cho sản phẩm, giỏ hàng, đơn hàng và xác thực người dùng.',
      },
      {
        en: 'Responsive React UI with dynamic product listing and cart management.',
        vi: 'Giao diện React responsive, danh sách sản phẩm động và quản lý giỏ hàng.',
      },
    ],
    stack: ['Node.js', 'Express', 'MongoDB', 'React', 'JavaScript', 'HTML', 'CSS'],
    repo: 'https://github.com/Biduo2602/book-store-web',
  },
  {
    id: 'labels',
    category: { en: 'Full-stack · Internal tool', vi: 'Full-stack · Công cụ nội bộ' },
    title: 'Product Label Management',
    role: { en: 'Full-stack Developer', vi: 'Full-stack Developer' },
    type: { en: 'Solo project', vi: 'Dự án cá nhân' },
    summary: {
      en: 'Software that replaces Excel-based label handling: I designed the whole backend — schema, CRUD services, business logic — and a Streamlit web UI for operators.',
      vi: 'Phần mềm thay thế việc quản lý nhãn bằng Excel: tôi tự thiết kế toàn bộ backend — CSDL, dịch vụ CRUD, nghiệp vụ — và giao diện web Streamlit cho người vận hành.',
    },
    points: [
      {
        en: 'Normalised MySQL schema; Python CRUD for label templates, print jobs and history logs.',
        vi: 'CSDL MySQL chuẩn hóa; CRUD bằng Python cho mẫu nhãn, lệnh in và lịch sử.',
      },
      {
        en: 'Barcode / QR generation and GoLabel (.cmd) export implemented as backend services.',
        vi: 'Sinh mã vạch / QR và xuất file GoLabel (.cmd) dưới dạng dịch vụ backend.',
      },
    ],
    stack: ['Python', 'MySQL', 'Streamlit'],
    repo: 'https://github.com/DuongBui-PTA/label-management-module',
  },
  {
    id: 'erp',
    category: { en: 'Frontend · Business app', vi: 'Frontend · Ứng dụng doanh nghiệp' },
    title: 'ERP Management System',
    role: { en: 'Frontend Developer · BA', vi: 'Frontend Developer · BA' },
    type: { en: 'Team project', vi: 'Dự án nhóm' },
    summary: {
      en: 'A multi-module ERP web app. I analysed business workflows to write functional specs per module, then built a modular frontend with reusable UI components.',
      vi: 'Ứng dụng web ERP nhiều phân hệ. Tôi phân tích quy trình nghiệp vụ để viết đặc tả chức năng cho từng phân hệ, rồi xây frontend dạng module với các component dùng lại được.',
    },
    points: [
      {
        en: 'Functional specifications for Inventory, Sales and HR modules.',
        vi: 'Đặc tả chức năng cho các phân hệ Kho, Bán hàng và Nhân sự.',
      },
      {
        en: 'Modular React architecture with shared components and fast navigation.',
        vi: 'Kiến trúc React dạng module, component dùng chung, điều hướng nhanh.',
      },
    ],
    stack: ['Next.js', 'React', 'Vite', 'JavaScript'],
    repo: 'https://github.com/ArsNeonci/ERP-KLTN/tree/feature-frontend-hrm',
  },
  {
    id: 'vinfast',
    category: { en: 'Infrastructure · High availability', vi: 'Hạ tầng · Sẵn sàng cao' },
    title: 'VinFast AMR — HA Middleware',
    role: { en: 'DevOps', vi: 'DevOps' },
    type: { en: 'Rozitek client project', vi: 'Dự án khách hàng tại Rozitek' },
    summary: {
      en: 'High-availability setup for the middleware that connects AMR robot-management software to ESP32 hardware at the VinFast Hai Phong factory.',
      vi: 'Dựng hạ tầng sẵn sàng cao cho lớp middleware kết nối phần mềm quản lý robot AMR với phần cứng ESP32 tại nhà máy VinFast Hải Phòng.',
    },
    points: [
      {
        en: 'Keepalived (VRRP) virtual-IP failover, Patroni + etcd PostgreSQL cluster, HAProxy load balancing.',
        vi: 'Chuyển IP ảo bằng Keepalived (VRRP), cụm PostgreSQL Patroni + etcd, cân bằng tải HAProxy.',
      },
      {
        en: 'End-to-end failover testing, architecture docs and technical proposals presented to VinFast.',
        vi: 'Kiểm thử chuyển đổi dự phòng end-to-end, viết tài liệu kiến trúc và trình bày đề xuất kỹ thuật với VinFast.',
      },
    ],
    stack: ['Linux', 'Keepalived', 'Patroni', 'etcd', 'HAProxy', 'PostgreSQL'],
    repo: null,
  },
]
