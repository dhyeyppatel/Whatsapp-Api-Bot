var createUrl = function(phone, text) {
    var p = String(phone).split("+").join("");
    return "https://wa.me/" + p + "?text=" + encodeURIComponent(text);
};

var formatString = function() {
    var str = arguments[0];
    var i = 1;
    var args = arguments;
    return str.replace(/{}/g, function () {
        return typeof args[i] !== 'undefined' ? args[i++] : '{}';
    });
};

publish({
    createUrl: createUrl,
    formatString: formatString
});
