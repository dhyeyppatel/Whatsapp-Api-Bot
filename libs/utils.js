function createUrl(phone, text) {
    phone = phone.replace(/\+/g, "");
    if (phone.startsWith("05")) {
        phone = phone.replace("0", "972");
    }
    return "https://wa.me/" + phone + "?text=" + encodeURIComponent(text);
}

function formatString() {
    var str = arguments[0];
    var i = 1;
    var args = arguments;
    return str.replace(/{}/g, function () {
        return typeof args[i] != 'undefined' ? args[i++] : '{}';
    });
}

publish({
    createUrl: createUrl,
    formatString: formatString
});
