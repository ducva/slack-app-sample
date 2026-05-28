import type {
  AllMiddlewareArgs,
  SlackCommandMiddlewareArgs,
} from "@slack/bolt";

export const sampleCommandCallback = async ({
  ack,
  body,
  client,
  logger,
}: AllMiddlewareArgs & SlackCommandMiddlewareArgs) => {
  try {
    await ack();
    await client.views.open({
      trigger_id: body.trigger_id,
      view: {
        type: "modal",
        callback_id: "custom_intake_form",
        title: { type: "plain_text", text: "Submit Request", emoji: true },
        submit: { type: "plain_text", text: "Submit", emoji: true },
        close: { type: "plain_text", text: "Cancel", emoji: true },
        blocks: [
          {
            type: "section",
            text: {
              type: "mrkdwn",
              text: "*Please fill out the form details below.* Your submission will be routed directly to the designated webhook endpoint.",
            },
          },
          { type: "divider" },
          {
            type: "input",
            block_id: "block_task_title",
            element: {
              type: "plain_text_input",
              action_id: "input_title",
              placeholder: {
                type: "plain_text",
                text: "e.g., Fix login page bug",
              },
            },
            label: { type: "plain_text", text: "Task Title", emoji: true },
          },
          {
            type: "input",
            block_id: "block_priority",
            element: {
              type: "static_select",
              action_id: "select_priority",
              placeholder: {
                type: "plain_text",
                text: "Select priority level",
                emoji: true,
              },
              options: [
                {
                  text: { type: "plain_text", text: "🔴 High", emoji: true },
                  value: "high",
                },
                {
                  text: { type: "plain_text", text: "🟡 Medium", emoji: true },
                  value: "medium",
                },
                {
                  text: { type: "plain_text", text: "🔵 Low", emoji: true },
                  value: "low",
                },
              ],
            },
            label: { type: "plain_text", text: "Priority", emoji: true },
          },
          {
            type: "input",
            block_id: "block_description",
            optional: true,
            element: {
              type: "plain_text_input",
              action_id: "input_description",
              multiline: true,
              placeholder: {
                type: "plain_text",
                text: "Provide all background details here...",
              },
            },
            label: {
              type: "plain_text",
              text: "Detailed Description",
              emoji: true,
            },
          },
        ],
      },
    });
  } catch (error) {
    logger.error("Slash command handler failed:", error);
  }
};
