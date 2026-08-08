// ==========================
// 화면
// ==========================

const screen1 = document.getElementById("screen1");
const screen2 = document.getElementById("screen2");
const screen3 = document.getElementById("screen3");
const screen4 = document.getElementById("screen4");
const screen5 = document.getElementById("screen5");
const screen6 = document.getElementById("screen6");


// ==========================
// 버튼
// ==========================

const startBtn = document.getElementById("startBtn");
const nextBtn = document.getElementById("nextBtn");
const finishShopping =
    document.getElementById("finishShopping");

const drawEventBtn =
    document.getElementById("drawEventBtn");

const resultBtn =
    document.getElementById("resultBtn");

const restartBtn = document.getElementById("restartBtn");


// ==========================
// 예산
// ==========================

let budget = 10320;

const budgetText =
    document.getElementById("budget");


//선택한 상품
let selectedItems = [];
let shoppingTotal = 0;

// ==========================
// 카드
// ==========================

const leftCard =
    document.getElementById("cardLeft");

const rightCard =
    document.getElementById("cardRight");

const leftImage =
    document.getElementById("leftImage");

const rightImage =
    document.getElementById("rightImage");


// ==========================
// 오늘의 나
// ==========================

let playerType = "";

let cards = [];


// ==========================
// 게임 시작
// ==========================

startBtn.addEventListener("click", () => {

    screen1.classList.add("hidden");

    screen2.classList.remove("hidden");

    shuffleCards();

});


// ==========================
// 카드 랜덤 배치
// ==========================

function shuffleCards() {

    cards = [

        {
            type: "통학생",
            image: "images/comuter-card.png"
        },

        {
            type: "자취생",
            image: "images/dorm-card.png"
        }

    ];


    // 카드 순서 랜덤 변경

    cards.sort(() => Math.random() - 0.5);


    // 이미지 넣기

    leftImage.src =
        cards[0].image;

    rightImage.src =
        cards[1].image;

}


// ==========================
// 왼쪽 카드 선택
// ==========================

leftCard.addEventListener("click", () => {

    chooseCard(
        leftCard,
        cards[0].type
    );

});


// ==========================
// 오른쪽 카드 선택
// ==========================

rightCard.addEventListener("click", () => {

    chooseCard(
        rightCard,
        cards[1].type
    );

});


// ==========================
// 카드 선택
// ==========================

function chooseCard(card, type) {

    // 이미 카드를 선택했다면
    // 다시 선택할 수 없음

    if (playerType !== "") {

        return;

    }


    playerType = type;


    // 카드 뒤집기

    card.classList.add("flip");


    // 다음 버튼 표시

    nextBtn.classList.remove("hidden");

}


// ==========================
// 카드 선택 후 다음
// ==========================

nextBtn.addEventListener("click", () => {

    screen2.classList.add("hidden");

    screen3.classList.remove("hidden");

    createLifeChoice();

});

// ==================================================
// STEP 3 : 오늘의 하루 선택
// ==================================================

const lifeTitle =
    document.getElementById("lifeTitle");

const lifeGuide =
    document.getElementById("lifeGuide");

const choiceBox =
    document.getElementById("choiceBox");


function createLifeChoice() {

    // 기존 선택지 삭제

    choiceBox.innerHTML = "";


    // ==================================================
    // 🚌 통학생
    // ==================================================

    if (playerType === "통학생") {

        lifeTitle.textContent =
            "🚌 학교는 가야지!";

        lifeGuide.innerHTML =
            "오늘은 학교에 가는 날입니다.<br>" +
            "어떻게 등교하시겠습니까?";


        choiceBox.innerHTML = `

            <button
                class="choiceBtn"
                data-cost="3000">

                🚌 대중교통 이용

                <br>

                (-3,000원)

            </button>


            <button
                class="choiceBtn"
                data-cost="0">

                😴 자체 휴강

                <br>

                (0원)

            </button>


            <button
                class="choiceBtn"
                data-cost="0">

                🚶🏻‍♀️ 걸어서 등교하기

                <br>

                (0원)

            </button>

        `;

    }


    // ==================================================
    // 🏠 자취생
    // ==================================================

    else if (playerType === "자취생") {

        lifeTitle.textContent =
            "🏠 오늘은 집에서!";

        lifeGuide.innerHTML =
            "오늘은 수업이 없어 집에서 하루를 보내는 날입니다.<br>" +
            "어떻게 하루를 보내시겠습니까?";


        choiceBox.innerHTML = `

            <button
                class="choiceBtn"
                data-cost="4000">

                🏠 인간다운 삶 유지

                <br>

                (전기/가스/수도 정상 사용)

                <br>

                (-4,000원)

            </button>


            <button
                class="choiceBtn"
                data-cost="1000">

                🥶 보일러/에어컨 끄고
                암흑 속에서 살기

                <br>

                (수도세만 납부, -1,000원)

            </button>


            <button
                class="choiceBtn"
                data-cost="1500">

                🏡 본가로 도망쳐서
                주말까지 버티기

                <br>

                (편도 차비 -1,500원)

            </button>

        `;

    }


    // ==================================================
    // 선택지 이벤트 연결
    // ==================================================

    addChoiceEvents();

}
// ==================================================
// 선택지 버튼 이벤트
// ==================================================

function addChoiceEvents() {

    const choiceBtns =
        document.querySelectorAll(".choiceBtn");


    choiceBtns.forEach(button => {

        button.addEventListener("click", () => {

            // 이미 선택한 경우
            if (button.classList.contains("selected")) {

                return;

            }


            // 모든 버튼 선택 해제

            choiceBtns.forEach(btn => {

                btn.classList.remove("selected");

            });


            // 현재 버튼 선택

            button.classList.add("selected");


            // 비용 가져오기

            const cost =
                Number(button.dataset.cost);


            // 예산 차감

            budget -= cost;


            // 예산 표시

            budgetText.textContent =
                budget.toLocaleString() + "원";


            // 잠시 후 장보기 화면

            setTimeout(() => {

                screen3.classList.add("hidden");

                screen4.classList.remove("hidden");

                createShoppingList();

            }, 500);

        });

    });

}


// ==================================================
// STEP 4 : 장보기 상품
// ==================================================

const shoppingItems = [

    // ==========================
    // 🍚 식비
    // ==========================

    {
        category: "🍚 식비",
        emoji: "🍚",
        name: "즉석밥",
        price: 1000
    },

    {
        category: "🍚 식비",
        emoji: "🍜",
        name: "라면",
        price: 1000
    },

    {
        category: "🍚 식비",
        emoji: "🥚",
        name: "계란 5개",
        price: 2000
    },

    {
        category: "🍚 식비",
        emoji: "🥬",
        name: "김치 1팩",
        price: 1500
    },

    {
        category: "🍚 식비",
        emoji: "🥛",
        name: "우유 1팩",
        price: 2000
    },

    {
        category: "🍚 식비",
        emoji: "🍙",
        name: "김밥 1줄",
        price: 3000
    },

    {
        category: "🍚 식비",
        emoji: "🍱",
        name: "편의점 도시락",
        price: 5000
    },

    {
        category: "🍚 식비",
        emoji: "🥤",
        name: "카페 음료",
        price: 3000
    },


    // ==========================
    // 🧻 생필품
    // ==========================

    {
        category: "🧻 생필품",
        emoji: "🧻",
        name: "휴지",
        price: 2500
    },

    {
        category: "🧻 생필품",
        emoji: "🧼",
        name: "물티슈",
        price: 1500
    },

    {
        category: "🧻 생필품",
        emoji: "🪥",
        name: "치약",
        price: 2000
    },

    {
        category: "🧻 생필품",
        emoji: "🪥",
        name: "칫솔",
        price: 1000
    },

    {
        category: "🧻 생필품",
        emoji: "🧴",
        name: "샴푸",
        price: 5000
    },


    // ==========================
    // 📚 학교생활
    // ==========================

    {
        category: "📚 학교생활",
        emoji: "🖨️",
        name: "프린트",
        price: 1000
    },

    {
        category: "📚 학교생활",
        emoji: "🖊️",
        name: "볼펜",
        price: 1500
    },

    {
        category: "📚 학교생활",
        emoji: "📓",
        name: "노트",
        price: 2000
    },


    // ==========================
    // 🎬 기타 소비
    // ==========================

    {
        category: "🎬 기타 소비",
        emoji: "🎬",
        name: "영화 관람",
        price: 7000
    },

    {
        category: "🎬 기타 소비",
        emoji: "🎮",
        name: "게임 결제",
        price: 3000
    },

    {
        category: "🎬 기타 소비",
        emoji: "☕",
        name: "카페 디저트",
        price: 4000
    }

];


// ==========================
// 장보기 목록
// ==========================

const shoppingList =
    document.getElementById("shoppingList");


// ==========================
// 상품 목록 만들기
// ==========================

function createShoppingList() {

    shoppingList.innerHTML = "";

    let currentCategory = "";


    shoppingItems.forEach((item) => {

        // 새로운 카테고리인지 확인

        if (item.category !== currentCategory) {

            currentCategory = item.category;


            shoppingList.innerHTML += `

                <div class="shoppingCategory">

                    <h2>
                        ${item.category}
                    </h2>

                    <div class="itemGrid">

                    </div>

                </div>

            `;

        }


        // 가장 최근에 만들어진 상품 영역

        const grids =
            shoppingList.querySelectorAll(
                ".itemGrid"
            );


        const currentGrid =
            grids[grids.length - 1];


        // 상품 카드 추가

        currentGrid.innerHTML += `

            <div class="itemCard">

                <div class="itemEmoji">

                    ${item.emoji}

                </div>


                <h3>

                    ${item.name}

                </h3>


                <p class="price">

                    ${item.price.toLocaleString()}원

                </p>


                <button
                    class="buyBtn"
                    onclick="buyItem(
                        ${item.price},
                        this
                    )">

                    담기

                </button>

            </div>

        `;

    });

}


// ==================================================
// 상품 담기
// ==================================================

function buyItem(price, button) {

    // ==========================
    // 예산 확인
    // ==========================

    if (price > budget) {

        alert("💸 예산이 부족합니다!");

        return;

    }


    // ==========================
    // 상품 정보 가져오기
    // ==========================

    const itemCard =
        button.parentElement;

    const itemName =
        itemCard.querySelector("h3").textContent;

    const itemEmoji =
        itemCard.querySelector(".itemEmoji").textContent;


    // ==========================
    // 선택한 상품 저장
    // ==========================

    selectedItems.push({

        name: itemName,

        emoji: itemEmoji,

        price: price

    });


    // ==========================
    // 장보기 금액 기록
    // ==========================

    shoppingTotal += price;


    // ==========================
    // 예산 차감
    // ==========================

    budget -= price;


    // ==========================
    // 예산 표시
    // ==========================

    budgetText.textContent =
        budget.toLocaleString() + "원";


    // ==========================
    // 버튼 변경
    // ==========================

    button.disabled = true;

    button.innerText = "담음 ✓";


    // ==========================
    // 카드 선택 표시
    // ==========================

    itemCard.classList.add(
        "selected"
    );

}


// ==================================================
// 장보기 완료
// ==================================================

finishShopping.addEventListener("click", () => {

    // ==========================
    // 장보기 화면 숨기기
    // ==========================

    screen4.classList.add("hidden");


    // ==========================
    // 돌발변수 화면 보여주기
    // ==========================

    screen5.classList.remove("hidden");

});

// ==================================================
// STEP 5 : 돌발변수
// ==================================================

const randomEvents = [

    {
        emoji: "☔",
        title: "갑자기 비가 내렸다!",
        description:
            "우산이 없어서 급하게 우산을 구매했습니다.",
        cost: -5000
    },


    {
        emoji: "🖨️",
        title: "갑자기 과제가 생겼다!",
        description:
            "과제 제출을 위해 프린트를 해야 합니다.",
        cost: -1000
    },

    {
        emoji: "🎁",
        title: "뜻밖의 용돈!",
        description:
            "휴대폰 케이스 안에 넣어뒀던 현금을 발견했다!",
        cost: 2000
    },

    {
        emoji: "💊",
        title: "갑자기 아프다...",
        description:
            "간단한 약을 구매했습니다.",
        cost: -3000
    },

    {
        emoji: "☕",
        title: "오늘은 내가 쏜다!",
        description:
            "친구가 고맙다며 카페 음료를 사줬습니다.",
        cost: 2000
    },

    {
        emoji: "🔌",
        title: "충전기가 필요하다!",
        description:
            "수업이 많이 남았는데 배터리가 없다...",
        cost: -3000
    }

];
// ==========================
// 돌발변수 뽑기
// ==========================

let selectedEvent = null;


drawEventBtn.addEventListener("click", () => {

    // ==========================
    // 랜덤 이벤트 선택
    // ==========================

    const randomIndex =
        Math.floor(
            Math.random() * randomEvents.length
        );


    selectedEvent =
        randomEvents[randomIndex];


    // ==========================
    // 카드 내용 표시
    // ==========================

    document.getElementById("eventEmoji")
        .textContent =
        selectedEvent.emoji;


    document.getElementById("eventTitle")
        .textContent =
        selectedEvent.title;


    document.getElementById("eventDescription")
        .textContent =
        selectedEvent.description;


    // ==========================
    // 금액 표시
    // ==========================

    const costText =
        selectedEvent.cost >= 0
            ? `+${selectedEvent.cost.toLocaleString()}원`
            : `${selectedEvent.cost.toLocaleString()}원`;

    // ==========================
    // 돌발변수 금액 반영
    // ==========================

    budget += selectedEvent.cost;


    // 예산 표시

    budgetText.textContent =
        budget.toLocaleString() + "원";

    document.getElementById("eventCost")
        .textContent =
        costText;


    // ==========================
    // 카드 뒤집기
    // ==========================

    document
        .getElementById("eventCard")
        .classList.add("flip");


    // ==========================
    // 뽑기 버튼 숨기기
    // ==========================

    drawEventBtn.classList.add(
        "hidden"
    );


    // ==========================
    // 결과 확인 버튼 표시
    // ==========================

    resultBtn.classList.remove(
        "hidden"
    );

});

// ==================================================
// STEP 6 : 최종 결과
// ==================================================

resultBtn.addEventListener("click", () => {

    // 돌발변수 화면 숨기기

    screen5.classList.add("hidden");


    // 결과 화면 보여주기

    screen6.classList.remove("hidden");


    // 영수증 만들기

    createReceipt();

});

function createReceipt() {

    const receiptItems =
        document.getElementById("receiptItems");


    const receiptTotal =
        document.getElementById("receiptTotal");


    const receiptEvent =
        document.getElementById("receiptEvent");


    const receiptEventCost =
        document.getElementById("receiptEventCost");


    const finalBudget =
        document.getElementById("finalBudget");


    // ==========================
    // 기존 내용 삭제
    // ==========================

    receiptItems.innerHTML = "";


    // ==========================
    // 구매 상품 표시
    // ==========================

    selectedItems.forEach(item => {

        receiptItems.innerHTML += `

            <div class="receipt-row">

                <span>
                    ${item.emoji}
                    ${item.name}
                </span>

                <span>
                    ${item.price.toLocaleString()}원
                </span>

            </div>

        `;

    });


    // ==========================
    // 장보기 합계
    // ==========================

    receiptTotal.textContent =
        shoppingTotal.toLocaleString() + "원";


    // ==========================
    // 돌발변수
    // ==========================

    receiptEvent.textContent =
        selectedEvent.emoji +
        " " +
        selectedEvent.title;


    const eventCost =
        selectedEvent.cost;


    receiptEventCost.textContent =
        eventCost >= 0
            ? "+" + eventCost.toLocaleString() + "원"
            : eventCost.toLocaleString() + "원";


    // ==========================
    // 최종 잔액
    // ==========================

    finalBudget.textContent =
        budget.toLocaleString() + "원";


    // ==========================
    // 성공 / 실패
    // ==========================

    const missionResult =
        document.getElementById("missionResult");


    if (budget >= 0) {

        missionResult.innerHTML = `

            <div class="success-result">

                🎉

                <h2>
                    미션 성공!
                </h2>

                <p>
                    주어진 예산 안에서<br>
                    하루를 살아냈습니다!
                </p>

            </div>

        `;

    }

    else {

        missionResult.innerHTML = `

            <div class="fail-result">

                😭

                <h2>
                    미션 실패!
                </h2>

                <p>
                    예산을 초과했습니다.<br>
                    최종 잔액이 0원 미만입니다.
                </p>

            </div>

        `;

    }

}