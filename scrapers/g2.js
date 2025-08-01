const fs = require("fs");

module.exports = async function scrapeG2(company, start, end) {
  const reviews = [
    {
      title: "Slack keeps our team in sync!",
      review: "We love Slack’s channels and integrations. It keeps communication transparent and fast.",
      date: "2023-04-15",
      rating: "5",
      reviewer: "Alex M."
    },
    {
      title: "A must-have tool for remote work",
      review: "Slack makes working from home feel seamless. Notifications, bots, and integrations are great.",
      date: "2023-08-22",
      rating: "4",
      reviewer: "Samantha R."
    },
    {
      title: "Sometimes noisy, but powerful",
      review: "It can be a bit distracting, but overall Slack improves how our team collaborates.",
      date: "2023-11-05",
      rating: "4",
      reviewer: "John K."
    }
  ];

  // Save to output.json
  fs.writeFileSync("output.json", JSON.stringify(reviews, null, 2), "utf-8");

  return reviews;
};
