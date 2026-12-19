let announcements = [
    "EXTRA 5% OFF AND FREE SHIPPING ON ALL ONLINE PAYMENTS*",
    "FREE RETURNS AND EXCHANGES",
    "SOLVE YOUR QUERIES FASTER! SEND US A 'HI' ON WHATSAPP AT 8792968173",
    "⚡️ 1-DAY EXPRESS DELIVERY IN BANGALORE, DELHI NCR & KOLKATA! *TnC Applied",
    "🚚 2-DAY DELIVERY IN MUMBAI, PUNE, HYDERABAD, CHENNAI, CHANDIGARH & LUCKNOW!"
];

let index = 0;

setInterval(function () {

    $("#header-text").fadeOut(500, function () {

        index++;

        if (index >= announcements.length) {
            index = 0;
        }

        $(this).text(announcements[index]).fadeIn(500);

    });

}, 3000);

$("#openSearch").click(function () {

    $("#searchOverlay").slideDown(250);

});

$("#closeSearch").click(function () {

    $("#searchOverlay").slideUp(250);

});



$("#searchInput").on("input", function () {

    if ($(this).val().trim() !== "") {
        $("#clearBtn").show();
    }
    else {
        $("#clearBtn").hide();
    }

});

$("#clearBtn").click(function () {

    $("#searchInput").val("");

    $(this).hide();

    $("#searchInput").focus();

});
let hideTimer;
const menus = {

    new: `
<div class="row">

    <div class="col-md-2">
        <p>Men's New Arrivals</p>
        <p>Women's New Arrivals</p>
        <p>Kid's New Arrivals</p>
        <p>PUMA x SUPERKICKS</p>
    </div>

    <div class="col-md-2">
        <p>PUMA x RCB</p>
        <p>NITRO ⚡</p>
        <p>Ballet Flats</p>
        <p>Run Clubs</p>
    </div>

</div>
`,

    sports: `
<div class="row">

    <div class="col">
        <h5>Running</h5>
        <p>Running Store</p>
        <p>NITRO™ ⚡</p>
        <p>Road Running</p>
        <p>Race Day</p>
        <p>Trail Running</p>
        <p>Track & Field</p>
        <p>Clothing</p>
        <p>Accessories</p>
    </div>

    <div class="col">
        <h5>Training</h5>
        <p>Gym Wear</p>
        <p>PUMA x HYROX</p>
        <p>Shoes</p>
        <p>Gym Bags & Accessories</p>
        <p>Training Store</p>
        <p>Yoga</p>
    </div>

    <div class="col">
        <h5>Football</h5>
        <p>Bengaluru FC</p>
        <p>Manchester City FC</p>
        <p>Portugal</p>
        <p>AC Milan</p>
        <p>BVB</p>
        <p>Mumbai City FC</p>
        <p>Turf Trainers</p>
        <p>Football Store</p>
    </div>

    <div class="col">
        <h5>Cricket</h5>
        <p>PUMA x RCB</p>
        <p>PUMA x Delhi Capitals</p>
        <p>Cricket Shoes</p>
        <p>Clothing</p>
        <p>Accessories</p>
        <p>Cricket Store</p>
    </div>

    <div class="col">
        <h5>Basketball</h5>
        <p>Shoes</p>
        <p>Clothing</p>
    </div>

    <div class="col">
        <h5>Badminton</h5>
        <p>Non-Marking Shoes</p>
        <p>Badminton Clothing</p>
    </div>

</div>
`,

    men: `
<div class="row">

    <div class="col">
        <p style="color:#A78B55;font-weight:bold;">New & Trending</p>
        <p style="color:#d14c1f;font-weight:bold;">Sale</p>
    </div>

    <div class="col">
        <h5>Highlights</h5>
        <p>PUMA x RCB</p>
        <p>Classics</p>
        <p>Fade Nitro</p>
        <p>Speedcat</p>
        <p>Palermo</p>
        <p>NITRO™</p>
    </div>

    <div class="col">
        <h5>Shoes</h5>
        <p>Sneakers</p>
        <p>Running</p>
        <p>Motorsport</p>
        <p>Walking</p>
        <p>Training & Gym</p>
        <p>Football</p>
        <p>Cricket</p>
        <p>Basketball</p>
    </div>

    <div class="col">
        <h5>Clothing</h5>
        <p>T-Shirts & Jerseys</p>
        <p>Pants & Joggers</p>
        <p>Jackets</p>
        <p>Sweatshirts</p>
        <p>Shorts</p>
        <p>Tracksuits</p>
    </div>

    <div class="col">
        <h5>Accessories</h5>
        <p>Bags & Backpacks</p>
        <p>Caps & Beanies</p>
        <p>Wallets</p>
        <p>Socks</p>
        <p>Water Bottles</p>
    </div>

    <div class="col">
        <h5>Sports</h5>
        <p>Running</p>
        <p>Training & Gym</p>
        <p>Football</p>
        <p>Cricket</p>
        <p>Basketball</p>
        <p>Badminton</p>
    </div>

</div>
`,

    women: `
<div class="row">

    <div class="col">
        <p style="color:#A78B55;font-weight:bold;">New & Trending</p>
        <p style="color:#d14c1f;font-weight:bold;">Sale</p>
    </div>

    <div class="col">
        <h5>Highlights</h5>
        <p>Ballet Flats</p>
        <p>Classics</p>
        <p>Fade Nitro</p>
        <p>Speedcat</p>
        <p>Palermo</p>
        <p>NITRO™</p>
    </div>

    <div class="col">
        <h5>Shoes</h5>
        <p>Sneakers</p>
        <p>Running</p>
        <p>Sandals & Slides</p>
        <p>Walking</p>
        <p>Training & Gym</p>
        <p>Ballerinas</p>
    </div>

    <div class="col">
        <h5>Clothing</h5>
        <p>T-Shirts & Tops</p>
        <p>Jackets</p>
        <p>Sweatshirts</p>
        <p>Pants & Tights</p>
        <p>Sports Bras</p>
        <p>Dresses & Skirts</p>
    </div>

    <div class="col">
        <h5>Accessories</h5>
        <p>Bags</p>
        <p>Backpacks</p>
        <p>Caps</p>
        <p>Wallets</p>
        <p>Socks</p>
    </div>

    <div class="col">
        <h5>Sports</h5>
        <p>Running</p>
        <p>Training</p>
        <p>Yoga</p>
        <p>Badminton</p>
        <p>Basketball</p>
    </div>

</div>
`,

    motorsport: `
<div class="row">

    <div class="col-md-2">
        <p>Motorsport Store</p>
        <p>Scuderia Ferrari</p>
        <p>BMW M Motorsport</p>
        <p>McLAREN</p>
    </div>

    <div class="col-md-2">
        <p>FORMULA 1</p>
        <p>Aston Martin Aramco F1 Team</p>
        <p>Porsche Legacy</p>
        <p>Porsche Design</p>
    </div>

    <div class="col-md-2">
        <p>Shoes</p>
        <p>Clothing</p>
        <p>Accessories</p>
    </div>

</div>
`,

    lifestyle: `
<div class="row">

    <div class="col-md-2">
        <p class="featured-link">Sneaker Store</p>
        <p class="featured-link">Travel Store</p>
        <p class="featured-link">Elevated Essentials</p>
        <p class="featured-link">Urban Utility</p>
        <p class="featured-link">Speedcat Style Guide</p>
        <p class="featured-link">Shoes</p>
        <p class="featured-link">Clothing</p>
        <p class="featured-link">Sneaker Finder</p>
    </div>

    <div class="col-md-3">
        <h5>Icons</h5>
        <p>Classics</p>
        <p>Speedcat</p>
        <p>Palermo</p>
        <p>Suede</p>
    </div>

    <div class="col-md-4">
        <h5>Collaborations</h5>
        <p>PUMA x AHLUWALIA</p>
        <p>PUMA x SUPERKICKS</p>
        <p>PUMA x POKEMON</p>
        <p>PUMA x J.L-A.L</p>
        <p>FENTY x PUMA</p>
        <p>PUMA x GABBY'S DOLLHOUSE</p>
        <p>A$AP ROCKY x PUMA</p> 
    </div>

</div>
`,

    kids: `
<div class="row">

    <div class="col">
        <p class="featured-link">New & Trending</p>
        <p style="color:#d14c1f;font-weight:bold;">Sale</p>
        <p class="featured-link">School Store</p>
        <p class="featured-link">PUMA x PAW</p>
        <p class="featured-link">PATROL</p>
        <p class="featured-link">PUMA x GABY'S</p>
        <p class="featured-link">DOLLHOUSE</p>
    </div>

    <div class="col">
        <h5>Shop by Age</h5>
        <p>Babies & Toddlers</p>
        <p>Little Kids</p>
        <p>Big Kids & Youth</p>
    </div>

    <div class="col">
        <h5>Shoes</h5>
        <p>Sneakers</p>
        <p>Sports Shoes</p>
        <p>Sandals & Slides</p>
    </div>

    <div class="col">
        <h5>Clothing</h5>
        <p>T-Shirts</p>
        <p>Pants & Shorts</p>
        <p>Sweatshirts</p>
    </div>  
</div>
`,

    sale: `
<div class="row">

    <div class="col-md-2">
        <p>Gymwear Under ₹2000</p>
        <p>Sneakers Under ₹3000</p>
        <p>Running Shoes Under ₹3000</p>
    </div>

    <div class="col-md-2">
        <h5>Men's Sale</h5>
        <p>Shoes</p>
        <p>Clothing</p>
        <p>Accessories</p>
    </div>

    <div class="col-md-2">
        <h5>Women's Sale</h5>
        <p>Shoes</p>
        <p>Clothing</p>
        <p>Accessories</p>
    </div>

    <div class="col-md-2">
        <h5>Kid's Sale</h5>
        <p>Shoes</p>
        <p>Clothing</p>
        <p>Accessories</p>
    </div>

</div>
`
};

const mobileCategories = [
    { title: "New", key: "new" },
    { title: "Sports", key: "sports" },
    { title: "Men", key: "men" },
    { title: "Women", key: "women" },
    { title: "Motorsport", key: "motorsport" },
    { title: "Lifestyle", key: "lifestyle" },
    { title: "Kids", key: "kids" },
    { title: "Sale", key: "sale" }
];
function showMenu(menuKey, element) {

    clearTimeout(hideTimer);

    $(".nav-link")
        .removeClass("active-menu");

    $(element)
        .addClass("active-menu");

    $("#megaMenu")
        .html(menus[menuKey])
        .stop()
        .slideDown(150);
}
$("#newLink").mouseenter(function () {
    showMenu("new", this);
});

$("#sportsLink").mouseenter(function () {
    showMenu("sports", this);
});

$("#menLink").mouseenter(function () {
    showMenu("men", this);
});

$("#womenLink").mouseenter(function () {
    showMenu("women", this);
});

$("#motorsportLink").mouseenter(function () {
    showMenu("motorsport", this);
});

$("#lifestyleLink").mouseenter(function () {
    showMenu("lifestyle", this);
});

$("#kidsLink").mouseenter(function () {
    showMenu("kids", this);
});

$("#saleLink").mouseenter(function () {
    showMenu("sale", this);
});

$("#megaMenu").mouseenter(function () {

    clearTimeout(hideTimer);

});

$("#menuWrapper").mouseleave(function () {

    $("#megaMenu")
        .stop()
        .slideUp(150);

    $(".nav-link")
        .removeClass("active-menu");

});

// trending slider
const slider = $("#productSlider");

function updateButtons() {

    const scrollLeft = slider.scrollLeft();

    const maxScroll =
        slider[0].scrollWidth -
        slider[0].clientWidth;

    if (scrollLeft <= 5) {
        $("#leftBtn").hide();
    }
    else {
        $("#leftBtn").show();
    }

    if (scrollLeft >= maxScroll - 5) {
        $("#rightBtn").hide();
    }
    else {
        $("#rightBtn").show();
    }
}

$("#rightBtn").click(function () {

    slider[0].scrollBy({
        left: 310,
        behavior: "smooth"
    });

});

$("#leftBtn").click(function () {

    slider[0].scrollBy({
        left: -310,
        behavior: "smooth"
    });

});

slider.on("scroll", updateButtons);

updateButtons();


$("#userIcon").click(function () {

    $("#userDropdown").toggle();

});

$(document).click(function (e) {

    if (
        !$(e.target).closest("#userIcon").length &&
        !$(e.target).closest("#userDropdown").length
    ) {
        $("#userDropdown").hide();
    }

});



// Mobile and Tablet Responsive
$("#mobileSearch").click(function () {

    $("#searchOverlay").fadeIn();

});

$("#mobileUserIcon").click(function (e) {

    e.preventDefault();

    $("#mobileUserDropdown").toggle();

});

$(document).click(function (e) {

    if (
        !$(e.target).closest("#mobileUserIcon").length &&
        !$(e.target).closest("#mobileUserDropdown").length
    ) {
        $("#mobileUserDropdown").hide();
    }

});


function buildMobileMenu() {

    let html = "";

    mobileCategories.forEach(item => {

        html += `
        <div
            class="mobile-menu-item"
            data-menu="${item.key}"
        >
            <span>${item.title}</span>
            <i class="bi bi-chevron-right"></i>
        </div>
        `;
    });

    $("#mobileMainMenu").html(html);
}


$("#menuBtn").click(function () {

    buildMobileMenu();

    $("#mobileSubMenu")
        .hide()
        .html("");

    $("#mobileMainMenu").show();

    $("#mobileMenuOverlay").fadeIn();

});

$(document).on(
    "click",
    ".mobile-menu-item",
    function () {

        const key =
            $(this).data("menu");

        const title = $(this).find("span").text();

        const page = `${key}.html`;

        $("#mobileSubMenu").html(`
            <div class="mobile-back-row">

                <div class="mobile-back">
                    <i class="bi bi-chevron-left"></i>
                </div>

                <a href="${page}" class="mobile-menu-heading">
                    ${title}
                </a>

            </div>

            ${menus[key]}
        `);

        $("#mobileMainMenu").hide();

        $("#mobileSubMenu").show();

    }
);

$(document).on(
    "click",
    ".mobile-back",
    function () {

        $("#mobileSubMenu").hide();

        $("#mobileMainMenu").show();

    }
);

$("#closeMobileMenu").click(function () {

    $("#mobileMenuOverlay").fadeOut();

});


$(document).on("click", ".footer-head", function () {

    const body = $(this).next(".footer-body");

    $(".footer-body")
        .not(body)
        .stop(true, true)
        .slideUp(250);

    $(".footer-head")
        .not(this)
        .removeClass("active");

    body.stop(true, true).slideToggle(250);

    $(this).toggleClass("active");

});