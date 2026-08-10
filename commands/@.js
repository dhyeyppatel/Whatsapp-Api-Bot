/*CMD
  command: @
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 
  answer: 
  keyboard: 
  aliases: 
CMD*/

let lang = "en";
if (typeof user !== "undefined" && user.language_code) {
    lang = user.language_code;
} else if (typeof request !== "undefined" && request.from && request.from.language_code) {
    lang = request.from.language_code;
}
// 1. Handle Inline Queries
if (request.inline_query) {
    let query = request.inline_query.query;
    let valid_re = /^([0-9+]{10,16}) (.*)/;
    let match = query.match(valid_re);

    if (match) {
        let number = match[1];
        let text = match[2];
        let url = Libs.utils.createUrl(number, text);
        let title = number + " • " + text;
        
        let desc = Libs.strings.get("replay_url", lang);
        desc = Libs.utils.formatString(desc, url);

        let input_msg = Libs.strings.get("replay_url", lang);
        input_msg = Libs.utils.formatString(input_msg, "`" + url + "`");

        let shareBtnText = Libs.strings.get("share_btn", lang);
        let urlBtnText = Libs.strings.get("url_btn", lang);

        let results = [
            {
                type: "article",
                id: "1",
                title: title,
                input_message_content: {
                    message_text: input_msg,
                    parse_mode: "Markdown"
                },
                reply_markup: {
                    inline_keyboard: [
                        [
                            { text: urlBtnText, url: url },
                            { text: shareBtnText, switch_inline_query: number + " " + text }
                        ]
                    ]
                },
                description: desc,
                thumb_url: "https://user-images.githubusercontent.com/42866208/129119407-17ea2432-7057-4501-8015-119c6da33bad.png"
            }
        ];
        
        Api.answerInlineQuery({
            inline_query_id: request.inline_query.id,
            results: results
        });
    } else {
        Api.answerInlineQuery({
            inline_query_id: request.inline_query.id,
            results: [],
            switch_pm_text: Libs.strings.get("input_sug", lang),
            switch_pm_parameter: "help"
        });
    }
    return; // Stop execution here for inline queries
}

// 2. Handle Text Messages & Replies
if (request.text) {
    // If the message is a reply to the bot's ask message
    if (request.reply_to_message && request.reply_to_message.text) {
        let replied_text = request.reply_to_message.text;
        
        // If they reply to the "ask replay" prompt message itself
        if (replied_text === Libs.strings.get("ask_replay", lang)) {
            Api.sendMessage({
                text: Libs.strings.get("do_not_replay_to_ask", lang),
                reply_to_message_id: request.message_id
            });
            return;
        }

        // If they reply to a phone number message
        let number = replied_text.replace(/[^0-9+]/g, "");
        let ex = number.match(/[0-9+].*/);
        
        if (ex) {
            if (number.length > 15 || number.length < 10) {
                Api.sendMessage({
                    text: Libs.strings.get("invalid_length", lang),
                    reply_to_message_id: request.message_id
                });
                return;
            }
            
            let url = Libs.utils.createUrl(number, request.text);
            let msg = Libs.strings.get("replay_url", lang);
            msg = Libs.utils.formatString(msg, "`" + url + "`");
            
            let shareBtnText = Libs.strings.get("share_btn", lang);
            let urlBtnText = Libs.strings.get("url_btn", lang);

            Api.sendMessage({
                text: msg,
                parse_mode: "Markdown",
                reply_markup: {
                    inline_keyboard: [
                        [
                            { text: urlBtnText, url: url },
                            { text: shareBtnText, switch_inline_query: number + " " + request.text }
                        ]
                    ]
                },
                reply_to_message_id: request.message_id
            });
            return;
        }
    }
    
    // If the message itself contains just a phone number (ask for reply)
    if (!request.reply_to_message && request.text.match(/^[0-9+].*$/)) {
        Api.sendMessage({
            text: Libs.strings.get("ask_replay", lang),
            reply_to_message_id: request.message_id
        });
    }
}
