let modalTable;

document.addEventListener("DOMContentLoaded", function () {
  // 모달 열기 버튼 클릭 시
  document
    .getElementById("btnCustModalOpen")
    .addEventListener("click", modalRendering);

  // 전역 함수: 모달에서 부모로 값 전달
  window.setCustomerValue = insertParentInput;

  // 동적 생성되는 모달의 submit 이벤트를 document에 위임
  $(document).on("submit", "#searchForm", function (e) {
    e.preventDefault();

    const form = $(this);
    const formData = form.serializeArray();
    const params = {};
    // FormData를 객체로 변환
    formData.forEach((item) => {
      if (item.value && item.value.trim() !== "") {
        params[item.name] = item.value.trim();
      }
    });

    // Tabulator 초기화 또는 데이터 갱신
    modalTable = new Tabulator("#modal-table", {
      layout: "fitColumns", // 컬럼 너비 자동 조절
      columnFit: true, // 모든 컬럼을 내용에 맞게 자동 너비 조절
      resizable: true, // 컬럼 크기 조절 가능
      headerHozAlign: "center",
      movableColumns: true,
      height: "700px",
      ajaxURL: "/api/customers",
      ajaxParams: params,
      ajaxConfig: "GET",
      ajaxParams: params,
      ajaxResponse: function (url, params, response) {
        console.log("🟢 서버 응답 데이터:", response);
        return response; // 반드시 이걸 리턴해야 데이터가 테이블에 렌더링됨
      },
      pagination: "local",
      paginationSize: 30,
      paginationSizeSelector: [10, 20, 30, 50, 100],
      paginationCounter: "rows",
      columns: [
        {
          title: "선택",
          width: 70,
          hozAlign: "center",
          formatter: function () {
            return '<button type="button" class="btn btn-sm btn-primary">선택</button>';
          },
          cellClick: function (e, cell) {
            const row = cell.getRow().getData();
            insertParentInput(row.custCd, row.custNm);
          },
        },
        {
          title: "NO",
          width: 75,
          hozAlign: "center",
          formatter: "rownum",
        },
        { title: "거래처코드", field: "custCd", width: 170 },
        { title: "거래처명", field: "custNm", width: 170 },
        { title: "화폐구분", field: "foreignCd", width: 170 },
        { title: "사업자등록번호", field: "regNo", width: 170 },
        { title: "주소", field: "saupjangAddr1", width: 170 },
        { title: "사업주명", field: "preNm", width: 170 },
        {
          title: "국내영업",
          field: "domesticYn",
          width: 170,
          hozAlign: "center",
          formatter: "tickCross",
        },
        {
          title: "해외(EU내)",
          field: "euInYn",
          width: 170,
          hozAlign: "center",
          formatter: "tickCross",
        },
        {
          title: "해외(EU외)",
          field: "euOutYn",
          width: 170,
          hozAlign: "center",
          formatter: "tickCross",
        },
        {
          title: "국내자재",
          field: "materialYn",
          width: 170,
          hozAlign: "center",
          formatter: "tickCross",
        },
        {
          title: "수입",
          field: "importYn",
          width: 170,
          hozAlign: "center",
          formatter: "tickCross",
        },
        { title: "지역1", field: "locCd1Nm", width: 170 },
        { title: "지역2", field: "locCd2Nm", width: 170 },
        {
          title: "신용금액",
          field: "creditAmt",
          width: 170,
          hozAlign: "right",
          formatter: "money",
          formatterParams: { thousand: ",", precision: 0 },
        },
        { title: "거래처명(일보)", field: "dailyCustNm", width: 170 },
      ],
    });

    console.log("🔍 모달 조회 조건:", params);
  });
});

// 모달 랜더링
function modalRendering() {
  // 서버에서 모달 HTML 동적으로 로딩
  $("#modalCustomer").load("/modal/customer", function () {
    const modal = new bootstrap.Modal(document.getElementById("custModal"));
    modal.show();
  });
}

// 부모 input 태그에 값 넣는 함수
function insertParentInput(code, name) {
  document.getElementById("custCdInput").value = code;
  document.getElementById("custNmInput").value = name;

  const modalEl = document.getElementById("custModal");
  const modalInstance = bootstrap.Modal.getInstance(modalEl);
  modalInstance.hide(); // 모달 닫기
}
