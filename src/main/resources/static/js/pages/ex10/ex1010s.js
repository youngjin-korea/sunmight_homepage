let table;

document.addEventListener("DOMContentLoaded", function () {
  table = new Tabulator("#order-table", {
    ajaxConfig: "GET",
    layout: "fitColumns",
    headerHozAlign: "center",
    movableColumns: true,
    pagination: "local",
    paginationSize: 30,
    paginationSizeSelector: [10, 20, 50, 100],
    paginationCounter: "rows",
    height: "600px",
    placeholder: "주문한 내용이 없습니다.",

    ajaxResponse: function (url, params, response) {
      console.log("응답값: ", response);
      return response;
    },

    columns: [
      { title: "NO", formatter: "rownum", hozAlign: "center", width: 75 },
      { title: "거래처", field: "custNm", width: 170 },
      {
        title: "주문일자",
        field: "soYmd",
        hozAlign: "center",
        formatter: dateFormatter,
        width: 130,
      },
      { title: "PO NO", field: "poNo", width: 170 },
      { title: "주문번호", field: "soNo", hozAlign: "center", width: 170 },
      { title: "주문구분", field: "soNm", hozAlign: "center", width: 170 },
      { title: "SEQ", field: "soSeq", hozAlign: "center", width: 170 },
      { title: "ITEM", field: "itemGbnNm", hozAlign: "center", width: 170 },
      { title: "GRIT", field: "gritNm", hozAlign: "center", width: 170 },
      { title: "BRAND", field: "brandNm", hozAlign: "center", width: 170 },
      { title: "규격", field: "itemType", width: 170 },
      { title: "TYPE", field: "typeNm", hozAlign: "center", width: 170 },
      { title: "JOINT", field: "jointCd", width: 170 },
      {
        title: "수량",
        field: "soQty",
        hozAlign: "right",
        formatter: "money",
        formatterParams: { thousand: ",", precision: 0 },
        width: 170,
      },
      {
        title: "단가",
        field: "soPri",
        hozAlign: "right",
        formatter: "money",
        formatterParams: { thousand: ",", precision: 4 },
        width: 170,
      },
      {
        title: "금액",
        field: "soAmt",
        formatter: "money",
        formatterParams: { thousand: ",", precision: 2 },
        hozAlign: "right",
        width: 170,
      },
      { title: "JOINT수", field: "jointCnt", hozAlign: "center", width: 170 },
      { title: "HOLE", field: "hole", hozAlign: "center", width: 170 },
      {
        title: "신규",
        field: "newYn",
        formatter: "tickCross",
        hozAlign: "center",
        width: 50,
      },
      {
        title: "승인",
        field: "confirmYn",
        formatter: "tickCross",
        hozAlign: "center",
        width: 50,
      },
      {
        title: "인상일자",
        field: "upYmd",
        formatter: dateFormatter,
        hozAlign: "center",
        width: 130,
      },
      {
        title: "SQM",
        field: "soSqm",
        formatter: "money",
        formatterParams: {
          thousand: ",", // 천 단위 구분자
          precision: 6, // 소수점 이하 자리수
        },
        hozAlign: "right",
        width: 170,
      },
      {
        title: "LNM",
        field: "soLnm",
        formatter: "money",
        formatterParams: {
          thousand: ",", // 천 단위 구분자
          precision: 6, // 소수점 이하 자리수
        },
        hozAlign: "right",
        width: 170,
      },
      { title: "최종거래처", field: "outCustNm", width: 170 },
      { title: "Description", field: "description", width: 170 },
      { title: "비고", field: "remark", width: 170 },
      { title: "PART NO", field: "sunPartNo", width: 170 },
      { title: "거래처 PART NO", field: "custPartNo", width: 170 },
      { title: "거래처 ITEM", field: "custItemCd", width: 170 },
      { title: "거래처 BRAND", field: "custBrandCd", width: 170 },
      { title: "거래처 GRIT", field: "custGritCd", width: 170 },
      { title: "거래처 규격", field: "custItemType", width: 170 },
    ],
  });

  table.on("rowDblClick", function (e, row) {
    // 여기에 더블 클릭 시 실행할 코드 작성
    const soNo = row.getData().soNo;
    console.log("더블 클릭한 행의 데이터 주문번호:", soNo);
    window.location.href = `/ex10/w_ex1010-update/${soNo}`;
  });

  // dataList 입력값 hidden 태그에 저장하는 이벤트 로직 함수
  dataListNameToCode("itemNm", "itemList", "itemCd");
  dataListNameToCode("gritNm", "gritList", "gritCd");
  dataListNameToCode("typeNm", "typeList", "typeCd");
  dataListNameToCode("soCdNm", "soCdNmList", "soCd");

  // 폼 조회 버튼 클릭 시
  clickSearchButton();

  // Excel 다운로드
  document.getElementById("download-excel").addEventListener("click", () => {
    table.download("xlsx", "orders.xlsx", { sheetName: "Orders" });
    console.log("엑셀다운 눌림");
  });

  // PDF 다운로드
  document.getElementById("download-pdf").addEventListener("click", () => {
    table.download("pdf", "orders.pdf", {
      orientation: "landscape",
      title: "주문 목록",
    });
  });
}); // DOMContentLoaded END

/*
    ================
    함수 분리
    ================
*/
// Date 포맷터 함수
function dateFormatter(cell, formatterParams) {
  const value = cell.getValue();
  if (value && typeof value === "string" && value.length === 8) {
    const formatted =
      value.slice(0, 4) + "-" + value.slice(4, 6) + "-" + value.slice(6, 8);
    return formatted;
  }
  return value ?? "";
}

/*
<label class="form-label">TYPE</label>
<input list="typeList" type="text" id="typeNm" class="form-control" placeholder="TYPE 입력"/>
<datalist id="typeList">
    <option th:each="item:${typeList}"
        th:value="${item.name}"
        th:data-code="${item.code}"></option>
</datalist>
*/
// dataList value 이름으로 선택 및 입력을 하고, 입력하면 이벤트로 실제로 코드 값을 담는 hidden 테그에 값을 넘겨서 처리하는 함수
function dataListNameToCode(inputId, datalistId, hiddenTagId) {
  return document
    .getElementById(inputId)
    .addEventListener("input", function (e) {
      const inputValue = e.target.value;
      const datalist = document.getElementById(datalistId).options;

      let matched = false;

      for (let i = 0; i < datalist.length; i++) {
        if (datalist[i].value === inputValue) {
          // data-code 속성에서 가져옴
          const code = datalist[i].dataset.code;
          document.getElementById(hiddenTagId).value = code;
          matched = true;
          break;
        }
      }
      // 입력값이 datalist에 없으면 hidden도 비움
      if (!matched) {
        document.getElementById(hiddenTagId).value = "";
      }
    });
}

// ========================
// 폼 조회 버튼 클릭 시
// ========================
function clickSearchButton() {
  return document
    .getElementById("searchBtn")
    .addEventListener("click", function (e) {
      e.preventDefault();

      const formData = new FormData(document.getElementById("searchForm"));
      const params = {};
      // key - name속성 value -> 입력값
      formData.forEach((value, name) => {
        if (value !== null && value !== undefined && value !== "") {
          params[name] = value;
        }
      });

      // 기존 데이터 클리어
      table.clearData();
      table.setData("/ex10/api/w_ex1010s/all", params);
      console.log("검색조건: ", params);
    });
}
