# Job Hunter frontend design standard

Job Hunter helps users turn their confirmed experience into a CV for a specific role. Give each screen one main task, with its evidence, status, and next action close together.

## Identity

The approved mark depicts a running ninja releasing a CV tilted 45° at hand height. The wordmark reads **Job Hunter**. The brand line is **Tạo CV theo từng vị trí ứng tuyển**. Use it when the product needs an introduction.

| Use                                      | File on light surfaces                                            | File on dark surfaces                                             |
| ---------------------------------------- | ----------------------------------------------------------------- | ----------------------------------------------------------------- |
| Header and footer                        | [Horizontal logo](../apps/web/public/brand/logo.svg)              | [Horizontal logo](../apps/web/public/brand/logo-dark.svg)         |
| Standalone lettering and account screens | [Job Hunter wordmark](../apps/web/public/brand/wordmark.svg)      | [Job Hunter wordmark](../apps/web/public/brand/wordmark-dark.svg) |
| Collapsed navigation and compact spaces  | [Ninja mark](../apps/web/public/brand/mark.svg)                   | [Ninja mark](../apps/web/public/brand/mark-dark.svg)              |
| Browser tab                              | [Favicon](../apps/web/public/brand/favicon.svg)                   | Same asset                                                        |
| Apple home-screen shortcut               | [Apple touch icon](../apps/web/public/brand/apple-touch-icon.png) | Same asset                                                        |
| Shared links                             | [Social image](../apps/web/public/brand/social-card.png)          | Same asset                                                        |

Use the horizontal logo in shared navigation at **224 px wide on desktop** and **196 px wide below 768 px**. Use the corresponding width token and let the image shrink if the available space is narrower. Use the **32 px mark** for collapsed navigation or compact spaces that already identify the product. Preserve the intrinsic aspect ratio and use the version suited to the surrounding surface. Give a logo link the accessible name `Job Hunter` once, through either the image alt text or the link's label.

Below 768 px, give the workspace the full screen width. Open the sidebar from the left with the page header's menu button or a rightward swipe. Close it with the close button, Escape, a tap outside, or navigation. At 768 px and above, keep the sidebar flush against the left edge. When expanded, show the wordmark and place the collapse button to its right. When collapsed, use the ninja mark as the expand button and show its expand icon on hover and keyboard focus.

## Color and theme

The product starts with the **Mặc định** palette. Use neutral grays for surfaces, dividers, selection, and keyboard focus. Keep color for the logo and semantic status. The **Job Hunter** palette uses rust accents and a black background in dark mode. The official site uses Job Hunter and sets its own landing page colors.

The logo palette is **ink green** `#173C35`, **rust** `#BC542F`, and **paper** `#FFF2D9`. Use [theme.css](../assets/brand/theme.css) as the source of truth for colors and geometry. Apply each semantic surface and its matching foreground together.

The default palette uses these values in the product.

| Token                            | Light                             | Dark                              |
| -------------------------------- | --------------------------------- | --------------------------------- |
| `background` / `foreground`      | `#FFFFFF` / `#181818`             | `#212121` / `#F5F5F5`             |
| `sidebar`                        | `#F9F9F9`                         | `#181818`                         |
| `card`                           | `#FFFFFF`                         | `#272727`                         |
| `primary` / `primary-foreground` | `#181818` / `#FFFFFF`             | `#F5F5F5` / `#181818`             |
| `secondary` and `accent`         | `#EAEAEA`                         | `#393939`                         |
| `muted` / `muted-foreground`     | `#F5F5F5` / `#595959`             | `#2F2F2F` / `#B4B4B4`             |
| `border` / `input` / `ring`      | `#E5E5E5` / `#858585` / `#606060` | `#404040` / `#808080` / `#BCBCBC` |

Use the foreground color on the sidebar, cards, secondary controls, and selected items. Informational labels pair the secondary surface with muted text. Both palettes share the success, warning, and destructive colors below.

For primary actions, pair `primary` with `primary-foreground`. Use `primary-border` for the button edge and `ring` for keyboard focus. Derive the hover and pressed fills from the primary color and its foreground so they stay consistent across surfaces.

The **Job Hunter** palette uses these values in **Đầy đủ** mode. The public site uses its own landing page styles.

| Token                                    | Light                 | Dark                  | Use                                             |
| ---------------------------------------- | --------------------- | --------------------- | ----------------------------------------------- |
| `background` / `foreground`              | `#FFFFFF` / `#111111` | `#000000` / `#F5F5F5` | Workspace and body text                         |
| `card` / `card-foreground`               | `#FFFFFF` / `#111111` | `#111111` / `#F5F5F5` | Distinct surfaces such as sign-in or a dialog   |
| `primary` / `primary-foreground`         | `#FA8659` / `#35231C` | `#FCC0A9` / `#111111` | Main action                                     |
| `secondary` / `secondary-foreground`     | `#EEEEEE` / `#242424` | `#242424` / `#EEEEEE` | Supporting actions                              |
| `muted` / `muted-foreground`             | `#F5F5F5` / `#525252` | `#181818` / `#A3A3A3` | Quiet surfaces and supporting text              |
| `accent` / `accent-foreground`           | `#FEE7DE` / `#573427` | `#40281F` / `#F7D4C6` | Selection and low-emphasis highlights           |
| `success` / `success-foreground`         | `#EAF2EC` / `#285037` | `#14231A` / `#B9DDC2` | Confirmed facts and approved revisions          |
| `warning` / `warning-foreground`         | `#F7EEDC` / `#664411` | `#2A2113` / `#ECCC90` | Facts to verify and revisions awaiting approval |
| `info` / `info-foreground`               | `#EEEEEE` / `#434343` | `#242424` / `#D6D6D6` | Processing and informational notices            |
| `destructive` / `destructive-foreground` | `#A12A36` / `#FFFFFF` | `#F3A3A7` / `#341418` | Error states and destructive actions            |
| `border`                                 | `#DEDEDE`             | `#333333`             | Section dividers                                |
| `input`                                  | `#858585`             | `#737373`             | Visible control boundaries                      |
| `ring`                                   | `#A2573A`             | `#FCB093`             | Keyboard focus                                  |

## Layout and typography

- Use the product's **Giao diện** page as the reference for workspace layout. Group related content by task and give each group one panel. Keep independent objects such as the CV sheet on their own surface.
- Center the workspace in a container up to **1264 px** wide. Use horizontal gutters of 16 px on phones, 24 px from 768 px, and 48 px from 1024 px. Use 4, 8, 12, 16, 24, 32, and 48 px as the spacing scale. Use the shared 10 px radius on controls and panels.
- Start with one column. At 1024 px and above, a document workspace can use a main content column and a 280–320 px side column for context and actions. Keep the same content and keyboard reading order when the columns stack.
- The product app defaults to **OpenAI Sans** from the device's installed fonts. It uses **Geist Sans** when OpenAI Sans is unavailable. The official website uses Geist for its base interface font. Both builds serve Geist 1.8.0 with Vietnamese glyphs and weights 100 through 900. Use sentence case and check Vietnamese diacritics at each size. Keep the CV preview and exported content styled by the CV template. [Geist release](https://github.com/vercel/geist-font/releases/tag/1.8.0) · [Font license](../assets/brand/fonts/geist/OFL.txt)

| Text role                              | Size / line height                          | Weight  |
| -------------------------------------- | ------------------------------------------- | ------- |
| Page heading                           | 24/32 px below 768 px, 30/36 px from 768 px | 600     |
| Section heading                        | 20/28 px                                    | 600     |
| Body and form fields                   | 16/24 px                                    | 400     |
| Navigation, controls, and field labels | 14/20 px                                    | 500     |
| Supporting metadata                    | 12/16 px                                    | 400–500 |

## Components, states, and copy

- Use shared shadcn/ui primitives and semantic theme tokens. Give each decision area one prominent primary action. Use links for navigation and buttons for operations. Put status and feedback close to the item or action they describe.
- Use visible labels for inputs. Put format limits by the input and describe the fix beside an invalid field. Keep entered values available when a request fails.
- Name actions with a verb and its object, such as `Tải tài liệu`, `Tìm việc làm`, `Duyệt và nộp`, and `Tải CV`. Use concise Vietnamese in the interface and retain the original language of source excerpts.
- Pair every status color with a label. Use `Đang xử lý` for work in progress, `Cần xác minh` for unresolved evidence, and `Đã duyệt` for a successful approval. For an empty search, explain the outcome and offer `Dán mô tả công việc`. For a failed upload, identify the affected file and offer a retry.
- Keep the core action and its state visible at mobile widths. Use the `ring` token for a visible keyboard focus indicator with an offset. Use a 44 × 44 px touch area for primary controls, meaningful accessible names for icon controls, and the user's reduced-motion preference for transitions.
- Apply WCAG 2.2 AA. Verify text at 4.5:1 for normal text and 3:1 for large text. Check 3:1 for required control boundaries and indicators against adjacent colors, and verify pointer targets and focus visibility. [Text contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) · [Control contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html) · [Target size](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) · [Focus visibility](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html)

### Workspace sections

Use the shared styles in [the product stylesheet](../apps/web/app/globals.css) for signed-in pages, authentication forms, and dialogs.

- Place the page title and its primary action above the content. Put each section heading above its panel, with related actions on the same line when space allows. Use `--workspace-gap` between sections, `--section-gap` between nested groups, and `--component-gap` between headings, panels, and previews. Keep panel padding independent of these gaps.
- Use `workspace-panel` for the card surface, thin border, 10 px radius, and subtle shadow. Use `workspace-rows` for inset dividers and horizontal padding in a group of rows. Use `--panel-padding` for standalone forms and empty states. Tables can extend to the panel edges.
- In list and table rows, use `row-icon` to align leading icons at the active density. Tint the background with the icon color when the title has secondary text. Use `bg-transparent` for a title alone.
- Align each setting's label and optional description on the left and the control on the right. Stack long fields when the panel is narrow. Place previews and sliders below the label. Use `--cell-padding` for setting rows and `--row-padding` for compact lists.
- Keep the main action visible on phones. Use labeled icon buttons for familiar actions and show the full text when a row expands. Allow descriptions, evidence, and messages to wrap. Respect the active palette, text size, weight, density, and motion across the product.

## Screen patterns

| Flow                       | Content and action                                                                                                                                                                                                                           |
| -------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Sign-in and sign-up        | Put the Job Hunter wordmark above a single form. Keep field labels, recovery, and validation near the input and primary action.                                                                                                              |
| Profile and evidence       | Present facts in rows with confirmation status. Open the matching excerpt from the fact and keep confirmation and corrections close to the evidence.                                                                                         |
| Job search                 | Keep role and location filters near the results. Show the source and original link. Provide `Nhập liên kết` for multiple URLs and `Dán mô tả công việc` for incomplete listings. Show the outcome of each link separately.                   |
| Application table          | Show one row per opening. Keep preparation, submission, and recruitment status distinct. On narrow screens, keep the role, current action, and status visible. Show the selected destinations before batch approval.                         |
| CV review and download     | Show the CV, recipient, message, answers, and attachments together. On desktop, place the CV to the left and the destination, approval, and downloads to the right. Stack the context and actions after the CV on narrow screens.            |
| CV revision and submission | Show the revision and approval status. Use `Duyệt và nộp` to authorize sending the reviewed package. Offer PDF, Markdown, and LaTeX downloads after approval. Changes to the content or destination return the UI to `Chờ duyệt`.            |
| Submission and tracking    | Show `Đã gửi` after channel acceptance and `Đã nhận hồ sơ` after employer acknowledgment. Use `Cần thao tác` for a manual step and `Chưa xác định kết quả` for an interrupted send. Link the response that supports each recruitment status. |
| Automation settings        | Show sending and tracking permissions separately. Display `Tự động nộp không cần duyệt` as off and disabled, with a short explanation that v1 requires approval.                                                                             |

## Appearance preferences

[appearance.ts](../assets/brand/appearance.ts) defines the option lists and defaults. Render controls from those lists even when a list contains one option. Persist stable IDs together under `job-hunter:appearance:v1` in browser storage. On read, resolve each saved ID against the available options so a removed or disabled option resets only its own setting.

| Preference   | Default       | How to extend                                                                                                                                                                                                                                                               |
| ------------ | ------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Theme        | `light`       | Add an option with a display label and its light or dark color scheme.                                                                                                                                                                                                      |
| Palette      | `default`     | Add its ID to the palette list and define the matching `data-palette` CSS selectors for both color schemes. Keep saved `job-hunter` selections. Store a validated six-digit hex value in `customColor` for the custom picker.                                               |
| Palette mode | `full`        | Use `data-palette-mode` on the document and theme previews. **Đơn giản** (`normal`) colors primary actions, selected controls, text selection, and focus. **Đầy đủ** (`full`) also tints surfaces, dividers, and navigation. Keep status colors independent of the palette. |
| Language     | `vi`          | Add the locale ID and its translated messages. Use the selected language on the document and for localized formatting.                                                                                                                                                      |
| Font         | `openai-sans` | Register the font stack and its CSS variable. For a webfont, confirm deployment rights and verify the original files cover the required weights and Vietnamese glyphs before enabling it.                                                                                   |
| Icon set     | `lucide`      | Use Lucide, Phosphor, LobeHub, or OpenAI for workspace controls, navigation, and previews. LobeHub uses Lucide and Lobe UI extensions. OpenAI uses Apps SDK UI icons with Lucide for missing roles. Apply the saved set on first paint and keep brand marks independent.    |
| Weight       | `400`         | Use 50-unit steps from 200 to 600 for body text. Derive medium and semibold weights from the selected base. Scale Lucide strokes from 1.5 to 2.5 and adjust Phosphor and OpenAI outlines at the same steps.                                                                 |
| Text size    | `default`     | Scale interface text and icons together across five sizes from 14 to 18 px in 1 px steps at the default root size. Use the body size for standard icons and 0.75×, 1.25×, and 1.5× for other sizes. Preserve button targets and the CV template's typography.               |
| Density      | `compact`     | **Gọn**, **Tiêu chuẩn**, and **Thoáng** use 44, 46, and 48 px controls. At 768 px and up with a fine pointer and hover, reduce inputs, selects, buttons, and menu rows by 8 px. Keep 44 px touch targets. Restore legacy `comfortable` as `default`.                        |
| Motion       | `smooth`      | Apply the selected motion to menus and previews. In the sample assistant reply, fade in the whole message or reveal words in sequence. Show the full message immediately when motion is off or reduced.                                                                     |

## Next.js setup

1. Import [the shared global stylesheet](../assets/brand/globals.css) from each app's root layout. It loads the brand tokens after Tailwind and maps the sans-serif font to `--brand-font-sans`. Use `loadAppearance`, `saveAppearance`, and `applyAppearance` at the product app root to restore the user's choice and set the palette, language, and dark class consistently. [shadcn/ui theming](https://ui.shadcn.com/docs/theming)
2. Use `apps/web/public/brand/` as the source for brand images. The product app serves them under `/brand/`. The official site imports the same files into its own build. Select the logo variant using the current theme. [Next.js public folder](https://nextjs.org/docs/app/api-reference/file-conventions/public-folder)
3. Use the shared favicon, Apple touch icon, and 1200 × 630 social image in both apps' metadata. Set each app's `metadataBase` to its own public origin. [Next.js metadata](https://nextjs.org/docs/app/api-reference/functions/generate-metadata)

## Frontend review

- Check the affected screen at 320, 390, 768, and 1440 px in both themes. Confirm that the logo, Vietnamese labels, long source names, and primary action fit.
- Use the keyboard to complete the main interaction. Check focus visibility, form errors, and supported loading, empty, and success states.
- For CV changes, verify that editing content or changing the destination blocks submission and all three downloads until the applicant approves the new revision.
- For application tracking, check that an ambiguous response preserves the last confirmed status and that a queued submission can be cancelled before dispatch.
- When changing the app shell or metadata, verify the logo variant, browser tab icon, and link preview.
