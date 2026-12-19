import { App } from "@slack/bolt";
import { config } from "dotenv";

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!, 
});

(async () => {
    app.event('member_joined_channel', async ({ event, say }) => {
        if (event.channel === process.env.CHANNEL_ID) {
            await say(`Welcome <@${event.user}>, hope you have an awesome day!`)
        }
    });


    app.message(/mochi/i, async ({ message, say }) => {
        if (
            message.subtype === undefined ||
            message.subtype === 'file_share' ||
            message.subtype === 'thread_broadcast'
        ) {
            await say(`Did someone say mochi? Delicious Mochi coming right up! 🍡🍡🍡🍡`);
        }
    });


    app.event('user_profile_changed', async ({ event, client}) => {
        const userId = event.user.id;
        const channelId = process.env.CHANNEL_ID!;

        const result = await client.conversations.members({
            channel: channelId,

        });

         if (!result.members?.includes(userId)) {
        return;
    }

        await client.chat.postMessage({
           channel: process.env.CHANNEL_ID!,
           text: `Wow <@${event.user.id}>! Mochi likes the new look!`
        });
    });
    


    app.command('/feedme', async ({ command, ack, say }) => {
        await ack();

        if (command.channel_id === process.env.CHANNEL_ID) {
            await say(`Here you go ! 🍡🍡🍡🍡 Eat up !`);
        }
    });


    
    await app.start(process.env.PORT || 3000);

    app.logger.info('Your Slack bot is running');
})();
