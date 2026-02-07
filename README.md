# AI Images Generator

A simple web application that fetches and displays images based on a text prompt using the Unsplash API.

## Features

- Search images by keyword
- Shows 3 images per search
- Clears previous results on each new search
- Simple, student-friendly codebase

## Files

- `index.html` — UI and input
- `script.js` — Fetches images from Unsplash and renders them
- `style.css` — Optional styling

## Setup

1. Get a free Unsplash API key at: https://unsplash.com/developers
2. Open `script.js` and replace the `api` value with your Unsplash key:

   const api = "YOUR_UNSPLASH_API_KEY";

3. Open `index.html` in a browser or use VS Code Live Server.

## Usage

1. Enter a search term in the input box.
2. Click **Generate**.
3. The page will clear previous images and display 3 new results.

## Notes

- Unsplash free tier has rate limits (about 50 requests/hour). Use responsibly while testing.
- This project is great for learning API integration, async/await, and DOM manipulation.

## License

MIT License — feel free to fork and modify.
