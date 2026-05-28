import type { App } from "@slack/bolt";
import customIntakeFormCallback from "./custom-intake-form";
import sampleViewCallback from "./sample-view";

const register = (app: App) => {
  app.view("sample_view_id", sampleViewCallback);
  app.view("custom_intake_form", customIntakeFormCallback);
};

export default { register };
