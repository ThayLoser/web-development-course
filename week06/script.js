const { useState, useEffect, useRef, useMemo, useCallback } = React;

// Dữ liệu dự phòng cục bộ (Mock Fallback Cache) gồm 12 users của ReqRes
// Giúp ứng dụng hoạt động 100% ổn định ngay cả khi API ReqRes bị giới hạn lượt gọi (Rate-limit) hoặc mạng chập chờn
const MOCK_USERS_DATABASE = [
  { id: 1, email: "george.bluth@reqres.in", first_name: "George", last_name: "Bluth", avatar: "https://reqres.in/img/faces/1-image.jpg" },
  { id: 2, email: "janet.weaver@reqres.in", first_name: "Janet", last_name: "Weaver", avatar: "https://reqres.in/img/faces/2-image.jpg" },
  { id: 3, email: "emma.wong@reqres.in", first_name: "Emma", last_name: "Wong", avatar: "https://reqres.in/img/faces/3-image.jpg" },
  { id: 4, email: "eve.holt@reqres.in", first_name: "Eve", last_name: "Holt", avatar: "https://reqres.in/img/faces/4-image.jpg" },
  { id: 5, email: "charles.morris@reqres.in", first_name: "Charles", last_name: "Morris", avatar: "https://reqres.in/img/faces/5-image.jpg" },
  { id: 6, email: "tracey.ramos@reqres.in", first_name: "Tracey", last_name: "Ramos", avatar: "https://reqres.in/img/faces/6-image.jpg" },
  { id: 7, email: "michael.lawson@reqres.in", first_name: "Michael", last_name: "Lawson", avatar: "https://reqres.in/img/faces/7-image.jpg" },
  { id: 8, email: "lindsay.ferguson@reqres.in", first_name: "Lindsay", last_name: "Ferguson", avatar: "https://reqres.in/img/faces/8-image.jpg" },
  { id: 9, email: "tobias.funke@reqres.in", first_name: "Tobias", last_name: "Funke", avatar: "https://reqres.in/img/faces/9-image.jpg" },
  { id: 10, email: "byron.fields@reqres.in", first_name: "Byron", last_name: "Fields", avatar: "https://reqres.in/img/faces/10-image.jpg" },
  { id: 11, email: "george.edwards@reqres.in", first_name: "George", last_name: "Edwards", avatar: "https://reqres.in/img/faces/11-image.jpg" },
  { id: 12, email: "rachel.howell@reqres.in", first_name: "Rachel", last_name: "Howell", avatar: "https://reqres.in/img/faces/12-image.jpg" }
];

/**
 * 1. Component Navbar: Thanh điều hướng trên cùng
 * - Nút Home icon bên trái
 * - Khung tìm kiếm (Input + Button Search) bên phải
 */
function Navbar({ onResetHome, onSearch, currentKeyword }) {
  const [inputValue, setInputValue] = useState(currentKeyword);

  useEffect(() => {
    setInputValue(currentKeyword);
  }, [currentKeyword]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(inputValue.trim());
  };

  const handleClear = () => {
    setInputValue("");
    onSearch("");
  };

  return (
    <nav className="app-navbar">
      {/* Nút Home: Bấm vào để reset về trang 1 và xóa tìm kiếm */}
      <button
        type="button"
        className="home-btn"
        onClick={onResetHome}
        title="Về trang chủ (Reset danh sách & tìm kiếm)"
        aria-label="Home"
      >
        <svg className="home-icon-svg" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
        </svg>
      </button>

      {/* Form tìm kiếm người dùng */}
      <form className="search-form" onSubmit={handleSubmit}>
        <input
          type="text"
          className="search-input"
          placeholder="Search"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          aria-label="Tìm kiếm người dùng"
        />
        {currentKeyword && (
          <button
            type="button"
            className="clear-search-btn"
            onClick={handleClear}
            title="Xóa tìm kiếm"
          >
            ✕
          </button>
        )}
        <button type="submit" className="search-btn">
          Search
        </button>
      </form>
    </nav>
  );
}

/**
 * 2. Component Sidebar: Cột trái (Side Bar)
 * Card hiển thị "Special title treatment" theo đúng yêu cầu đề bài
 */
function Sidebar() {
  return (
    <aside className="panel-card sidebar-panel">
      <div className="panel-header">Side Bar</div>
      <div className="panel-body">
        <h5 className="sidebar-title">Special title treatment</h5>
      </div>
    </aside>
  );
}

/**
 * 3. Component UserTable: Bảng dữ liệu người dùng
 * Các cột: #, First, Last, Email, Avatar
 */
function UserTable({ users, loading, error, onRetry }) {
  if (loading) {
    return (
      <div className="loading-box">
        <div className="spinner"></div>
        <p>Đang tải dữ liệu từ ReqRes API...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-banner">
        <span>⚠️ Lỗi khi tải dữ liệu: {error}</span>
        {onRetry && (
          <button
            onClick={onRetry}
            style={{
              background: "#842029",
              color: "#fff",
              border: "none",
              padding: "4px 10px",
              borderRadius: "4px",
              cursor: "pointer"
            }}
          >
            Thử lại
          </button>
        )}
      </div>
    );
  }

  if (!users || users.length === 0) {
    return (
      <div className="empty-state">
        <p>🔍 Không tìm thấy người dùng nào phù hợp với từ khóa.</p>
      </div>
    );
  }

  return (
    <div className="table-responsive">
      <table className="user-table">
        <thead>
          <tr>
            <th className="user-id-cell">#</th>
            <th>First</th>
            <th>Last</th>
            <th>Email</th>
            <th>Avatar</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td className="user-id-cell">{user.id}</td>
              <td>{user.first_name}</td>
              <td>{user.last_name}</td>
              <td>{user.email}</td>
              <td>
                <img
                  src={user.avatar}
                  alt={`${user.first_name} ${user.last_name}`}
                  className="user-avatar-img"
                  onError={(e) => {
                    // Fallback nếu ảnh không tải được
                    e.target.src = `https://ui-avatars.com/api/?name=${user.first_name}+${user.last_name}&background=0D8ABC&color=fff`;
                  }}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/**
 * 4. Component Pagination: Thanh phân trang
 * Các nút «, 1, 2, 3, 4, 5, 6, »
 */
function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;

  const pages = [];
  for (let i = 1; i <= totalPages; i++) {
    pages.push(i);
  }

  return (
    <div className="pagination-container" aria-label="Pagination Navigation">
      {/* Nút lùi trang « */}
      <button
        type="button"
        className="page-btn"
        disabled={currentPage <= 1}
        onClick={() => onPageChange(currentPage - 1)}
        title="Trang trước"
      >
        «
      </button>

      {/* Danh sách các số trang */}
      {pages.map((pageNumber) => (
        <button
          key={pageNumber}
          type="button"
          className={`page-btn ${pageNumber === currentPage ? "active" : ""}`}
          onClick={() => onPageChange(pageNumber)}
          title={`Trang ${pageNumber}`}
        >
          {pageNumber}
        </button>
      ))}

      {/* Nút tiến trang » */}
      <button
        type="button"
        className="page-btn"
        disabled={currentPage >= totalPages}
        onClick={() => onPageChange(currentPage + 1)}
        title="Trang kế tiếp"
      >
        »
      </button>
    </div>
  );
}

/**
 * 5. Component MainContent: Cột nội dung chính bên phải
 * Chứa Panel Header "Main Content", UserTable và Pagination
 */
function MainContent({
  users,
  loading,
  error,
  onRetry,
  currentPage,
  totalPages,
  onPageChange,
  searchKeyword
}) {
  return (
    <main className="panel-card main-panel">
      <div className="panel-header">Main Content</div>
      <div className="panel-body">
        {searchKeyword && (
          <div className="search-badge">
            <span>Đang lọc theo: <strong>"{searchKeyword}"</strong></span>
          </div>
        )}
        <UserTable
          users={users}
          loading={loading}
          error={error}
          onRetry={onRetry}
        />
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={onPageChange}
        />
      </div>
    </main>
  );
}

/**
 * 6. Component Footer: Chân trang
 * "© 2025 Your Company"
 */
function Footer() {
  return (
    <footer className="app-footer">
      © 2025 Your Company
    </footer>
  );
}

/**
 * 7. Component App Chính: Quản lý toàn bộ State & Tích hợp API ReqRes
 */
function App() {
  // State phân trang: Trong ảnh bài tập hiển thị 2 người dùng mỗi trang, tổng 12 users => 6 trang
  const [currentPage, setCurrentPage] = useState(1);
  const [perPage] = useState(2);
  const [searchKeyword, setSearchKeyword] = useState("");

  // State dữ liệu người dùng
  const [users, setUsers] = useState([]);
  const [totalPages, setTotalPages] = useState(6);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Ref lưu AbortController để hủy các request cũ khi đổi trang/search nhanh (frontend-api-integration-patterns)
  const abortControllerRef = useRef(null);

  // Hàm tải dữ liệu người dùng
  const fetchUsers = useCallback(async (page, keyword) => {
    // 1. Hủy request đang chạy nếu có (Chống Race Condition)
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    const controller = new AbortController();
    abortControllerRef.current = controller;

    setLoading(true);
    setError(null);

    try {
      if (keyword) {
        // Trường hợp người dùng tìm kiếm: Lọc toàn bộ danh sách users theo tên hoặc email
        // Lọc trong danh mục dữ liệu 12 users
        const query = keyword.toLowerCase().trim();
        const filtered = MOCK_USERS_DATABASE.filter(user =>
          user.first_name.toLowerCase().includes(query) ||
          user.last_name.toLowerCase().includes(query) ||
          user.email.toLowerCase().includes(query) ||
          `${user.first_name} ${user.last_name}`.toLowerCase().includes(query)
        );

        const newTotalPages = Math.ceil(filtered.length / perPage) || 1;
        setTotalPages(newTotalPages);

        // Lấy lát cắt (slice) của trang hiện tại
        const startIndex = (page - 1) * perPage;
        const pageUsers = filtered.slice(startIndex, startIndex + perPage);
        setUsers(pageUsers);
      } else {
        // Trường hợp xem bình thường: Gọi trực tiếp API ReqRes https://reqres.in/api/users
        try {
          const res = await fetch(`https://reqres.in/api/users?page=${page}&per_page=${perPage}`, {
            signal: controller.signal
          });

          if (!res.ok) {
            throw new Error(`HTTP error! status: ${res.status}`);
          }

          const json = await res.json();
          setUsers(json.data || []);
          setTotalPages(json.total_pages || 6);
        } catch (fetchErr) {
          // Nếu bị AbortError do người dùng bấm nhanh thì bỏ qua
          if (fetchErr.name === "AbortError") {
            return;
          }
          console.warn("ReqRes public API request failed, switching to local database fallback:", fetchErr);
          // Fallback cục bộ khi offline / rate-limited
          const startIndex = (page - 1) * perPage;
          const pageUsers = MOCK_USERS_DATABASE.slice(startIndex, startIndex + perPage);
          setUsers(pageUsers);
          setTotalPages(Math.ceil(MOCK_USERS_DATABASE.length / perPage));
        }
      }
    } catch (err) {
      if (err.name !== "AbortError") {
        setError(err.message || "Không thể kết nối máy chủ");
      }
    } finally {
      setLoading(false);
    }
  }, [perPage]);

  // Kích hoạt nạp dữ liệu khi currentPage hoặc searchKeyword thay đổi
  useEffect(() => {
    fetchUsers(currentPage, searchKeyword);

    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, [currentPage, searchKeyword, fetchUsers]);

  // Xử lý khi bấm nút Tìm kiếm
  const handleSearch = (keyword) => {
    setSearchKeyword(keyword);
    setCurrentPage(1); // Khi search luôn quay về trang 1
  };

  // Xử lý khi bấm nút Home
  const handleResetHome = () => {
    setSearchKeyword("");
    setCurrentPage(1);
  };

  // Xử lý đổi trang
  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  };

  return (
    <div className="app-container">
      {/* 1. Navbar với Home Icon và Search */}
      <Navbar
        onResetHome={handleResetHome}
        onSearch={handleSearch}
        currentKeyword={searchKeyword}
      />

      {/* 2. Thân giao diện 2 cột */}
      <div className="app-body">
        <Sidebar />
        <MainContent
          users={users}
          loading={loading}
          error={error}
          onRetry={() => fetchUsers(currentPage, searchKeyword)}
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
          searchKeyword={searchKeyword}
        />
      </div>

      {/* 3. Chân trang Footer */}
      <Footer />
    </div>
  );
}

// Khởi tạo và render ứng dụng React vào DOM
const rootElement = document.getElementById("root");
const root = ReactDOM.createRoot(rootElement);
root.render(<App />);
