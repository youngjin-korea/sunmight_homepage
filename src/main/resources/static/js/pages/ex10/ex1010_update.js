let selectedRow = null;

$(document).ready(function () {
    // handler
    const soNo = $("#order-detail-table").data("so-no");

    const table = new Tabulator("#order-detail-table", {
        ajaxURL: `/ex10/api/w_ex1010-update/${soNo}`,  // JSON API로 데이터 로드
        layout:"fitColumns",
        height: "500px",
        selectable: 1, // 동시에 하나만 선택 가능
        columns:[
            {title:"일련번호", field:"soSeq", width: 170},
            {title:"ITEM", field:"itemGbnNm", width: 170},
            {title:"GRIT", field:"gritNm", width: 170},
            {title:"BRAND", field:"brandNm", width: 170},
            {title:"규격", field:"itemType", width: 170},
            {title:"TYPE", field:"typeCd", width: 170},
            {title:"JOINT", field:"jointCd", width: 170},
            {title:"JOINT 수", field:"jointCnt", width: 170},
            {title:"수량", field:"soQty", width: 170},
            {title:"단가", field:"soPri", width: 170},
            {title:"금액", field:"soAmt", width: 170},
            // 안보이는 부분
            {title:"납기일자", field:"deliveryYmd", visible:false},
            {title:"최종거래처", field:"outCustNm", visible:false},
            {title:"SUN PART NO", field:"sunPartNo", visible:false},
            {title:"C PART NO", field:"custPartNo", visible:false},
            {title:"폭", field:"width", visible:false},
            {title:"폭단위", field:"widthUnitCd", visible:false},
            {title:"길이", field:"len", visible:false},
            {title:"길이단위", field:"lenUnitCd", visible:false},
            {title:"홀", field:"hole", visible:false},
            {title:"기존매출단가", field:"dcPri", visible:false},
            {title:"OFFER단가", field:"offerPri", visible:false},
            {title:"할인율1", field:"priRate1", visible:false},
            {title:"할인율2", field:"priRate2", visible:false},
            {title:"할인율3", field:"priRate3", visible:false},
            {title:"단가인상일", field:"upYmd", visible:false},
            {title:"단가기준번호", field:"dangaNo", visible:false},
            {title:"출하방법", field:"packCd", visible:false},
            {title:"PO NO2", field:"custSeq", visible:false},
            {title:"고객ITEM코드", field:"custItemCd", visible:false},
            {title:"고객GRIT코드", field:"custGritCd", visible:false},
            {title:"고객BRAND코드", field:"custBrandCd", visible:false},
            {title:"고객ITEM타입", field:"custItemType", visible:false},
            {title:"비고", field:"remark", visible:false},
            {title:"재고량", field:"curQty", visible:false},
            {title:"설명", field:"description", visible:false},
        ],
    });

    // 왼쪽 주문리스트 클릭시 이벤트 핸들러
    table.on("rowClick", function (e, row) {
        // 선택한 행 색주기
        if(selectedRow){
            selectedRow.getElement().classList.remove("table-primary");
        }
        // 새로운 행에 색상 추가
        row.getElement().classList.add("table-primary");
        selectedRow = row;

        // 1. 클릭된 행의 데이터 가져오기
        const rowData = row.getData();

    console.log("clicked row: ", rowData);

    // 2. 폼 필드에 데이터 채우기
    document.getElementById("soSeq").value = rowData.soSeq || "";
    document.getElementById("deliveryYmd").value = rowData.deliveryYmd || "";
    document.getElementById("outCustNm").value = rowData.outCustNm || "";
    document.getElementById("itemGbnNm").value = rowData.itemGbnNm || "";
    document.getElementById("sunPartNo").value = rowData.sunPartNo || "";
    document.getElementById("custPartNo").value = rowData.custPartNo || "";
    document.getElementById("gritNm").value = rowData.gritNm || "";
    document.getElementById("brandNm").value = rowData.brandNm || "";
    document.getElementById("typeCd").value = rowData.typeCd || "";
    document.getElementById("width").value = rowData.width || "";
    document.getElementById("widthUnitCd").value = rowData.widthUnitCd || "";
    document.getElementById("len").value = rowData.len || "";
    document.getElementById("lenUnitCd").value = rowData.lenUnitCd || "";
    document.getElementById("itemType").value = rowData.itemType || "";
    document.getElementById("jointCd").value = rowData.jointCd || "";
    document.getElementById("jointCnt").value = rowData.jointCnt || "";
    document.getElementById("hole").value = rowData.hole || "";
    document.getElementById("dcPri").value = rowData.dcPri || "";
    document.getElementById("offerPri").value = rowData.offerPri || "";
    document.getElementById("soQty").value = rowData.soQty || "";
    document.getElementById("soAmt").value = rowData.soAmt || "";
    document.getElementById("priRate1").value = rowData.priRate1 || "";
    document.getElementById("priRate2").value = rowData.priRate2 || "";
    document.getElementById("priRate3").value = rowData.priRate3 || "";
    document.getElementById("soPri").value = rowData.soPri || "";
    document.getElementById("upYmd").value = rowData.upYmd || "";
    document.getElementById("dangaNo").value = rowData.dangaNo || "";
    document.getElementById("packCd").value = rowData.packCd || "";
    document.getElementById("custSeq").value = rowData.custSeq || "";
    document.getElementById("custItemCd").value = rowData.custItemCd || "";
    document.getElementById("custGritCd").value = rowData.custGritCd || "";
    document.getElementById("custBrandCd").value = rowData.custBrandCd || "";
    document.getElementById("custItemType").value = rowData.custItemType || "";
    document.getElementById("description").value = rowData.description || "";
    document.getElementById("remark").value = rowData.remark || "";
    document.getElementById("curQty").value = rowData.curQty || "";
  });

  // '추가' 버튼 클릭 이벤트 핸들러
//  document.getElementById("insertButton").addEventListener("click", function () {
//    // saveChanges 함수를 호출하고 Tabulator 인스턴스를 인수로 전달합니다.
//    saveChanges(table);
//  });

  // "저장" 버튼 클릭 이벤트
  document.querySelector("#save-btn").addEventListener("click", function () {
    console.log("저장버튼 클릭")
    const formData = formToObject("#order-detail-form");
    console.log("수정 버튼 클릭! data=> ", formData);
  });

  // "삭제" 버튼 클릭 이벤트
  document.querySelector("#delete-btn").addEventListener("click", function () {
    // 선택된 행 삭제
    const selectedRow = orderDetailTable.getSelectedRows()[0];
    if (selectedRow) {
      selectedRow.delete();
      // 폼 필드 비우기
      document.getElementById("order-detail-form").reset();
    }
  });

  // "신규" 버튼 클릭 이벤트
//  document.querySelector("#create-btn").addEventListener("click", function () {
//    // 폼 필드 비우기
//    document.getElementById("order-detail-form").reset();
//
//    // Tabulator에 새로운 빈 행 추가
//    // 이 행은 나중에 폼에서 데이터를 입력하고 '입력' 버튼을 눌러 업데이트될 것입니다.
//    orderDetailTable.addRow({}, true);
//  });
}); // ready END

function formToObject (formId) {
    // FormData 객체 생성
    const formData = new FormData(document.querySelector(formId));
    // FormData -> 일반 객체 변환
    return Object.fromEntries(formData.entries());
}

// 추가버튼 함수
// 'table' 인수를 받아 Tabulator 인스턴스를 사용합니다.
function saveChanges(table) {
  const updatedData = table.getEditedRows();
  const newData = table.getData("new");
  const deletedData = table.getDeletedRows();

  // 서버에 데이터 전송
  if (updatedData.length > 0) {
    console.log("업데이트할 데이터:", updatedData);
    // 여기에 API 호출 로직을 추가하세요. (예: fetch, axios)
  }

  if (newData.length > 0) {
    console.log("추가할 데이터:", newData);
    // 여기에 API 호출 로직을 추가하세요.
  }

  if (deletedData.length > 0) {
    console.log("삭제할 데이터:", deletedData);
    // 여기에 API 호출 로직을 추가하세요.
  }

  // 모든 작업이 성공적으로 완료되면 테이블 히스토리 리셋
  table.clearHistory();
}
