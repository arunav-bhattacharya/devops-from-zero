"""The people of the films (videos/story/cast.js) as the object Person of a lesson diagram, so that Nina is the same Nina everywhere.

    from people import person
    NINA = person("Nina", hold="laptop")        # face="right" or "left"; hold: phone, book, laptop, none

The colours of hair and clothes come from cast.js, the skin from the pictures of the openings (assets/people/about.json of concept-video)."""
P = {
    "Mia": ("bob", "#5A3A28", "#6F87B0", "hoodie", "light"), "Nina": ("long", "#2F2624", "#A8604F", "jumper", "mid"), "Tom": ("short", "#6B4A35", "#5E9698", "jumper", "light"),
    "Alice": ("long", "#8A4B2E", "#8E78A8", "jumper", "light"), "Emma": ("long", "#B08A5A", "#7F9158", "jumper", "light"), "Grace": ("long", "#241D1B", "#B0757C", "jumper", "dark"),
    "Max": ("short", "#241D1B", "#6484B4", "jumper", "deep", {"beard": True}), "Kate": ("long", "#C2A27E", "#4C5B7A", "jumper", "light", {"glasses": True}), "Leo": ("short", "#8C9099", "#36425C", "jumper", "light", {"glasses": True}),
    "Sam": ("short", "#4A3325", "#6F8F6B", "jumper", "light", {"beard": True}), "Helen": ("bob", "#C3C6CB", "#7C93A3", "cardigan", "light", {"glasses": True}), "Jack": ("crop", "#D0B17A", "#A9744F", "hoodie", "light"),
    "Peter": ("short", "#7A4A2C", "#5F6F52", "shirt", "light", {"beard": True}), "Daniel": ("curly", "#3B2A20", "#4F8088", "shirt", "mid"), "Victor": ("curly", "#2B2523", "#7C5468", "jumper", "deep"),
    "Olivia": ("bob", "#7C3F2A", "#3F6B7A", "cardigan", "light"), "Rosa": ("bun", "#6E6A6B", "#B4705A", "cardigan", "mid"), "Zoe": ("afro", "#1F1B1A", "#8A8F5C", "hoodie", "deep"),
}


def person(name, face="right", hold="none", **more):
    cut, hair, shirt, wears, skin, *rest = P[name]
    return {"role": "engineer", "cut": cut, "hair": hair, "shirt": shirt, "wears": wears, "skin": skin, "face": face, "hold": hold, **(rest[0] if rest else {}), **more}
