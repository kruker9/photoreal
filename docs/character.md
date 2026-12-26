# The player's body

By default the player has a body: walking legs, arms, a hand that holds the flashlight. It appears in shadows and reflections, and partly in view. Its movement is computed (stride, ground contacts, reach); there is no animation clip.

- `character: false` keeps only the camera and a flashlight held beside the eye.
- `character: { model, scans }` replaces it.

## File formats

Both files start with a 4-byte little-endian header length, then a JSON header, then the data.

**Model** (`character/body.bin`). The header holds `bones` (27 names), `rest` (positions at rest), `eye`, `flashlight` (position and direction), `main` (rest frame of each hand), `groups` (index ranges: body, head, hand holding the flashlight, fist), `parts` (regions culled separately), `nv` and `ni`. The data holds, for `nv` vertices: position (3 floats), uv (2 floats), normal (4 int8), bone indices (4 uint8), bone weights (4 uint8), material (4 uint8); then `ni` indices (uint32).

Bones: `hips spine chest neck head`, then for each side `clav uarm uarm2 farm farm2 hand thigh thigh2 shin foot toe` followed by `L` or `R`.

**Scans** (`character/scans.bin`). Six layers of three AVIF images, named `00c`, `00n`, `00h` to `05h`: colour; normal and roughness; height and cavity. The header maps each name to `[start, length]`.
