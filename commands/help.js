/*CMD
  command: /help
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
var txt = Libs.strings.get("help_msg", lang);

var buttons = [
    [
        { text: Libs.strings.get("inline_btn", lang), switch_inline_query_current_chat: "" }
    ]
];

Api.sendMessage({
    text: txt,
    reply_markup: { inline_keyboard: buttons }
});
