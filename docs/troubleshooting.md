# Troubleshooting

| Symptom | What to check |
| --- | --- |
| The button is missing on a Google Books search listing. | Open an individual book’s detail or preview page. |
| The button is missing on a book page. | Confirm the extension is enabled, refresh the tab, and check that the URL is on `books.google.com` or `books.google.ca` with a volume `id` in the query. The extension also needs a title in the page’s metadata or heading. |
| The button is in the lower-right corner. | Google Books supplied title metadata without a recognized title heading. The fixed button opens the same title search. |
| Firefox lost the extension after restarting. | Load the temporary add-on again using [the Firefox installation steps](installation.md#load-the-extension). |
| The new tab shows an access challenge or HTTP 403. | The destination blocked or challenged the request. Return to Google Books and choose another entry under **Other domains**. Each domain handles access independently. |
| The extension opens a different destination from the ones listed here. | Remove the installed extension and load v0.1.1 or later from the release page. [v0.1.0 security retraction](https://github.com/willtheorangeguy/aa-redirect/releases/tag/v0.1.0) |

If an extension problem persists, include the browser, extension version, Google Books URL, and what you saw when you activated the link. [Issue tracker](https://github.com/willtheorangeguy/aa-redirect/issues)
