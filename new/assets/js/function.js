(function ($) {
    "use strict";
	
	var $window = $(window); 
	var $body = $('body'); 

	/* Preloader Effect JS */
	$window.on("load", () => $(".preloader").fadeOut(600));
	
	/* Sticky Header JS */	
	if($('.active-sticky-header').length){
		
		$window.on('resize', function(){
			setHeaderHeight();
		});

		function setHeaderHeight(){
	 		$("header.main-header").css("height", $('header .header-sticky').outerHeight());
		}	
	
		$(window).on("scroll", function() {
			var fromTop = $(window).scrollTop();
			setHeaderHeight();
			var headerHeight = $('header .header-sticky').outerHeight()
			$("header .header-sticky").toggleClass("hide", (fromTop > headerHeight + 100));
			$("header .header-sticky").toggleClass("active", (fromTop > 600));
		});
	}

	/* GRSH Sticky Header */
	const $sisfHeader = $('#sisf-page-header');
	if ($sisfHeader.length) {
		$window.on('scroll', function () {
			$sisfHeader.toggleClass('grsh-sticky-active', $window.scrollTop() > 50);
		});
	}

	/* Mobile Menu Handling */
	const initialMenuItems = $('#menu > li').toArray();
	const initialMenu2Items = $('#menu2 > li').toArray();

	const handleMobileMenus = () => {
        const isMobile = $window.width() <= 768;
        const hasSlickNav = $(".slicknav_nav").length > 0;

        if (isMobile && !hasSlickNav) {
            $("#menu2").children().appendTo("#menu");
            $("#menu").slicknav({ label: "", prependTo: ".responsive-menu" });
        } else if (!isMobile && hasSlickNav) {
            $("#menu").slicknav("destroy");

            $("#menu > li").not(initialMenuItems).appendTo("#menu2");
            initialMenu2Items.forEach((item) => $(item).appendTo("#menu2"));
            initialMenuItems.forEach((item) => $(item).appendTo("#menu"));
        }
    };

	/* Run the function on page load */
    handleMobileMenus();
	
	if($(".orderby").length > 0 ) {
		$(".orderby").select2();  
	}
	let resizeTimeout;

	/* Re-run the function on window resize */
	$window.on("resize", function () {
		clearTimeout(resizeTimeout);
		resizeTimeout = setTimeout(handleMobileMenus, 200); // Delay execution
	});
	
	/* Scroll to Top */
    $(document).on("click", "a[href='#top']", function (e) {
        e.preventDefault();
        $("html, body").animate({ scrollTop: 0 }, "slow");
    });

	/* Initialize Swiper Sliders */
    const initSwiper = (selector, options) => {
        if ($(selector).length) {
            return new Swiper(selector, options);
        }
        return null;
    };

	const swiperOptions = {
        slidesPerView: 1,
        speed: 1000,
        spaceBetween: 10,
        loop: true,
        autoplay: { delay: 5000 },
    };

	initSwiper(".hero-slider-layout .swiper", {
        ...swiperOptions,
        autoplay: { delay: 4000 },
        pagination: { el: ".hero-pagination", clickable: true },
        navigation: { nextEl: ".swiper-button-next", prevEl: ".swiper-button-prev" },
    });

	/* Skill Bar */
	if ($('.skills-progress-bar').length) {
		$('.skills-progress-bar').waypoint(function() {
			$('.skillbar').each(function() {
				$(this).find('.count-bar').animate({
				width:$(this).attr('data-percent')
				},2000);
			});
		},{
			offset: '50%'
		});
	}

	/* Youtube Background Video JS */
	if ($('#herovideo').length) {
		var myPlayer = $("#herovideo").YTPlayer();
	}

	/* Audio JS */
	const player = new Plyr('#player');

	/* Init Counter */
	if ($('.counter').length) {
		$('.counter').counterUp({ delay: 6, time: 3000 });
	}

	/* Image Reveal Animation */
	if ($('.reveal').length) {
        gsap.registerPlugin(ScrollTrigger);
        let revealContainers = document.querySelectorAll(".reveal");
        revealContainers.forEach((container) => {
            let image = container.querySelector("img");
            let tl = gsap.timeline({
                scrollTrigger: {
                    trigger: container,
                    toggleActions: "play none none none"
                }
            });
            tl.set(container, {
                autoAlpha: 1
            });
            tl.from(container, 1, {
                xPercent: -100,
                ease: Power2.out
            });
            tl.from(image, 1, {
                xPercent: 100,
                scale: 1,
                delay: -1,
                ease: Power2.out
            });
        });
    }

	/* Text Effect Animation */
	if ($('.text-anime-style-1').length) {
		let staggerAmount 	= 0.05,
			translateXValue = 0,
			delayValue 		= 0.5,
		   animatedTextElements = document.querySelectorAll('.text-anime-style-1');
		
		animatedTextElements.forEach((element) => {
			let animationSplitText = new SplitText(element, { type: "chars, words" });
				gsap.from(animationSplitText.words, {
				duration: 1,
				delay: delayValue,
				x: 20,
				autoAlpha: 0,
				stagger: staggerAmount,
				scrollTrigger: { trigger: element, start: "top 85%" },
				});
		});		
	}
	
	if ($('.text-anime-style-2').length) {				
		let	 staggerAmount 		= 0.03,
			 translateXValue	= 20,
			 delayValue 		= 0.1,
			 easeType 			= "power2.out",
			 animatedTextElements = document.querySelectorAll('.text-anime-style-2');
		
		animatedTextElements.forEach((element) => {
			let animationSplitText = new SplitText(element, { type: "chars, words" });
				gsap.from(animationSplitText.chars, {
					duration: 1,
					delay: delayValue,
					x: translateXValue,
					autoAlpha: 0,
					stagger: staggerAmount,
					ease: easeType,
					scrollTrigger: { trigger: element, start: "top 85%"},
				});
		});		
	}
	
	if ($('.text-anime-style-3').length) {		
		let	animatedTextElements = document.querySelectorAll('.text-anime-style-3');
		
		 animatedTextElements.forEach((element) => {
			//Reset if needed
			if (element.animation) {
				element.animation.progress(1).kill();
				element.split.revert();
			}

			element.split = new SplitText(element, {
				type: "lines,words,chars",
				linesClass: "split-line",
			});
			gsap.set(element, { perspective: 400 });

			gsap.set(element.split.chars, {
				opacity: 0,
				x: "50",
			});

			element.animation = gsap.to(element.split.chars, {
				scrollTrigger: { trigger: element,	start: "top 90%" },
				x: "0",
				y: "0",
				rotateX: "0",
				opacity: 1,
				duration: 1,
				ease: Back.easeOut,
				stagger: 0.02,
			});
		});		
	}

	/* Parallaxie JS */
	var $parallaxie = $('.parallaxie');
	if($parallaxie.length && ($window.width() > 991))
	{
		if ($window.width() > 768) {
			$parallaxie.parallaxie({
				speed: 0.55,
				offset: 0,
			});
		}
	}

	/* Zoom Gallery Screenshot JS */
	$('.gallery-items').magnificPopup({
		delegate: 'a',
		type: 'image',
		closeOnContentClick: false,
		closeBtnInside: false,
		mainClass: 'mfp-with-zoom',
		image: {
			verticalFit: true,
		},
		gallery: {
			enabled: true
		},
		zoom: {
			enabled: true,
			duration: 300, // don't foget to change the duration also in CSS
			opener: function(element) {
			  return element.find('img');
			}
		}
	});

	/* Contact Form Validation JS */
	$("#contactForm").validator({ focus: false }).on("submit", function (event) {
        if (!event.isDefaultPrevented()) {
            event.preventDefault();
            submitForm("#contactForm", "form-process.html", contactFormSuccess);
        }
    });

	const submitForm = (formId, url, successCallback) => {
        const formData = $(formId).serialize();
        $.post(url, formData, (response) => {
			if (typeof response === "string" && response.trim() === "success") {
				successCallback();
			} else {
				showMsg(false, response);
			}
		});
    };

	const contactFormSuccess = () => {
        $("#contactForm")[0].reset();
        showMsg(true, "Message Sent Successfully!");
    };


    const showMsg = (valid, msg) => {
        $("#msgSubmit").removeClass().addClass(valid ? "text-success" : "text-danger").text(msg);
    };
	/* End - Contact Form Validation JS */

	/* Animated Wow Js */	
	new WOW().init();

	/* Popup Video JS */
	if ($('.popup-video').length) {
		$('.popup-video').magnificPopup({
			type: 'iframe',
			mainClass: 'mfp-fade',
			removalDelay: 160,
			preloader: false,
			fixedContentPos: true
		});
	}

	/* comman-swiper-slider JS */
	initSwiper(".comman--swiper-slider .swiper", {
		...swiperOptions,
		breakpoints: {
			0: {
				slidesPerView: 1,
				centeredSlides: false
			},
			768: {
				slidesPerView: 3,
				centeredSlides: true
			},
			1024: {
				slidesPerView: 5,
				centeredSlides: true
			}
		}
	});

	/* Common Swiper Slider JS */
	initSwiper(".comman-swiper-slider .swiper", {
		...swiperOptions,
		navigation: {
			nextEl: ".service-single-button-next",
			prevEl: ".service-single-button-prev"
		},
		breakpoints: {
			0: {
				slidesPerView: 1,
			},
			768: {
				slidesPerView: 2,
			},
			1024: {
				slidesPerView: 4,
			}
		}
	});

	/* Sisf-Sis-Slider JS */
	initSwiper(".sisf-sis-slider .swiper", {
		...swiperOptions,
		centeredSlides: true,
		navigation: {
			nextEl: ".service-single-button-next",
			prevEl: ".service-single-button-prev"
		},
		breakpoints: {
			0: {
				slidesPerView: 1,
				centeredSlides: false
			},
			768: {
				slidesPerView: 2,
				centeredSlides: true
			},
			1024: {
				slidesPerView: 3,
				centeredSlides: true
			}
		}
	});

	/* sisf-single-slider JS */
	document.querySelectorAll('.sisf-single-slider .swiper').forEach((sliderEl) => {
		const swiper = new Swiper(sliderEl, {
			...swiperOptions,
			navigation: {
				nextEl: sliderEl.querySelector('.swiper-button-next'),
				prevEl: sliderEl.querySelector('.swiper-button-prev')
			},
			pagination: {
				el: sliderEl.querySelector('.swiper-pagination'),
				clickable: true,
			},
			breakpoints: {
				0: {
					slidesPerView: 1,
					centeredSlides: false
				},
				768: {
					slidesPerView: 1,
					centeredSlides: true
				},
				1024: {
					slidesPerView: 1,
					centeredSlides: true
				}
			}
		});
	});

	/* Latest Offers Modal */
	document.addEventListener('DOMContentLoaded', function () {
		const modalEl = document.getElementById('newsletterModal');
		if (!modalEl) return;
		const newsletterModal = new bootstrap.Modal(modalEl);
		const dialog = modalEl.querySelector('.modal-dialog');

		if (!sessionStorage.getItem('grshOfferPopupShown')) {
			newsletterModal.show();
			sessionStorage.setItem('grshOfferPopupShown', 'true');
		}

		// Apply zoom-in animation on modal show
		modalEl.addEventListener('show.bs.modal', function () {
			dialog.classList.remove('zoom-modal');
			void dialog.offsetWidth; // force reflow
			dialog.classList.add('zoom-modal');
		});
	});
		

	// Shop List With Filter Category Button
	const $hiddenCategoryItems = $('.hidden-item');
	$hiddenCategoryItems.hide();

	$('.toggle-icon').removeClass('fa-minus').addClass('fa-plus');
	$('.toggle-text').text('View More');

	$(document).on('click', '#toggleView', function () {
		const isVisible = $hiddenCategoryItems.first().is(':visible');
		$hiddenCategoryItems.toggle(!isVisible);

		$('.toggle-icon')
			.toggleClass('fa-plus', isVisible)
			.toggleClass('fa-minus', !isVisible);
		$('.toggle-text').text(isVisible ? 'View More' : 'View Less');
	});

	// Shop List With Filter Brand Button
	const $hiddenBrandItems = $('.hidden-brand');
	$hiddenBrandItems.hide();

	$('.toggle-icon-brand').removeClass('fa-minus').addClass('fa-plus');
	$('.toggle-text-brand').text('View More');

	$(document).on('click', '#toggleViewBrand', function () {
		const isVisible = $hiddenBrandItems.first().is(':visible');
		$hiddenBrandItems.toggle(!isVisible);

		$('.toggle-icon-brand')
			.toggleClass('fa-plus', isVisible)
			.toggleClass('fa-minus', !isVisible);
		$('.toggle-text-brand').text(isVisible ? 'View More' : 'View Less');
	});

	// Shop List With Filter Color Button
	const $hiddenColorItems = $('.hidden-color');
	$hiddenColorItems.hide();

	$('.toggle-icon-color').removeClass('fa-minus').addClass('fa-plus');
	$('.toggle-text-color').text('View More');

	$(document).on('click', '#toggleViewColor', function () {
		const isVisible = $hiddenColorItems.first().is(':visible');
		$hiddenColorItems.toggle(!isVisible);

		$('.toggle-icon-color')
			.toggleClass('fa-plus', isVisible)
			.toggleClass('fa-minus', !isVisible);
		$('.toggle-text-color').text(isVisible ? 'View More' : 'View Less');
	});

	// Shop List With Filter Size Button
	const $hiddenSizeItems = $('.hidden-size');
	$hiddenSizeItems.hide();

	$('.toggle-icon-size').removeClass('fa-minus').addClass('fa-plus');
	$('.toggle-text-size').text('View More');

	$(document).on('click', '#toggleViewSize', function () {
		const isVisible = $hiddenSizeItems.first().is(':visible');
		$hiddenSizeItems.toggle(!isVisible);

		$('.toggle-icon-size')
			.toggleClass('fa-plus', isVisible)
			.toggleClass('fa-minus', !isVisible);
		$('.toggle-text-size').text(isVisible ? 'View More' : 'View Less');
	});

	/* Full Width Search Bar JS */
	const openSearch = document.getElementById("openSearch");
    const searchOverlay = document.getElementById("searchOverlay");
    const closeSearch = document.getElementById("closeSearch");

    if (openSearch && searchOverlay && closeSearch) {
      openSearch.addEventListener("click", () => {
        searchOverlay.classList.add("active");
      });

      closeSearch.addEventListener("click", () => {
        searchOverlay.classList.remove("active");
      });
    }

	
	/* Woocommerce Product Quantity Plus Minus JS */
	$(document).on("click", ".sisf-quantity-minus, .sisf-quantity-plus", function (e) {
        e.preventDefault();
        const $button = $(this);
        const $inputField = $button.siblings(".sisf-quantity-input");
        const step = parseFloat($inputField.data("step")) || 1;
        const max = parseFloat($inputField.data("max"));
        const min = parseFloat($inputField.data("min")) || 1;
        let inputValue = parseFloat($inputField.val()) || min;

        inputValue = $button.hasClass("sisf-quantity-minus") ? Math.max(min, inputValue - step) : (Number.isNaN(max) ? inputValue + step : Math.min(max, inputValue + step));

        $inputField.val(inputValue).trigger("change");
    });

	/* ==========================================================
	   GRSH Collections: WhatsApp Enquiry, Add to Tray / My Tray, Scroll to Top
	   ========================================================== */
	const GRSH_WHATSAPP_NUMBER = "918438792061";
	const GRSH_TRAY_KEY = "grsh_tray_items";
	const isInPages = /\/pages\//i.test(window.location.pathname);
	const pagePrefix = isInPages ? "" : "pages/";
	const assetPrefix = isInPages ? "../" : "";

	const normalizeAssetPath = (p) => String(p || "assets/images/logo/grsh-logo.png").replace(/^\.\.\//, "");
	const resolveAssetPath = (p) => `${assetPrefix}${normalizeAssetPath(p)}`;

	const getTray = () => {
		try {
			return JSON.parse(localStorage.getItem(GRSH_TRAY_KEY)) || [];
		} catch (e) {
			return [];
		}
	};

	const saveTray = (items) => {
		localStorage.setItem(GRSH_TRAY_KEY, JSON.stringify(items));
		renderTrayUI();
	};

	const parsePrice = (priceText) => {
		const num = parseFloat(String(priceText || "0").replace(/[^0-9.]/g, ""));
		return Number.isNaN(num) ? 0 : num;
	};

	const buildWhatsAppUrl = (message) => {
		return `https://wa.me/${GRSH_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
	};

	const addToTray = (product) => {
		const items = getTray();
		const existing = items.find((i) => i.title === product.title);
		if (existing) {
			existing.qty += product.qty || 1;
		} else {
			items.push({
				title: product.title,
				price: product.price,
				priceNum: parsePrice(product.price),
				image: normalizeAssetPath(product.image),
				url: product.url || `${pagePrefix}shop.html`,
				qty: product.qty || 1
			});
		}
		saveTray(items);
		showTrayToast(`${product.title} added to My Tray`);
	};

	const showTrayToast = (msg) => {
		let $toast = $("#grshTrayToast");
		if (!$toast.length) {
			$toast = $('<div id="grshTrayToast" class="grsh-tray-toast"></div>').appendTo("body");
		}
		$toast.text(msg).addClass("show");
		clearTimeout($toast.data("timer"));
		$toast.data("timer", setTimeout(() => $toast.removeClass("show"), 2600));
	};

	const enhanceProducts = () => {
		// Product cards across shop, home, gallery, etc.
		$(".sisf-product-inner").each(function () {
			const $card = $(this);
			if ($card.data("grshEnhanced")) return;
			$card.data("grshEnhanced", true);

			const title = $.trim($card.find(".sisf-e-product-title-link, .sisf-e-product-title, h3, h4").first().text()) || "GRSH Jewellery Piece";
			const price = $.trim($card.find(".product-price-amount").last().text()) || "";
			const image = $card.find(".sisf-product-image img").first().attr("src") || `${assetPrefix}assets/images/logo/grsh-logo.png`;
			const url = $card.find(".sisf-e-product-title-link, .sisf-product-image a").first().attr("href") || `${pagePrefix}shop-single.html`;
			const waMsg = `Hi GRSH Collections, I would like to enquire about "${title}"${price ? ` (${price})` : ""}.`;

			const $actions = $(`
				<div class="grsh-product-actions mt-2">
					<button type="button" class="grsh-btn-tray grsh-add-to-tray-btn">
						<i class="fa-solid fa-gem"></i> Add to Tray
					</button>
					<a href="${buildWhatsAppUrl(waMsg)}" target="_blank" rel="noopener" class="grsh-btn-wa">
						<i class="fa-brands fa-whatsapp"></i> WhatsApp Enquiry
					</a>
				</div>
			`);

			$actions.find(".grsh-add-to-tray-btn").on("click", function (e) {
				e.preventDefault();
				addToTray({ title, price, image, url, qty: 1 });
			});

			const $content = $card.find(".sisf-e-product-content");
			if ($content.length) {
				$content.append($actions);
			} else {
				$card.append($actions);
			}
		});

		// Single product page form
		const $singleForm = $(".sisf-single-product-summary form.cart, .summary form.cart, .product-detail-content form.cart");
		if ($singleForm.length && !$singleForm.data("grshEnhanced")) {
			$singleForm.data("grshEnhanced", true);
			const title = $.trim($("h1.product_title, .sisf-e-product-title, .sisf-m-title").first().text()) || "GRSH Jewellery Piece";
			const price = $.trim($(".sisf-single-product-summary .product-price-amount, .summary .product-price-amount").first().text()) || "";
			const image = $(".woocommerce-product-gallery__image img, .sisf-product-image img").first().attr("src") || `${assetPrefix}assets/images/logo/grsh-logo.png`;
			const waMsg = `Hi GRSH Collections, I would like to enquire about "${title}"${price ? ` (${price})` : ""}.`;

			const $singleActions = $(`
				<div class="grsh-product-actions grsh-single-actions mt-3">
					<button type="button" class="grsh-btn-tray grsh-add-to-tray-btn">
						<i class="fa-solid fa-gem"></i> Add to Tray
					</button>
					<a href="${buildWhatsAppUrl(waMsg)}" target="_blank" rel="noopener" class="grsh-btn-wa">
						<i class="fa-brands fa-whatsapp"></i> WhatsApp Enquiry
					</a>
				</div>
			`);

			$singleActions.find(".grsh-add-to-tray-btn").on("click", function (e) {
				e.preventDefault();
				const qty = parseInt($singleForm.find(".sisf-quantity-input, input[name='quantity']").val(), 10) || 1;
				addToTray({ title, price, image, url: window.location.href, qty });
			});

			$singleForm.after($singleActions);
		}
	};

	const injectFloatingControls = () => {
		if (!$("#grshWaFloatingBtn").length) {
			const waGeneralUrl = buildWhatsAppUrl("Hi GRSH Collections, I would like to enquire about your handmade beaded bracelets and designer jewellery.");
			const $waBtn = $(`
				<a id="grshWaFloatingBtn" href="${waGeneralUrl}" target="_blank" rel="noopener" class="grsh-wa-fab" aria-label="Chat on WhatsApp" title="WhatsApp Enquiry">
					<i class="fa-brands fa-whatsapp"></i>
				</a>
			`);
			$("body").append($waBtn);
		}

		if (!$("#grshScrollTop").length) {
			const $scrollBtn = $('<button id="grshScrollTop" class="grsh-scroll-top" aria-label="Scroll to top" title="Scroll to Top"><i class="fa-solid fa-arrow-up"></i></button>');
			$scrollBtn.on("click", () => $("html, body").animate({ scrollTop: 0 }, 500));
			$("body").append($scrollBtn);

			$(window).on("scroll", () => {
				if ($(window).scrollTop() > 280) {
					$scrollBtn.addClass("visible");
				} else {
					$scrollBtn.removeClass("visible");
				}
			});
		}

		if (!$("#grshTrayFloatingBtn").length) {
			const $trayBtn = $(`
				<button id="grshTrayFloatingBtn" class="grsh-tray-fab" aria-label="Open My Tray" title="My Tray">
					<i class="fa-solid fa-gem"></i>
					<span class="grsh-tray-fab-label">My Tray</span>
					<span class="grsh-tray-count">0</span>
				</button>
			`);
			$trayBtn.on("click", () => $("#grshTrayDrawer, #grshTrayBackdrop").addClass("open"));
			$("body").append($trayBtn);
		}

		if (!$("#grshTrayDrawer").length) {
			const $drawer = $(`
				<div id="grshTrayBackdrop" class="grsh-tray-backdrop"></div>
				<aside id="grshTrayDrawer" class="grsh-tray-drawer" aria-label="My Tray">
					<div class="grsh-tray-header">
						<h4><i class="fa-solid fa-gem me-2"></i>My Tray</h4>
						<button type="button" class="grsh-tray-close" aria-label="Close My Tray">&times;</button>
					</div>
					<div class="grsh-tray-body" id="grshTrayDrawerBody"></div>
					<div class="grsh-tray-footer" id="grshTrayDrawerFooter"></div>
				</aside>
			`);
			$("body").append($drawer);
			$(document).on("click", "#grshTrayBackdrop, .grsh-tray-close", () => {
				$("#grshTrayDrawer, #grshTrayBackdrop").removeClass("open");
			});
		}
	};

	const renderTrayUI = () => {
		const items = getTray();
		const totalQty = items.reduce((sum, i) => sum + i.qty, 0);
		$(".grsh-tray-count").text(totalQty);

		const $drawerBody = $("#grshTrayDrawerBody");
		const $drawerFooter = $("#grshTrayDrawerFooter");

		if ($drawerBody.length) {
			if (!items.length) {
				$drawerBody.html('<div class="grsh-tray-empty"><i class="fa-solid fa-gem mb-2"></i><p>Your tray is empty.<br>Add bracelets or jewellery to enquire or save!</p></div>');
				$drawerFooter.html(`<a href="${pagePrefix}my-tray.html" class="grsh-btn-tray w-100 text-center text-decoration-none">Go to My Tray</a>`);
			} else {
				const listHtml = items.map((item, idx) => `
					<div class="grsh-tray-item" data-idx="${idx}">
						<img src="${resolveAssetPath(item.image)}" alt="${item.title}">
						<div class="grsh-tray-item-info">
							<h6>${item.title}</h6>
							<div class="grsh-tray-item-price">${item.price || "Enquire for price"}</div>
							<div class="grsh-tray-qty">
								<button type="button" class="grsh-qty-dec" data-idx="${idx}">-</button>
								<span>${item.qty}</span>
								<button type="button" class="grsh-qty-inc" data-idx="${idx}">+</button>
							</div>
						</div>
						<button type="button" class="grsh-tray-remove" data-idx="${idx}" title="Remove">&times;</button>
					</div>
				`).join("");
				$drawerBody.html(listHtml);

				const waLines = items.map((i, n) => `${n + 1}. ${i.title} (Qty: ${i.qty}${i.price ? `, ${i.price}` : ""})`).join("\n");
				const waTrayMsg = `Hi GRSH Collections, I would like to enquire about the following items in My Tray:\n${waLines}`;

				$drawerFooter.html(`
					<a href="${buildWhatsAppUrl(waTrayMsg)}" target="_blank" rel="noopener" class="grsh-btn-wa w-100 text-center mb-2">
						<i class="fa-brands fa-whatsapp"></i> Enquire Tray on WhatsApp
					</a>
					<a href="${pagePrefix}my-tray.html" class="grsh-btn-tray w-100 text-center text-decoration-none">
						<i class="fa-solid fa-gem"></i> View My Tray
					</a>
				`);
			}
		}

		// Render dedicated My Tray page if present
		const $pageBody = $("#grshTrayPageBody");
		if ($pageBody.length) {
			if (!items.length) {
				$pageBody.html(`
					<div class="text-center py-5">
						<i class="fa-solid fa-gem fa-3x mb-3" style="color: var(--main-color);"></i>
						<h3 class="mb-2">Your My Tray is Empty</h3>
						<p class="mb-4">Explore our handmade beaded bracelets and designer jewellery to add items to your tray.</p>
						<a href="${pagePrefix}shop.html" class="btn-default">Explore Shop</a>
					</div>
				`);
			} else {
				const rows = items.map((item, idx) => `
					<tr>
						<td><img src="${resolveAssetPath(item.image)}" alt="${item.title}" style="width:70px;height:70px;object-fit:cover;border-radius:6px;"></td>
						<td><strong>${item.title}</strong></td>
						<td>${item.price || "Enquire"}</td>
						<td>
							<div class="grsh-tray-qty d-inline-flex">
								<button type="button" class="grsh-qty-dec" data-idx="${idx}">-</button>
								<span>${item.qty}</span>
								<button type="button" class="grsh-qty-inc" data-idx="${idx}">+</button>
							</div>
						</td>
						<td>
							<button type="button" class="btn btn-sm btn-outline-danger grsh-tray-remove" data-idx="${idx}">Remove</button>
						</td>
					</tr>
				`).join("");

				const waLines = items.map((i, n) => `${n + 1}. ${i.title} (Qty: ${i.qty}${i.price ? `, ${i.price}` : ""})`).join("\n");
				const waTrayMsg = `Hi GRSH Collections, I would like to enquire about the following items in My Tray:\n${waLines}`;

				$pageBody.html(`
					<div class="table-responsive">
						<table class="table align-middle">
							<thead>
								<tr>
									<th>Image</th>
									<th>Product</th>
									<th>Price</th>
									<th>Quantity</th>
									<th>Action</th>
								</tr>
							</thead>
							<tbody>${rows}</tbody>
						</table>
					</div>
					<div class="d-flex flex-wrap justify-content-between align-items-center gap-3 mt-4">
						<button type="button" id="grshClearTrayBtn" class="btn-default">Clear My Tray</button>
						<a href="${buildWhatsAppUrl(waTrayMsg)}" target="_blank" rel="noopener" class="grsh-btn-wa px-4 py-3">
							<i class="fa-brands fa-whatsapp"></i> Send My Tray Enquiry on WhatsApp
						</a>
					</div>
				`);
			}
		}
	};

	$(document).on("click", ".grsh-qty-inc", function () {
		const idx = $(this).data("idx");
		const items = getTray();
		if (items[idx]) { items[idx].qty += 1; saveTray(items); }
	});

	$(document).on("click", ".grsh-qty-dec", function () {
		const idx = $(this).data("idx");
		const items = getTray();
		if (items[idx]) {
			items[idx].qty -= 1;
			if (items[idx].qty <= 0) items.splice(idx, 1);
			saveTray(items);
		}
	});

	$(document).on("click", ".grsh-tray-remove", function () {
		const idx = $(this).data("idx");
		const items = getTray();
		items.splice(idx, 1);
		saveTray(items);
	});

	$(document).on("click", "#grshClearTrayBtn", function () {
		saveTray([]);
	});

	const initCategoryFilter = () => {
		const categories = [
			{ slug: "all", label: "All Products" },
			{ slug: "fashion-jewellery", label: "Fashion Jewellery" },
			{ slug: "bracelets", label: "Bracelets" },
			{ slug: "beaded-bracelets", label: "Beaded Bracelets" },
			{ slug: "bangles", label: "Bangles" },
			{ slug: "earrings", label: "Earrings" }
		];

		$(document).on("change", ".list-category select.orderby", function () {
			const val = $(this).val();
			if (val && val !== "menu_order") {
				window.location.href = `${pagePrefix}shop.html?category=${encodeURIComponent(val)}`;
			}
		});

		const params = new URLSearchParams(window.location.search);
		const activeCat = params.get("category") || "all";

		if (activeCat !== "all") {
			$(".list-category select.orderby").val(activeCat);
		}

		const $shopList = $(".sisf-product-list");
		if ($shopList.length && !$("#grshCategoryBar").length) {
			const pillsHtml = categories.map((cat) => {
				const isActive = cat.slug === activeCat ? "active" : "";
				const href = cat.slug === "all" ? `${pagePrefix}shop.html` : `${pagePrefix}shop.html?category=${cat.slug}`;
				return `<a href="${href}" class="grsh-cat-pill ${isActive}">${cat.label}</a>`;
			}).join("");
			$shopList.prepend(`<div id="grshCategoryBar" class="grsh-category-bar mb-4">${pillsHtml}</div>`);
		}
	};

	$(document).ready(() => {
		enhanceProducts();
		injectFloatingControls();
		renderTrayUI();
		initCategoryFilter();
	});

})(jQuery);