# NikfyTech Website — GitHub Pages

Official website for **NikfyTech**, owned by **Nikhil Sharma**. It includes responsive layouts, animations, button sound effects, project dialogs, FAQs, and a contact form connected to **capcut712nik@gmail.com**.

## Files

Upload these four files and the `images/` folder to the root of the same GitHub repository:

- `index.html` — website content and metadata
- `style.css` — responsive styling and animations
- `script.js` — navigation, sound effects, dialogs, and contact-form behavior
- `README.md` — setup and hosting instructions
- `images/nikfytech-wordmark.png` — full company logo used in the header and footer
- `images/nikfytech-icon.png` — NT symbol used as the browser favicon

Keep all filenames and the `images/` folder unchanged. The HTML connects to the files using relative paths such as `./style.css`, `./script.js`, and `./images/nikfytech-wordmark.png`.

## Publish on GitHub Pages

1. Create a GitHub repository.
2. Upload all four files to the repository root.
3. Open the repository **Settings**.
4. Select **Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Select the **main** branch and **/(root)** folder.
7. Save and wait for GitHub to finish deployment.
8. Open the public website address shown on the Pages settings screen.

No build command, Node.js installation, environment variables, or additional folders are required on GitHub.

## Contact Form Activation

The contact form uses FormSubmit to deliver inquiries to **capcut712nik@gmail.com** without storing a Gmail password or other credentials.

After publishing:

1. Submit one test inquiry from the live website.
2. Open the Gmail inbox for **capcut712nik@gmail.com**.
3. Find the FormSubmit activation email; check Spam if necessary.
4. Click its activation link.
5. Submit another test inquiry and confirm it arrives.

If automatic delivery is unavailable, the form provides an **Open Gmail** fallback with the inquiry already filled in.

## Editing

- Change page text and contact details in `index.html`.
- Change colors, spacing, fonts, and animations in `style.css`.
- Change interactions and the `CONTACT_EMAIL` value in `script.js`.

If you change the contact email, update it in both `index.html` and `script.js`, then repeat FormSubmit activation for the new address.

## Local Preview

You can open `index.html` directly in a browser. Keep `style.css`, `script.js`, and the `images/` folder beside it so the page and logos load correctly.
