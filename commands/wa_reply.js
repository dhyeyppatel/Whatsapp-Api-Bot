/*CMD
  command: /wa_reply
  help: 
  need_reply: true
  auto_retry_time: 
  folder: 
  answer: 
  keyboard: 
  aliases: 
CMD*/

if (typeof user === "undefined" || typeof chat === "undefined") {
  return;
}

var lang = "en";
if (user && user.language_code) {
  lang = user.language_code;
} else if (typeof request !== "undefined" && request.from && request.from.language_code) {
  lang = request.from.language_code;
}

if (typeof message === "undefined" || !message) {
  return;
}

if (message === "❌ Cancel" || message === "Back") {
  User.setProperty("wa_phone", null);
  return;
}

var phone = User.getProperty("wa_phone");

if (!phone) {
  // If the user cancelled or no phone is set.
  Bot.sendMessage(Libs.strings.get("number_invalid", lang));
  return;
}

var text = message.toString().trim();

if (!text) {
  return;
}

var url = Libs.utils.createUrl(phone, text);

var msg = Libs.strings.get("replay_url", lang);
msg = Libs.utils.formatString(msg, "`" + url + "`");

var urlBtnText = Libs.strings.get("url_btn", lang);

Api.sendMessage({
    text: msg,
    parse_mode: "Markdown",
    reply_markup: {
        inline_keyboard: [
            [
                { text: urlBtnText, url: url }
            ]
        ]
    }
});

User.setProperty("wa_phone", null);
