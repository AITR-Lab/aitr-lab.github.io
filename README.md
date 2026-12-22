# AITR Lab website

The website of the Artificial Intelligence Translational Research Lab, University of Moratuwa: https://aitr-lab.github.io/

It is built with [Hugo](https://gohugo.io/). Most changes only need an edit to one file in `data/`, which you can make on GitHub. When a change reaches the `main` branch, GitHub Actions builds the site and publishes it. Do not edit the `gh-pages` branch or commit the `public/` folder.

## What to edit

| To change | Edit |
| --- | --- |
| A student, alumnus or collaborator | `data/people.yaml` |
| The link on someone's name | `data/links.yaml` |
| A paper | `data/papers.json` |
| A research theme or its diagram | `data/themes.yaml` |
| The ongoing work directions | `data/ongoing.yaml` |
| Wording on the home page | `layouts/index.html` |
| Colours and spacing | `assets/css/main.css` |

### People

Add a line to the right group in `data/people.yaml`:

```yaml
- {name: "Your Name", programme: "MSc by Research"}
```

To link the name, add it to `data/links.yaml`, spelled the same way. Use a personal website, or LinkedIn if there is none:

```yaml
"Your Name": "https://example.com/"
```

Current students are listed without project topics, and `data/ongoing.yaml` holds broad directions only. Please keep it that way.

### Papers

Papers appear in the order they have in `data/papers.json`, newest first. Each entry needs `year`, `theme`, `title`, `authors` and `venue`, and either `pdf` or `link`. Put PDF files in `static/assets/publications/`.

- `theme` is one of `documents`, `medical`, `earth`, `sensing`, `methods`, `education`. `also` adds a second one.
- `key` places the paper among the key papers of its theme, lowest number first.
- `image` is a picture in `assets/figures/` (900 by 600 pixels), with `alt` describing it. Set `illustration` to `true` if the picture is not from the paper.

## Preview on your computer

Install Hugo extended, version 0.114.0 or later, then run:

```bash
hugo server
```

The site opens at `http://localhost:1313`.

## Credits

The typeface is Schibsted Grotesk, under the SIL Open Font License (`static/fonts/OFL.txt`).
