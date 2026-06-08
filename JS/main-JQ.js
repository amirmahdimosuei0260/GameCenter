$(function () {
    $('#menu i').on('click', function (event) {
        $('#menu ul').toggleClass('right');
        $('#menu i').toggleClass('fa-close')
        event.stopPropagation()
    })
    $('body').on('click', function (event) {
        $('#menu ul').removeClass('right')
        $('#menu i').removeClass('fa-close')
    })
    $("#gotop").fadeOut()
    $(window).scroll(function () {
        if ($(window).scrollTop() > 0) {
            $('#menu').css('background-color', '#00000024');
            $('#menu').css('backdrop-filter', 'blur(8px)');
            $('#menu').css('transition', '.3s');
            $("#gotop").fadeIn()
        }
        else {
            $('#menu').css('background-color', 'rgba(0, 0, 0, 0)');
            $('#menu').css('backdrop-filter', '');
            $("#gotop").fadeOut()
        }
        let docheight = $(document).height();
        let winheight = $(window).height();
        let viowport = docheight - winheight;
        let scrroltop = $(window).scrollTop();
        let percent = (scrroltop / viowport) * 100
        $('#sitemap').css('width', percent + '%')
    })
    $("#gotop").on("click", function (event) {
        $('html,body').animate({ scrollTop: '0px' }, 1000)
    })

    let owl = $('.owl0');
    owl.owlCarousel({
        items: 6,
        loop: true,
        margin: 10,
        autoplay: true,
        autoplayTimeout: 8000,
        autoplayHoverPause: false,
        responsiveClass: true,
        responsive: {
            0: {
                items: 2,
                nav: true
            },
            600: {
                items: 2,
                nav: true,
            },
            900: {
                items: 2,
                nav: true,
            },
            1200: {
                items: 2,
                nav: true,
            }
        }
    });
    let owl1=$('.owl1')
    owl1.owlCarousel({
        items: 6,
        loop: true,
        margin: 10,
        autoplay: true,
        autoplayTimeout: 8000,
        autoplayHoverPause: false,
        responsiveClass: true,
        responsive: {
            0: {
                items: 2,
                nav: true
            },
            600: {
                items: 3,
                nav: true,
            },
            900: {
                items: 4,
                nav: true,
            },
            1200: {
                items: 5,
                nav: true,
            }
        }
    });
    
})
