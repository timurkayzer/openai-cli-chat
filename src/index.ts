import OpenAI from "openai";
import {encoding_for_model} from "tiktoken";

const openai = new OpenAI();
const encoder = encoding_for_model('gpt-4.1-nano-2025-04-14')
const MAX_TOKENS = 700

const chat: OpenAI.Chat.Completions.ChatCompletionMessageParam[] = [
    {
        role: "system",
        content: "You are a helpful assistant."
    }
];

const getContextLength = (messages = chat) => {
    let length = 0;


    messages.forEach(message => {
        if (typeof message.content === 'string')
            length += encoder.encode(message.content).length;
        else if (Array.isArray(message.content))
            length += message.content.reduce((acc, msg) => {
                return msg.type === 'text' ? acc + encoder.encode(msg.text).length : 0;
            }, 0)
    })

    return length;
}

const deleteOldMessages = () => {
    let length = getContextLength();

    for (let i = 1; i < chat.length; i++) {
        const message = chat[i];
        if (message.role !== 'system') {
            chat.splice(i, 1);
            length -= getContextLength([message]);
            if (length <= MAX_TOKENS) break;
        }
    }
}

process.stdin.addListener("data", async (chunk) => {

    chat.push({
        role: 'user',
        content: chunk.toString()
    })

    const response = await openai.chat.completions.create({
        model: "gpt-4.1-nano-2025-04-14",
        messages: chat
    });
    console.log(response.choices[0].message.content);

    if ((response?.usage?.total_tokens ?? 0) > 700) deleteOldMessages();

    chat.push({
        content: response.choices[0].message.content || '',
        role: response.choices[0].message.role
    });
})