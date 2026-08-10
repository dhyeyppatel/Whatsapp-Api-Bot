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

let lang = request.from.language_code;
let txt = Libs.strings.get("translate", lang);

let repo_url = Libs.strings.get("url_repo", lang) + "/blob/main/libs/strings.js";

let buttons = [
    [
        { text: Libs.strings.get("repo", lang), url: repo_url },
        { text: Libs.strings.get("support", lang), url: "https://t.me/commonthread" }
    ]
];

Api.sendMessage({
    text: txt,
    reply_markup: { inline_keyboard: buttons }
});
