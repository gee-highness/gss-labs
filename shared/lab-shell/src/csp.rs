//! An app with a strict script policy only runs inline scripts whose hash it lists. The installer's list is for
//! the installer's pages, so a downloaded page (signed, and checked) needs its own.
use base64::Engine;
use sha2::{Digest, Sha256};

/// `'sha256-…'` for each inline script, as a browser sees its text.
pub fn inline_script_hashes(html: &str) -> Vec<String> {
    let html = html.replace("\r\n", "\n").replace('\r', "\n");
    let lower = html.to_ascii_lowercase();
    let (mut found, mut at) = (Vec::new(), 0);
    while let Some(open) = lower[at..].find('<').map(|i| at + i) {
        if lower[open..].starts_with("<!--") {
            at = lower[open + 4..]
                .find("-->")
                .map_or(html.len(), |i| open + 4 + i + 3);
            continue;
        }
        let is_script = lower[open..].starts_with("<script")
            && lower[open + 7..].starts_with([' ', '\n', '\t', '/', '>']);
        let Some(tag_end) = lower[open..].find('>').map(|i| open + i + 1) else {
            break;
        };
        at = tag_end;
        if is_script {
            let end = lower[tag_end..]
                .find("</script")
                .map_or(html.len(), |i| tag_end + i);
            if !lower[open..tag_end].contains(" src=") {
                found.push(format!(
                    "'sha256-{}'",
                    base64::engine::general_purpose::STANDARD
                        .encode(Sha256::digest(&html.as_bytes()[tag_end..end]))
                ));
            }
            at = end;
        }
    }
    found
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn hashes_each_inline_script_and_nothing_else() {
        // sha256 of "alert('Hello, world.');", the example in the CSP specification
        let hello = "'sha256-qznLcsROx4GACP2dm0UCKCzCG+HiZ1guq6ZZDob/Tng='";
        assert_eq!(
            inline_script_hashes(
                "<p>a</p><script>alert('Hello, world.');</script><SCRIPT src=x.js></SCRIPT>"
            ),
            [hello]
        );
        assert_eq!(inline_script_hashes("<!-- <script>no()</script> --><script type=\"module\">alert('Hello, world.');</script>"), [hello]);
        assert_eq!(
            inline_script_hashes("<script>a()\r\nb()</script>"),
            inline_script_hashes("<script>a()\nb()</script>")
        );
        assert!(inline_script_hashes("<scripts>x</scripts> <").is_empty());
    }
}
