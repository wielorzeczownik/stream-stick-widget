# Security

Thanks for taking the time to look. Please report vulnerabilities privately through [GitHub Security Advisories](https://github.com/wielorzeczownik/stream-stick-widget/security/advisories/new) instead of a public issue, so there's a chance to fix them first. You'll be credited in the release notes unless you'd rather not be. Only the latest release gets fixes.

## In scope

The widget reacts to chat and Twitch events, so anyone in chat can send it input. The scope is:

- the chat command and Channel Points handling
- the queue that plays pulls one after another
- the custom skin and sound set in the fields, and how the skin image is read into voxels

Problems in StreamElements itself or in upstream packages (`@tixyel/streamelements`, `three`) belong to those projects. If a vulnerable version is pinned here, please still let us know so it can be bumped.

## Running it safely

- Anyone in chat can run the command and there's no cooldown, so a busy chat can line up a lot of pulls. Turn off **Enable chat command** and keep only Channel Points if that's a problem.
- Upload custom skins and sounds through the StreamElements library instead of linking files from other sites.
- The widget loads three.js and its helper library from jsDelivr, so that service sees the overlay's requests.
