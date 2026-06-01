$.fn.expand = function () {
    // finds the height of the wrapped content to get full height
    const expandedHeight = $(this).find(".faq-text").innerHeight();
    // expand to the height of wrapped content
    $(this)
        .find(".faq-body")
        .css({
            height: `${expandedHeight}px`,
        });
    // add expanded class
    $(this).addClass("expanded");
};
$.fn.collapse = function () {
    $(this).find(".faq-body").css({
        height: "0px",
    });
    // remove expanded class
    $(this).removeClass("expanded");
};