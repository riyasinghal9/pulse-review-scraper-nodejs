# Pulse Review Scraper (Node.js)

This Node.js script scrapes product reviews from G2, Capterra, and optionally Trustpilot.

## Features

- Scrapes reviews with title, description, date, rating, reviewer, etc.
- Handles pagination and date filtering
- Outputs a structured JSON file
- Source selection via command-line

## Usage

```bash
node index.js --company "Slack" --start "2023-01-01" --end "2023-12-31" --source g2
```

## Install

```bash
npm install
```

## Output

Creates `output.json` with an array of reviews.

## Sources

- G2
- Capterra
- Trustpilot (bonus)