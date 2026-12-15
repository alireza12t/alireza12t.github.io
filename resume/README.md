# Résumé (LaTeX source)

Two-page, single-column (ATS-friendly) résumé, built with the [AltaCV](https://github.com/liantze/AltaCV) class.

## Build

```bash
pdflatex -interaction=nonstopmode main.tex
```

The site serves `../Alireza_Toghiani_Resume.pdf` for the résumé button.

## Structure

- `main.tex`: layout and section order
- `sections/`: summary, skills, one file per role, and `extras.tex` (awards, education, volunteer)
- `backup/two-column-2025/`: previous two-column version, kept for reference
