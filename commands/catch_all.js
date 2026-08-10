/*CMD
  command: *
  help: 
  need_reply: false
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

var input = "";
if (typeof message !== "undefined" && message) {
  input = message.toString().trim();
}

if (!input) {
  return;
}

var valid_re = /^([0-9+]{10,16})(?:\s+(.+))?$/;
var match = input.match(valid_re);

if (!match) {
  return;
}

var phone = match[1];
var text = match[2];

phone = phone.replace(/[^0-9+]/g, "");

if (phone.length < 10 || phone.length > 16) {
  Bot.sendMessage(Libs.strings.get("invalid_length", lang));
  return;
}

/*
 * Direct mode:
 * +919876543210 Hello
 */
if (text) {
  var url = Libs.utils.createUrl(phone, text);
  
  var msg = Libs.strings.get("replay_url", lang);
  msg = Libs.utils.formatString(msg, "`" + url + "`");
  
  var shareBtnText = Libs.strings.get("share_btn", lang);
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

  return;
}

/*
 * Number-only mode.
 * Store the number for the next reply.
 */
User.setProperty("wa_phone", phone, "string");
Bot.sendMessage(Libs.strings.get("ask_replay", lang));
Bot.runCommand("/wa_reply");
