export const GA_TRACKING_ID = "G-XXXXXXXXXX";

export const event = ({ action, category, label }) => {
  if (typeof window !== "undefined") {
    window.gtag("event", action, {
      event_category: category,
      event_label: label,
    });
  }
};
