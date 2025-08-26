const slideshow = document.querySelector(".slideshow");
const prev = document.querySelector(".btn-1");
const next = document.querySelector(".btn-2");
const slides = Array.from(document.querySelectorAll(".slide-item"));
const track = document.querySelector(".track");

const firstSlide = slides[0].cloneNode(true);
const lastSlide = slides.at(-1).cloneNode(true);

//Constant
const PREV = -1;
const NEXT = 1;

const originLength = 6;

slides.unshift(lastSlide);
slides.push(firstSlide);

track.appendChild(firstSlide);
track.prepend(lastSlide);

let currentIndex = 1;
let canControl = true; // Biến quyết định xem có next/prev tiếp được hay không

setSlidePosition(true);

function callNewIndex(step) {
    currentIndex = (currentIndex + step + slides.length) % slides.length;
    //Lắng nghe transtion kết thúc
    track.ontransitionend = () => {
        //Nếu ở slide cuối
        if (currentIndex > originLength) {
            currentIndex = currentIndex - originLength;
            setSlidePosition(true);
        }

        //Nếu ở slide đầu
        if (currentIndex === 0) {
            currentIndex = currentIndex + originLength;
            setSlidePosition(true);
        }

        //Cho phép prev/next
        canControl = true;
    };
    setSlidePosition();
}

function setSlidePosition(instant = false) {
    if (!instant) {
        //Vô hiệu hóa prev/next khi thay đổi slide có transition
        canControl = false;
    }
    track.style.transition = instant ? "none" : "ease 0.5s";
    track.style.translate = `${currentIndex * 100 * -1}%`;

    initPagination();
    updatePagination();
}

prev.addEventListener("click", (e) => {
    if (!canControl) return; //Thoát hàm nếu không được phép prev/next
    callNewIndex(PREV);
});

next.addEventListener("click", (e) => {
    if (!canControl) return; //Thoát hàm nếu không được phép prev/next
    callNewIndex(NEXT);
});

let autoPlayId;

function enableAutoPlay() {
    autoPlayId = setInterval(() => {
        callNewIndex(NEXT);
    }, 3000);
}
enableAutoPlay();

function stopAutoPlay() {
    clearInterval(autoPlayId);
}

slideshow.addEventListener("mouseenter", () => {
    stopAutoPlay();
});

slideshow.addEventListener("mouseleave", () => {
    enableAutoPlay();
});

function initPagination() {
    const dots = document.querySelectorAll(".dot");
    dots.forEach((dot, index) => {
        dot.addEventListener("click", () => {
            if (!canControl) return;

            stopAutoPlay();
            // lấy realIndex hiện tại
            let realIndex = currentIndex - 1;
            if (currentIndex === 0) realIndex = originLength - 1;
            if (currentIndex === originLength + 1) realIndex = 0;

            const step = index - realIndex;
            callNewIndex(step);

            enableAutoPlay();
        });
    });
}

function updatePagination() {
    const dots = document.querySelectorAll(".dot");

    let realIndex = currentIndex - 1;

    if (currentIndex === 0) {
        realIndex = originLength - 1;
    }

    if (currentIndex === originLength + 1) {
        realIndex = 0;
    }

    dots.forEach((dot, index) => {
        dot.classList.toggle("active", index === realIndex);
    });

    dots.forEach((dot, index) => {
        dot.addEventListener("click", () => {
            if (!canControl) return;
            const step = index - realIndex;
            callNewIndex(step);
        });
    });
}
