/* =====================================================
   TEST DATA (GIẢ LẬP DỮ LIỆU PHẦN MỀM)
   ===================================================== */

const TEST_EMPLOYEE = {
  hoTen: "Sơn Tùng M-TP",
  maNV: "0123456",
  donVi: "NSIP Phòng Công Nghệ Thông Tin",
  gioiTinh: "Nam",
  ngaySinh: "15/07/1994",
  avatar: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQqXdZT1zOrau2ln2pZgUNpo2OoWi9zmKvZBw&s"
};

/* =====================================================
   RENDER FUNCTION (PHẦN MỀM SẼ GỌI SAU NÀY)
   ===================================================== */

function renderEmployeeInfo(data) {
  if (!data) return;

  // Text info
  document.getElementById("hoTen").textContent = data.hoTen || "—";
  document.getElementById("maNV").textContent = data.maNV || "—";
  document.getElementById("donVi").textContent = data.donVi || "—";
  document.getElementById("gioiTinh").textContent = data.gioiTinh || "—";
  document.getElementById("ngaySinh").textContent = data.ngaySinh || "—";

  // Avatar
  const img = document.getElementById("empAvatar");
  const placeholder = document.getElementById("avatarPlaceholder");

  if (data.avatar) {
    img.src = data.avatar;
    img.hidden = false;
    placeholder.hidden = true;
  } else {
    img.hidden = true;
    placeholder.hidden = false;
  }
}

/* =====================================================
   TEST ACTION (NÚT LOAD)
   ===================================================== */

function loadTestData() {
  renderEmployeeInfo(TEST_EMPLOYEE);
}

/* =====================================================
   INIT – TRẠNG THÁI BAN ĐẦU
   ===================================================== */

document.addEventListener("DOMContentLoaded", () => {
  // đảm bảo trạng thái rỗng lúc mới vào
  renderEmployeeInfo({
    hoTen: "—",
    maNV: "—",
    donVi: "—",
    gioiTinh: "—",
    ngaySinh: "—"
  });

  console.log("🧪 Test info-card ready. Click 'Load dữ liệu test'");
});

/* =====================================================
   EXPORT (CHO PHẦN MỀM GỌI SAU NÀY)
   ===================================================== */
window.renderEmployeeInfo = renderEmployeeInfo;
window.loadTestData = loadTestData;
