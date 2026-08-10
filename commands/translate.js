/*CMD
  command: /translate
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
var txt = Libs.strings.get("translate", lang);

var repo_url = Libs.strings.get("url_repo", lang) + "/blob/main/libs/strings.js";

var buttons = [
    [
        { text: Libs.strings.get("repo", lang), url: repo_url },
        { text: Libs.strings.get("support", lang), url: "https://t.me/commonthread" }
    ]
];

Api.sendMessage({
    text: txt,
    reply_markup: { inline_keyboard: buttons }
});
