<h1 align="center">Google Books to Anna’s Archive</h1>

<h4 align="center">A desktop browser extension for searching Anna’s Archive from an individual Google Books page.</h4>

<p align="center">
  <a href="#key-features">Key Features</a> ·
  <a href="#installation">Installation</a> ·
  <a href="#usage">Usage</a> ·
  <a href="#documentation">Documentation</a> ·
  <a href="#support">Support</a>
</p>

**Security retraction.** Remove v0.1.0 and discard its ZIPs. That release opens a destination this project now considers untrusted. Install v0.1.1 or later. [Security retraction](https://github.com/willtheorangeguy/aa-redirect/releases/tag/v0.1.0)

## Key Features

- Adds **Search Anna’s Archive** to individual detail and preview pages on `books.google.com` and `books.google.ca`.
- Reads the book title from the page and preserves subtitles, punctuation, and non-Latin characters in the search.
- Opens the search in a new tab when you activate a link.
- Offers `annas-archive.pk` by default, with `annas-archive.gd` and `annas-archive.gl` under **Other domains**.

## Installation

Unzip the Chrome package from [GitHub Releases](https://github.com/willtheorangeguy/aa-redirect/releases/latest). Open `chrome://extensions`, enable **Developer mode**, and use **Load unpacked** to select the folder containing `manifest.json`. For Edge, Firefox, or a source checkout, see the [installation guide](docs/installation.md).

## Usage

Open [*The Time Machine* in Google Books](https://books.google.com/books/about/The_Time_Machine.html?id=Y0pAAQAAIAAJ), then choose **Search Anna’s Archive**. A new tab opens with *The Time Machine* as its search query.

## Documentation

Read the [published documentation](https://williamvdg.me/aa-redirect/), or browse the source pages below.

- [Getting started](docs/getting-started.md) walks through the first search.
- [Troubleshooting](docs/troubleshooting.md) covers missing controls and blocked search pages.
- [Development](docs/development.md) covers tests, browser ZIPs, release tags, and MkDocs previews.
- [Documentation home](docs/index.md) lists the full guide.

## Support

Use the [issue tracker](https://github.com/willtheorangeguy/aa-redirect/issues) to report a problem with the extension.
