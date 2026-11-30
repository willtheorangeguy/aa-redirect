# Known issues

## Archive access checks can block search results

- **Severity** — Medium.
- **Where** — The search links assembled in `content.js`.
- **Observed behavior** — During the v0.1.1 verification on November 30, 2026, all three destinations opened the expected title query and returned DDoS-Guard HTTP 403 responses from the test environment.
- **Impact** — A valid search link may lead to an access check instead of search results.
- **Follow-up** — Retest the three allowed destinations during the next release and keep the troubleshooting instructions aligned with observed behavior.
