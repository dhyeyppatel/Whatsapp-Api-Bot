/*CMD
  command: /start
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 
  answer: 
  keyboard: 
  aliases: 
CMD*/

var lang = "en";
if (typeof user !== "undefined" && user.language_code) {
    lang = user.language_code;
} else if (typeof request !== "undefined" && request.from && request.from.language_code) {
    lang = request.from.language_code;
}
var txt = Libs.strings.get("start_msg", lang);
var mention = "User";
if (typeof user !== "undefined" && user.username) {
    mention = "@" + user.username;
} else if (typeof user !== "undefined" && user.first_name) {
    mention = user.first_name;
} else if (typeof request !== "undefined" && request.from && request.from.username) {
    mention = "@" + request.from.username;
} else if (typeof request !== "undefined" && request.from && request.from.first_name) {
    mention = request.from.first_name;
}

txt = Libs.utils.formatString(txt, 
    mention, 
    "https://t.me/dhyeye", 
    "https://t.me/commonthread", 
    "https://t.me/commonthread"
);

var buttons = [
    [
        { text: Libs.strings.get("repo", lang), url: Libs.strings.get("url_repo", lang) },
        { text: Libs.strings.get("inline_btn", lang), switch_inline_query_current_chat: "" }
    ]
];

Api.sendMessage({
    text: txt,
    disable_web_page_preview: true,
    reply_markup: { inline_keyboard: buttons }
});
