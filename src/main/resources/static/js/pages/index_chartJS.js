$(document).ready(function () {
    // 현재 날짜 기준 객체 생성
    const today = new Date();
    // 현재 년도 추출
    const thisYear = today.getFullYear();
    //작년 년도 추출
    const lastYear = thisYear - 1;

    // 작년 vs 올해 매출 추이 (선형 비교)
    new Chart(document.getElementById('salesCompareLineChart'), {
        type: 'line',
        data: {
            labels: ['1월', '2월', '3월', '4월', '5월', '6월', '7월', '8월', '9월', '10월', '11월', '12월'],
            datasets: [
                {
                    label: `${thisYear}년 매출`,
                    // 실제 데이터
                    data: [100, 130, 160, 140, 155, 180, 100, 130, 160, 140, 155, 180],
                    borderColor: '#6c757d',
                    backgroundColor: 'rgba(108, 117, 125, 0.1)',
                    tension: 0.3
                },
                {
                    label: `${lastYear}년 매출`,
                    // 실제 데이터
                    data: [120, 150, 180, 130, 170, 200, 100, 130, 160, 140, 155, 180],
                    borderColor: '#007bff',
                    backgroundColor: 'rgba(0, 123, 255, 0.1)',
                    tension: 0.3
                }
            ]
        },
        options: {
            responsive: true,
            plugins: {
                tooltip: {
                    mode: 'index',
                    intersect: false
                },
                legend: {
                    position: 'bottom'
                }
            },
            interaction: {
                mode: 'nearest',
                axis: 'x',
                intersect: false
            },
            scales: {
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: '단위: 백만원'
                    }
                }
            }
        }
    });

// 전년 대비 증감률 (%)
    new Chart(document.getElementById('growthChart'), {
        type: 'line',
        data: {
            labels: ['1월', '2월', '3월', '4월'],
            datasets: [{
                label: '증감률 (%)',
                data: [
                    ((120 - 100) / 100 * 100).toFixed(1), // 20%
                    ((150 - 130) / 130 * 100).toFixed(1), // 15.4%
                    ((180 - 160) / 160 * 100).toFixed(1), // 12.5%
                    ((130 - 140) / 140 * 100).toFixed(1)  // -7.1%
                ],
                borderColor: '#ff5733',
                backgroundColor: 'rgba(255, 87, 51, 0.1)',
                tension: 0.3
            }]
        },
        options: {
            responsive: true,
            plugins: {
                tooltip: {
                    callbacks: {
                        label: (context) => `${context.raw}%`
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: false,
                    ticks: {
                        callback: function (value) {
                            return value + '%';
                        }
                    }
                }
            }
        }
    });

// 월별 매출 추이
    new Chart(document.getElementById('salesChart'), {
        type: 'line',
        data: {
            labels: ['1월', '2월', '3월', '4월', '5월', '6월'],
            datasets: [{
                label: '매출액 (백만원)',
                data: [120, 150, 180, 130, 170, 200],
                borderColor: 'blue',
                backgroundColor: 'rgba(0, 0, 255, 0.1)',
                tension: 0.3
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: {beginAtZero: true}
            }
        }
    });

    // 부서별 처리 건수
    new Chart(document.getElementById('departmentChart'), {
        type: 'bar',
        data: {
            labels: ['영업부', '생산부', '품질부', '구매부'],
            datasets: [{
                label: '건수',
                data: [35, 50, 20, 45],
                backgroundColor: ['#007bff', '#28a745', '#ffc107', '#dc3545']
            }]
        },
        options: {
            responsive: true,
            indexAxis: 'y',
            scales: {
                x: {beginAtZero: true}
            }
        }
    });

    // 상태 비율
    new Chart(document.getElementById('statusChart'), {
        type: 'doughnut',
        data: {
            labels: ['진행중', '완료', '보류'],
            datasets: [{
                data: [45, 30, 25],
                backgroundColor: ['#17a2b8', '#28a745', '#6c757d']
            }]
        },
        options: {
            responsive: true
        }
    });

    // 작년 대비 월별 비교
    new Chart(document.getElementById('compareChart'), {
        type: 'bar',
        data: {
            labels: ['1월', '2월', '3월', '4월'],
            datasets: [
                {
                    label: '2024년',
                    data: [100, 130, 160, 140],
                    backgroundColor: '#007bff'
                },
                {
                    label: '2025년',
                    data: [120, 150, 180, 130],
                    backgroundColor: '#28a745'
                }
            ]
        },
        options: {
            responsive: true,
            scales: {
                y: {beginAtZero: true}
            }
        }
    });
})

// TODO ::
function getMonthlySalesByYearApi (year) {

}