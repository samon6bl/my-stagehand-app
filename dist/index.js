import "dotenv/config";
import { Stagehand } from "@browserbasehq/stagehand";
async function main() {
    const stagehand = new Stagehand({
        env: "LOCAL",
        modelName: "gpt-4o",
        modelClientOptions: {
            apiKey: process.env.OPENAI_API_KEY,
            baseURL: process.env.OPENAI_BASE_URL,
        },
    });
    await stagehand.init();
    console.log(`Stagehand Session Started`);
    if (stagehand.browserbaseSessionID) {
        console.log(`Watch live: https://browserbase.com/sessions/${stagehand.browserbaseSessionID}`);
    }
    const page = stagehand.context.pages()[0];
    await page.goto("https://stagehand.dev");
    console.log("Navigated to https://stagehand.dev");
    // Get page title
    const title = await page.title();
    console.log(`Page title: ${title}`);
    // Take a screenshot
    await page.screenshot({ path: "stagehand.png" });
    console.log(`Screenshot saved as stagehand.png`);
    await stagehand.close();
    console.log(`Stagehand Session Ended`);
}
main().catch((err) => {
    console.error(err);
    process.exit(1);
});
