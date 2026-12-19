# Hugo Orbit Theme
**This repository is a fork of [aerohub/hugo-orbit-theme](//github.com/xriley/Orbit-Theme), the purpose of this repository is to update the template with new features.**


This is a Hugo port of [Orbit](//github.com/xriley/Orbit-Theme) - great looking resume/CV template designed for developers by Xiaoying Riley.

## Screenshot

![Orbit screenshot](https://raw.githubusercontent.com/fabidick22/hugo-orbit-theme/master/images/screenshot.png)

## New Version

![Orbit screenshot](https://raw.githubusercontent.com/fabidick22/hugo-orbit-theme/develop/images/newVersion.png)

## Features

### Original

- Fully Responsive
- HTML5 + CSS3
- Built on Bootstrap 3
- 6 Colour Schemes
- FontAwesome icons
- **LESS** files included
- Compatible with all modern browsers

### New features

- Google Analytics v4 support
- Print format improvements from [PR](//github.com/xriley/Orbit-Theme/pull/3)
- Multi language support
- Credly badges integration for certificates
- Downloads section
- References section
- Auto-generated resume PDF via GitHub Actions

## Demo

You can see it in action on [Hugo Themes site](http://themes.gohugo.io/theme/hugo-orbit-theme/).

## Contents

- [Quick start: deploy your CV on GitHub Pages](#quick-start-deploy-your-cv-on-github-pages)
- [Installation](#installation)
- [Getting started](#getting-started)
    - [Configuring](#configuring)
    - [Test your site](#test-your-site)
    - [Build your site](#build-your-site)
- [Contributing](#contributing)
- [License](#license)

## Quick start: deploy your CV on GitHub Pages

1. **Fork this repository** and clone it locally:

        $ git clone https://github.com/<your-user>/hugo-orbit-theme.git
        $ cd hugo-orbit-theme

2. **Edit `exampleSite/config.toml`** with your information (name, experience, skills, etc.). All content is configured in this single file.

3. **Test locally** (requires [Hugo](https://gohugo.io/installation/)):

        $ hugo server -s exampleSite
        # Open http://localhost:1313

4. **Enable GitHub Pages**: go to your repo **Settings > Pages**, set source to **GitHub Actions**.

5. **Create `.github/workflows/deploy.yml`**:

    ```yaml
    name: Deploy CV

    on:
      push:
        branches: [main]

    permissions:
      pages: write
      id-token: write

    jobs:
      deploy:
        runs-on: ubuntu-latest
        environment:
          name: github-pages
          url: ${{ steps.deployment.outputs.page_url }}
        steps:
          - uses: actions/checkout@v4

          - name: Setup Hugo
            uses: peaceiris/actions-hugo@v3
            with:
              hugo-version: 'latest'
              extended: true

          - name: Build
            run: hugo -s exampleSite --minify --baseURL "https://<your-user>.github.io/hugo-orbit-theme/"

          - name: Upload artifact
            uses: actions/upload-pages-artifact@v3
            with:
              path: exampleSite/public

          - id: deployment
            uses: actions/deploy-pages@v4
    ```

    Replace `<your-user>` with your GitHub username.

6. **Push and done**. Your CV will be live at `https://<your-user>.github.io/hugo-orbit-theme/`.

## Installation

Inside the folder of your new Hugo site run:

    $ mkdir themes
    $ cd themes
    $ git clone https://github.com/aerohub/hugo-orbit-theme

For more information read the official [setup guide](//gohugo.io/overview/installing/) of Hugo.

## Getting started

After installing the theme successfully it requires just a few more steps to get your resume running.

### Configuring

Copy [`exampleSite/config.toml`](//github.com/fabidick22/hugo-orbit-theme/blob/develop/exampleSite/config.toml) to the root of your Hugo site and fill it with your data. All page content is configured in this single file.

### Test your site

Run Hugo's built-in local server:

    $ hugo server -w

Now enter `localhost:1313` in the address bar of your browser.

### Build your site

Just run

    $ hugo

You'll find your resume files in `public` folder in the root of Hugo project.

## Contributing

Found a bug or have an idea? Feel free to use the [issue tracker](//github.com/fabidick22/hugo-orbit-theme/issues) or make a [pull request](//github.com/fabidick22/hugo-orbit-theme/pulls).

## License

The original template is released under the Creative Commons Attribution 3.0 License. Please keep the original attribution link when using for your own project. If you'd like to use the template without the attribution, you can check out other license options via template author's website: themes.3rdwavemedia.com

As for Hugo port you may rewrite the "Ported for..." line with setting your name at the end of `config.toml`

    [params.footer]
        copyright = ""

