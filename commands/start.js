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

let lang = request.from.language_code;
let txt = Libs.strings.get("start_msg", lang);
let mention = "@" + request.from.username;
if (!request.from.username) {
    mention = request.from.first_name;
}

txt = Libs.utils.formatString(txt, 
    mention, 
    "https://t.me/dhyeye", 
    "https://t.me/commonthread", 
    "https://t.me/commonthread"
);

let buttons = [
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
