"""Bakes the four latest blog posts into the homepage's "From the Blog" section.

Same approach as generate_index.py: the cards are written into index.html
between two markers at generate time, so the homepage ships real links to the
newest posts and never needs a runtime fetch.

To hide the section without losing it, add `hidden` to its <section> tag. Don't
wrap it in an HTML comment: the markers are comments themselves, and comments
don't nest, so the first marker would close yours early.

Post photos are full-size (some over 1 MB). The homepage only shows them at card
size, so each gets a 600px WebP thumbnail in blog/img/thumbs/, made once and
reused. Without Pillow the cards fall back to the original image.
"""

import html
import os
import re

HOME_PATH = "index.html"
START = "<!-- HOME-POSTS:START -->"
END = "<!-- HOME-POSTS:END -->"
COUNT = 4
THUMB_DIR = "blog/img/thumbs"
THUMB_WIDTH = 600


def attr(value):
    return html.escape(str(value), quote=True)


def thumbnail(image):
    """Return the homepage-relative path of a card-sized thumbnail for `image`.

    `image` is relative to /blog/, as stored in the metadata.
    """
    source = os.path.join("blog", image)
    original = source  # homepage-relative fallback
    try:
        from PIL import Image
    except ImportError:
        return original
    if not os.path.exists(source):
        return original

    name = os.path.splitext(os.path.basename(image))[0] + ".webp"
    target = os.path.join(THUMB_DIR, name)
    if not os.path.exists(target) or os.path.getmtime(target) < os.path.getmtime(source):
        os.makedirs(THUMB_DIR, exist_ok=True)
        with Image.open(source) as im:
            if im.width > THUMB_WIDTH:
                im = im.resize((THUMB_WIDTH, round(im.height * THUMB_WIDTH / im.width)), Image.LANCZOS)
            if im.mode not in ("RGB", "RGBA"):
                im = im.convert("RGB")
            im.save(target, "WEBP", quality=80, method=6)
    return target


def render_card(post, delay):
    return f'''<div class="col-lg-3 col-md-6">
                    <div class="img-card" data-aos="fade-up" data-aos-delay="{delay}">
                        <div class="feature-img">
                            <a href="blog-posts/{attr(post['id'])}.html">
                            <img loading="lazy" src="{attr(thumbnail(post['image']))}" alt="{attr(post['title'])}">
                            </a>
                        </div>
                        <a href="blog-posts/{attr(post['id'])}.html"><h4>{html.escape(post['title'])}</h4></a>
                        <p class="home-post-date">{html.escape(post['date'])}</p>
                        <p>{html.escape(post['excerpt'])}</p>
                    </div>
                </div>'''


def write_home_posts(metadata):
    """Returns (number of cards, whether index.html changed). Skips quietly if
    the section has been removed from the homepage."""
    with open(HOME_PATH, "r") as f:
        page = f.read()
    if START not in page or END not in page:
        return 0, False

    posts = metadata["posts"][:COUNT]
    cards = "\n                ".join(
        render_card(post, delay=100 * (i + 1)) for i, post in enumerate(posts)
    )
    block = f"{START}\n                {cards}\n                {END}"
    updated = re.sub(
        re.escape(START) + r".*?" + re.escape(END), lambda _: block, page, flags=re.S
    )
    if updated == page:
        return len(posts), False
    with open(HOME_PATH, "w") as f:
        f.write(updated)
    return len(posts), True
