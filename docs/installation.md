# Installation

Use desktop Chrome, Edge, or Firefox. Download your browser’s ZIP for v0.1.1 or later, then extract it. You can also clone the repository and load the source folder directly. GitHub requires repository access for both downloads. [GitHub Releases](https://github.com/willtheorangeguy/aa-redirect/releases/latest)

## Load the extension

=== "Chrome"

    1. Open `chrome://extensions`.
    2. Enable **Developer mode**.
    3. Select **Load unpacked** and pick the folder containing `manifest.json`.

=== "Edge"

    1. Open `edge://extensions`.
    2. Enable **Developer mode**.
    3. Select **Load unpacked** and pick the folder containing `manifest.json`.

=== "Firefox"

    1. Open `about:debugging#/runtime/this-firefox`.
    2. Select **Load Temporary Add-on**.
    3. Pick `manifest.json`. Firefox unloads the add-on when it restarts.

## Verify the installation

Open or refresh an individual Google Books detail or preview page. **Search Anna’s Archive** appears by the title. When Google Books provides title metadata without a recognized heading, the controls appear in the lower-right corner. [Try a book from the getting started guide](getting-started.md#first-search).

## Update or remove

In Chrome or Edge, open the extensions page and select **Remove** on the old extension’s card. For an update, extract the new ZIP and load its folder, then refresh any open Google Books tabs.

In Firefox, select **Remove** under **Temporary Extensions** in `about:debugging#/runtime/this-firefox`. For an update, load the new `manifest.json`.
