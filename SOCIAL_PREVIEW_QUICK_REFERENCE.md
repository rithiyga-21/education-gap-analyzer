# Social Link Preview Meta Tags - Quick Reference

## File Location
📁 `public/index.html` (lines 18-42)

## Preview Image Location
📁 `public/preview.png` (1200×630 pixels)  
🌐 Accessible at: https://education-analyzer.web.app/preview.png

---

## Meta Tags Code (Ready to Copy)

```html
<!-- Open Graph / Facebook -->
<meta property="og:type" content="website" />
<meta property="og:url" content="https://education-analyzer.web.app/" />
<meta property="og:title" content="Education Gap Analyzer" />
<meta property="og:description" content="Smart education analytics platform to identify learning gaps, visualize performance, and improve academic outcomes" />
<meta property="og:image" content="https://education-analyzer.web.app/preview.png" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />
<meta property="og:image:type" content="image/png" />
<meta property="og:locale" content="en_US" />

<!-- Twitter -->
<meta property="twitter:card" content="summary_large_image" />
<meta property="twitter:url" content="https://education-analyzer.web.app/" />
<meta property="twitter:title" content="Education Gap Analyzer" />
<meta property="twitter:description" content="Smart education analytics platform to identify learning gaps, visualize performance, and improve academic outcomes" />
<meta property="twitter:image" content="https://education-analyzer.web.app/preview.png" />

<!-- LinkedIn -->
<meta property="linkedin:title" content="Education Gap Analyzer" />
<meta property="linkedin:description" content="Smart education analytics platform to identify learning gaps, visualize performance, and improve academic outcomes" />

<!-- WhatsApp / Telegram -->
<meta property="og:site_name" content="Education Gap Analyzer" />
<meta property="og:type" content="website" />
```

---

## Platform Preview Examples

### Facebook
- **Title**: Education Gap Analyzer
- **Description**: Smart education analytics platform to identify learning gaps, visualize performance, and improve academic outcomes
- **Image**: Modern blue-to-purple gradient with text
- **URL**: https://education-analyzer.web.app/

### Twitter/X
- **Card Type**: Large Image Summary
- **Title**: Education Gap Analyzer  
- **Description**: Smart education analytics platform to identify learning gaps, visualize performance, and improve academic outcomes
- **Image**: 1200×630px preview image

### LinkedIn
- **Title**: Education Gap Analyzer
- **Description**: Smart education analytics platform to identify learning gaps, visualize performance, and improve academic outcomes
- **Image**: 1200×630px preview image

### WhatsApp / Telegram
- **Title**: Education Gap Analyzer
- **Description**: Smart education analytics platform to identify learning gaps, visualize performance, and improve academic outcomes
- **Image**: 1200×630px preview image
- **Site**: Education Gap Analyzer

---

## Deployment Commands

```bash
# Build the project
npm run build

# Deploy to Firebase
firebase deploy
```

**Live URL**: https://education-analyzer.web.app/  
**Status**: ✅ DEPLOYED

---

## Customization Guide

### Change Title
```html
<meta property="og:title" content="YOUR NEW TITLE" />
<meta property="twitter:title" content="YOUR NEW TITLE" />
<meta property="linkedin:title" content="YOUR NEW TITLE" />
```

### Change Description
```html
<meta property="og:description" content="YOUR NEW DESCRIPTION" />
<meta property="twitter:description" content="YOUR NEW DESCRIPTION" />
<meta property="linkedin:description" content="YOUR NEW DESCRIPTION" />
```

### Change Image
1. Replace `public/preview.png` with your new image (1200×630px)
2. Update all image URLs (keep the same URL if file is named `preview.png`)
3. Rebuild and deploy:
   ```bash
   npm run build && firebase deploy
   ```

### Change Language
Update `og:locale` value:
```html
<meta property="og:locale" content="en_US" />  <!-- English -->
<meta property="og:locale" content="hi_IN" />  <!-- Hindi -->
<meta property="og:locale" content="es_ES" />  <!-- Spanish -->
<meta property="og:locale" content="fr_FR" />  <!-- French -->
```

---

## Verification Tools

- **Facebook Debugger**: https://developers.facebook.com/tools/debug/
- **Twitter Card Validator**: https://cards-dev.twitter.com/validator
- **LinkedIn Post Inspector**: https://www.linkedin.com/post-inspector/
- **Pinterest Rich Pins**: https://developers.pinterest.com/tools/url-debugger/

---

## Support

✅ All meta tags are W3C compliant  
✅ All meta tags are production-ready  
✅ No breaking changes  
✅ Fully tested and deployed  

Last Updated: December 13, 2025
