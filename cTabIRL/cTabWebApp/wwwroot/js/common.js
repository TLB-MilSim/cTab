
function pad(n, width) {
    n = n + '';
    return n.length >= width ? n : new Array(width - n.length + 1).join('0') + n;
}

var useMils = false;
function toHeadingUnit(degrees) {
    var text;
    if (useMils) {
        text = '' + Math.trunc(degrees * 6400 / 360);
    }
    else {
        text = '' + degrees.toFixed(2) + '°';
    }
    text += ' ' + octants[Math.round(degrees / 45)];
    return text;
}

function setupFullViewHeight(selector) {
    // The page header is 30px; the TLB suite bar (tlb-suite-bar.js) sits above it.
    function apply() {
        var bar = document.querySelector('.tlb-sb');
        $(selector).css('height', (window.innerHeight - 30 - (bar ? bar.offsetHeight : 0)) + 'px');
    }
    apply();
    $(window).on('resize', function () { apply(); window.scrollTo(0, 0); });
}

function setupCopyButtons() {
    $('.btn-copy').on('click', function () {
        var target = $('#' + $(this).attr('data-copy')).get(0);
        target.select();
        document.execCommand("copy");
    });
}


