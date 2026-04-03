$(function () {

    // Line up スライド
    $(".lineup-slick").slick({
        arrows: false,
        centerMode: true,
        centerPadding: "100px",
        slidesToShow: 3,
        autoplay: true,
        autoplaySpeed: 4000,
        responsive: [
            {
                breakpoint: 768,
                settings: {
                    centerPadding: "50px",
                    slidesToShow: 1,
                },
            },
        ],
    });

    $(".question-inner").click(function () {
        $(this).toggleClass("open");
        $(this).find(".answer").slideToggle();
    });

    $(window).scroll(function () {
        // fadeinクラスに対して順に処理を行う
        $(".fadein").each(function () {
            // スクロールした距離
            let scroll = $(window).scrollTop();
            // fadeinクラスの要素までの距離
            let target = $(this).offset().top;
            // 画面の高さ
            let windowHeight = $(window).height();
            // fadeinクラスの要素が画面下にきてから200px通過した
            // したタイミングで要素を表示
            if (scroll > target - windowHeight + 200) {
                $(this).css("opacity", "1");
                $(this).css("transform", "translateY(0)");
            }
        });
    });

    $(window).scroll(function () {
        // fadeinクラスに対して順に処理を行う
        $(".feature-fadein").each(function () {
            // スクロールした距離
            let scroll = $(window).scrollTop();
            // fadeinクラスの要素までの距離
            let target = $(this).offset().top;
            // 画面の高さ
            let windowHeight = $(window).height();
            // fadeinクラスの要素が画面下にきてから200px通過した
            // したタイミングで要素を表示
            if (scroll > target - windowHeight + 200) {
                $(this).css("opacity", "1");
                $(this).css("transform", "translateY(0)");
            }
        });
    });

    $(".item").click(function () {
        $(this).addClass("open-modal");
    });

    $(".close-btn, .modal-bg").click(function (e) {
        e.stopPropagation(); // ← e を引数で受け取る
        $(".item").removeClass("open-modal");
    });

    let headerbg1 = $(".header-bg1");
    // 最初に画面が表示された時は、トップに戻るボタンを非表示に設定
    headerbg1.hide();

    // スクロールイベント（スクロールされた際に実行）
    $(window).scroll(function () {
        // スクロール位置が700pxを超えた場合
        if ($(window).scrollTop() > 400) {
            // トップに戻るボタンを表示する
            headerbg1.fadeIn();

            // スクロール位置が700px未満の場合
        } else {
            // トップに戻るボタンを非表示にする
            headerbg1.fadeOut();
        }
    });

    let headerbg2 = $(".header-bg2");
    // 最初に画面が表示された時は、トップに戻るボタンを非表示に設定
    headerbg2.hide();

    // スクロールイベント（スクロールされた際に実行）
    $(window).scroll(function () {
        // スクロール位置が700pxを超えた場合
        if ($(window).scrollTop() > 100) {
            // トップに戻るボタンを表示する
            headerbg2.fadeIn();

            // スクロール位置が700px未満の場合
        } else {
            // トップに戻るボタンを非表示にする
            headerbg2.fadeOut();
        }
    });

    $('header .bg').ripples({
    resolution: 400
});

});