async function getOgImage(url: string) {
  try {
    const res = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0" }});
    const text = await res.text();
    const match = text.match(/<meta[^>]*property="(?:og:image|twitter:image)"[^>]*content="([^"]+)"/i) || text.match(/<meta[^>]*content="([^"]+)"[^>]*property="(?:og:image|twitter:image)"/i);
    // fallback to first img src
    const imgMatch = text.match(/<img[^>]*src="([^"]+)"/i);
    console.log(url, "=>", match ? match[1] : (imgMatch ? imgMatch[1] : 'not found'));
  } catch (e) {
    console.error(url, "error", e);
  }
}

const urls = [
  "https://baocantho.com.vn/mot-ngay-du-xuan-can-gio-tron-niem-vui-cho-ca-gia-dinh-ven-ky-uc-cho-nhieu-mua-tet-a198837.html",
  "https://laodong.vn/lao-dong-cuoi-tuan/mua-thu-hoach-987709.ldo",
  "https://vnexpress.net/mua-nuoc-noi-o-an-giang-4368383.html",
  "https://tcdulichtphcm.vn/du-khao/toi-chua-huong-ngam-thieu-nu-rang-ngoi-ben-dong-suoi-no-hoa-c14a43134.html"
];

urls.forEach(getOgImage);
