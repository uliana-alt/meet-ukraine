# Photos

Photos are optional. `orlyk-manuscript` is an example. To add one, make a folder `<slug>/` here with the image and:

- `shared.yaml`: `kind: photo`, `file`, `author`, `source`, `licence` (required), and `sourceUrl`, `licenceUrl`, `changes` (optional). When nobody knows who took it, write `author: unknown`: the page shows that in its language
- `en.yaml`, `uk.yaml`: `alt` (required) and `caption` (optional)

Then name it in a chapter's `shared.yaml`, as `cover: <slug>` as `photo: <slug>` in a section, or in the list `album` of a section, which shows more photos under its text, one under another. To show some of them earlier, write `<!-- photos: one, two -->` on its own line in both text files. `<!-- art: name -->` shows a drawing in the same way. The build stops if the author, source or licence is missing.
