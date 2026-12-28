# Photos

Photos are optional. `orlyk-manuscript` is an example. To add one, make a folder `<slug>/` here with the image and:

- `shared.yaml`: `kind: photo`, `file`, `author`, `source`, `licence` (required), and `sourceUrl`, `licenceUrl`, `changes` (optional)
- `en.yaml`, `uk.yaml`: `alt` (required) and `caption` (optional)

Then name it in a chapter's `shared.yaml`, as `cover: <slug>` or as `photo: <slug>` in a section. The build stops if the author, source or licence is missing.
