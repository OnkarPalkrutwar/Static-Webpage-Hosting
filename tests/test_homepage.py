from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC_DIR = ROOT / "src"


def test_src_files_exist():
    assert (SRC_DIR / "index.html").is_file()
    assert (SRC_DIR / "styles.css").is_file()
    assert (SRC_DIR / "script.js").is_file()


def test_homepage_is_responsive_and_valid():
    html = (SRC_DIR / "index.html").read_text(encoding="utf-8")
    assert 'name="viewport"' in html
    assert "width=device-width, initial-scale=1.0" in html
    assert 'href="styles.css"' in html
    assert 'src="script.js"' in html


def test_ecommerce_sections_present():
    html = (SRC_DIR / "index.html").read_text(encoding="utf-8")
    assert "UrbanCart" in html
    assert 'id="categories"' in html
    assert 'id="products"' in html
    assert 'id="cartCount"' in html
    assert "Add to Cart" in html


def test_css_has_responsive_media_queries():
    css = (SRC_DIR / "styles.css").read_text(encoding="utf-8")
    assert "@media (max-width: 992px)" in css
    assert "@media (max-width: 768px)" in css
    assert "@media (max-width: 560px)" in css
