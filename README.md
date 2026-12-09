# patrickdavidcunliffe.com

My link-in-bio page. It's plain HTML, CSS and a little JavaScript, hosted free on
GitHub Pages. There's no build step, so any static host could serve it.

## Making changes

You can edit any file on github.com: open it, click the pencil icon, make your
change and click **Commit changes**. The live site updates in about a minute.

| To change…                    | Edit                                                        |
|-------------------------------|-------------------------------------------------------------|
| Link cards and their text     | `index.html`                                                |
| Colours                       | the top of `styles.css`                                     |
| Portrait / link-preview image | upload a new `patrice-cutout.webp` / `og.jpg` with the same name |

## "Latest writing" updates itself

The Medium and Substack lists come from `articles.json`, which is refreshed from
your feeds in two ways:

- **GitHub (every 6 hours):** the *Update latest writing* Action. It handles
  Medium. Substack blocks GitHub's servers, so it leaves the Substack list alone.
  To run it straight away: **Actions** tab → *Update latest writing* →
  **Run workflow**.
- **Your Mac (daily at 9:00):** handles Substack and Medium. If the Mac is asleep
  at 9:00, it runs when the Mac wakes. It only runs while you're logged in.
  - Copy on your Mac: `~/Developer/patrickdavidcunliffe.com`
  - Log: `~/Library/Logs/patrickdavidcunliffe-update.log`
  - Run it now: `launchctl kickstart gui/$(id -u)/com.patrickdavidcunliffe.update-articles`
  - Turn it off: `launchctl bootout gui/$(id -u) ~/Library/LaunchAgents/com.patrickdavidcunliffe.update-articles.plist`

Each run takes the newest five posts from each feed and saves a small copy of
their cover images in `images/articles/`. If a feed can't be reached, that list
stays as it was.

## Domain

The domain is registered at GoDaddy, with DNS records pointing at GitHub Pages:

| Type  | Name | Value                     |
|-------|------|---------------------------|
| A     | @    | 185.199.108.153           |
| A     | @    | 185.199.109.153           |
| A     | @    | 185.199.110.153           |
| A     | @    | 185.199.111.153           |
| CNAME | www  | patricecunliffe.github.io |

The domain name is also stored in the `CNAME` file in this repo. Keep that file.
