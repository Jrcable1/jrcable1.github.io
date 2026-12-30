# RR Explorer website

Informational site and feature showcase for RR Explorer, hosted from the root of the main branch on GitHub Pages.

The homepage is based on signed RR Explorer 1.4.8 Beta 15 (app commit b9594933c3da3f62fe5cc031a30a4ee3deb14c34). Interactive app tour uses fictional sample files, reserved example.com email addresses/hosts and documentation network addresses. Browser-only demonstration: no real file access, authentication, upload, cookies, telemetry, storage persistence, or service APIs. The preview is not the Android app, and current beta limitations are described on the homepage. Provider and alternate launcher artwork is taken from the existing RR Explorer Android source.

Do not rename or replace the verified ownership HTML file, change the canonical home/privacy/terms URLs or change the existing signature logo during Google OAuth review. Privacy policy and terms source are unchanged by this homepage redesign. No APK download is hosted. The user's proposed custom image backgrounds and imported icon packs are not implemented in Beta 15.

The pre-redesign website is preserved at commit 51925689d071fb46739eee114f2f96d344ce5ab0.


## Website continuation checkpoint — 2026-12-29

- Previous published design: `80d99da407407b9a2b37da1cd266a89e68322de3` (Pages build/deployment 52471837917 succeeded). Live desktop verified: all demo files and transfers are fictional; Properties, copy/move/cancel, reset, layouts, palette and animation options function.
- Public support links use this website repository's Issues tracker, consistent with the existing privacy and terms pages; the Android application source remains private. No public release APK is hosted.
- On narrow screens (600 CSS pixels or less), the workspace opens tabbed for readable full-width file rows. A deliberate layout selection is kept until reset; an untouched layout adapts when the viewport crosses the breakpoint. Touch-target sizes are improved on narrow screens. Syntax, internal anchor/tab correspondence, private-repository link removal and simulated desktop/compact layout state tests passed. Desktop live browser testing preceded these changes; real phone-size rendering and device testing remain pending.
- Preserve canonical homepage and legal page URLs, legal page files, Google verification file, and signature logo while OAuth review is pending. Do not publish unapproved APKs or represent pending review as resolved.

## OAuth website disclosure checkpoint — 2026-12-29

- Updated the privacy policy for 1.4.8 Beta 15, including OneDrive, MEGA, SMB and FTP/FTPS, session and retention details, Google Drive scope rationale, user notification commitment and privacy choices. Checked the app source and the Settings → About policy link. Aligned terms and homepage copy; no functional changes.
- Previous website baseline: `7b3eea7e1a4286daa4145d03100d9a53c6639177`. Preserve all verification assets, URLs, logo and OAuth configuration. Domain ownership review and restricted-scope approval remain pending. No app source or APK changes.
