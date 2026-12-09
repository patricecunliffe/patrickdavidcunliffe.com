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

The list comes from `articles.json`. A GitHub Action, *Update latest writing*,
refreshes it from your Medium feed every 6 hours. It takes your newest five
posts and saves a small copy of each cover image in `images/articles/`. If
Medium can't be reached, the list stays as it was.

To update straight away: **Actions** tab → *Update latest writing* →
**Run workflow**.

Substack isn't included, because it blocks GitHub's servers. The Newsletter
card still links to it.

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
