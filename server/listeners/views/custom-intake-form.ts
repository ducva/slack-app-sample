import type { AllMiddlewareArgs, SlackViewMiddlewareArgs } from "@slack/bolt";

const customIntakeFormCallback = async ({
  ack,
  view,
  body,
  client,
  logger,
}: AllMiddlewareArgs & SlackViewMiddlewareArgs) => {
  try {
    await ack();

    const values = view.state.values;
    const title = values.block_task_title?.input_title?.value ?? "";
    const priority =
      values.block_priority?.select_priority?.selected_option?.value ?? "";
    const description =
      values.block_description?.input_description?.value ?? "";

    const webhookUrl = process.env.INTAKE_WEBHOOK_URL;
    if (!webhookUrl) {
      throw new Error("INTAKE_WEBHOOK_URL is not set");
    }

    console.log("Submitting intake form with data:", {
      user_id: body.user.id,
      title,
      priority,
      description,
      api_key_present: !!process.env.INTAKE_WEBHOOK_API_KEY,
      webhook: webhookUrl,
    });
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Authorization": `Bearer ${process.env.INTAKE_WEBHOOK_API_KEY}` },
      body: JSON.stringify({
        user_id: body.user.id,
        title,
        priority,
        description,
      }),
    });

    if (!response.ok) {
      throw new Error(`Webhook responded with ${response.status}`);
    }

    await client.chat.postEphemeral({
      channel: body.user.id,
      user: body.user.id,
      text: `:white_check_mark: Your request *"${title}"* has been submitted successfully.`,
    });
  } catch (error) {
    logger.error("Intake form submission handler failed:", error);
    await client.chat
      .postEphemeral({
        channel: body.user.id,
        user: body.user.id,
        text: "Sorry, something went wrong submitting your request. Please try again.",
      })
      .catch((e) => logger.error("Failed to notify user of error:", e));
  }
};

export default customIntakeFormCallback;
