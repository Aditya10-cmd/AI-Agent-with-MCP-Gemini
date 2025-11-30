import { config } from "dotenv";
import { TwitterApi } from "twitter-api-v2";
config();

const twitterClient = new TwitterApi({
    appKey: process.env.TWITTER_API_KEY,
    appSecret: process.env.TWITTER_API_SECRET,
    accessToken: process.env.TWITTER_ACCESS_TOKEN,
    accessSecret: process.env.TWITTER_ACCESS_TOKEN_SECRET,
});

export async function createPost(status) {
    console.log("TWITTER KEYS:", {
        apiKey: process.env.TWITTER_API_KEY,
        accessToken: process.env.TWITTER_ACCESS_TOKEN
    });

    try {
        const tweet = await twitterClient.v2.tweet(status);
        console.log("Tweet Success:", tweet);

        return {
            content: [
                { type: "text", text: `Tweeted: ${status}` }
            ]
        };
    } catch (error) {
        console.error("Twitter Error:", error);

        return {
            content: [
                { type: "text", text: `Failed: ${error.message}` }
            ]
        };
    }
}