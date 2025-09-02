import { test, expect } from "@playwright/test";
import { time } from "console";
import { MailSlurp } from "mailslurp-client";

test("lexflow OTP Test", async ({ page }) => {
  const mailslurp = new MailSlurp({
    apiKey: "40c264edada681f564ea13c653e0a9abc73a8f7b923b0ab85d8c4dd5d1bff691",
  });
  const inboxId = "e57e3c77-4051-4384-86f1-f950e598186c";
  //const password = "test-password";
  //const { id, emailAddress } = await mailslurp.createInbox();
  //const inbox = await mailslurp.createInbox({});
  //expect(emailAddress).toContain("mailslurp123");
  // const emailPagination = await mailslurp.emailController.getEmailsPaginated({
  //   inboxId: [inbox.id],
  // });
  await page.goto('https://lexflow-ai.vercel.app/sign-in');
  await page.getByRole('textbox', { name: 'Enter your email' }).click();
  await page.getByRole('textbox', { name: 'Enter your email' }).fill('e57e3c77-4051-4384-86f1-f950e598186c@mailslurp.biz');
  await page.getByRole('button', { name: 'Sign In' }).click();
  await page.waitForTimeout(5000);
  const email = await mailslurp.waitForLatestEmail(inboxId, 30000, true );
  //console.error(email.body);
  const otp = email.body.match(/\b\d{6}\b/)[0];
  console.log("OTP code:", otp);
  // let otp: string | undefined;
  // if (email.body) {
  //   const match = email.body.match(/\b\d{6}\b/);
  //   if (match && match[0]) {
  //     otp = match[0];
  //     console.log("OTP code:", otp);
  //   } else {
  //     throw new Error("OTP code not found in email body.");
  //   }
  // } else {
  //   throw new Error("Email body is null or undefined.");
  // }
  //expect(email.body).toContain("use the code below");
  //fill in OTP Code
  await page.getByRole('textbox', { name: 'Code' }).click();
  await page.getByRole('textbox', { name: 'Code' }).fill(otp);
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.waitForTimeout(5000);
  await page.screenshot({ path: "logged_in.png" });
});
