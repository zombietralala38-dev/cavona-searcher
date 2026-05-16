# 🔍 Cavona Searcher

**A professional, easy-to-use search engine for educational resources, news sources, and research papers - Perfect for school projects!**

---

## 📋 Features

✅ **Comprehensive Search** - Search through 15+ trusted resources
✅ **Safety Indicators** - Know which sources are verified ✓, caution ⚠, or danger ✕
✅ **Smart Filtering** - Filter by category (Educational, News, Research)
✅ **Dual View Modes** - Quick summary or detailed information
✅ **Mobile Friendly** - Works perfectly on phones and tablets
✅ **No External Dependencies** - Pure HTML, CSS, and JavaScript
✅ **School Ready** - Designed for student research projects
✅ **Fast Performance** - Instant search results

---

## 🎯 How to Use

### Getting Started
1. Open `index.html` in your web browser
2. You'll see a Google-like search interface
3. Start searching!

### Searching
- **Type your search** in the search box (e.g., "climate", "history", "science")
- **Press Enter or click Search**
- Results appear instantly
- **Click any URL** to visit the resource

### Filtering Results

**By Category:**
- Select from dropdown: "All Categories", "Educational Resources", "News Sources", or "Research & Academic"

**By Safety:**
- "All Results" - See everything
- "✓ Verified Only" - Only trusted, fact-checked sources
- "⚠ Show Caution Items" - Includes sources that need verification

### Viewing Modes

**Short View** (Default)
- Quick summary of each resource
- Title, URL, brief description
- Perfect for quick scanning

**Extended View**
- Full details including:
  - Founded/Year
  - Coverage area
  - Reliability/Quality rating
- Best for research papers and detailed analysis

---

## 📚 Included Resources

### Educational Resources (5)
- Khan Academy
- Coursera
- Wikipedia
- PBS Learning Media
- National Geographic Kids

### News Sources (5)
- BBC News
- Reuters
- Associated Press
- NPR
- The Conversation

### Research & Academic (5)
- Google Scholar
- PubMed Central
- JSTOR Daily
- MIT OpenCourseWare
- Stanford AI Index

---

## 🛡️ Safety Levels

### ✓ Verified
- Established, trustworthy sources
- Fact-checked and reliable
- Recommended for school projects

### ⚠ Caution
- User-edited content (like Wikipedia)
- Cross-reference recommended
- Verify information before using

### ✕ Danger
- Unverified or unreliable sources
- Not recommended for academic work
- Flag false or misleading information

---

## 📁 File Structure

```
cavona-searcher/
├── index.html          # Main search interface
├── css/
│   └── styles.css      # Complete professional styling
├── js/
│   ├── data.js         # Resource database (15+ sources)
│   ├── search.js       # Search functionality
│   ├── filter.js       # Filter management
│   └── display.js      # Display utilities
├── README.md           # This file
└── .gitignore          # Git configuration
```

---

## 🎨 Customization

### Adding Images
You can add your own images to the interface:
1. Create an `images/` folder
2. Add your logo, icons, etc.
3. Update `css/styles.css` to reference images
4. Example: `background-image: url('images/your-image.png')`

### Adding More Resources
Edit `js/data.js` and add to the `resourcesDatabase` array:

```javascript
{
    id: 16,
    name: "Resource Name",
    category: "educational", // or "news" or "research"
    url: "https://example.com",
    description: "Brief description of the resource",
    safety: "verified", // or "caution" or "danger"
    details: {
        founded: "Year",
        coverage: "What it covers",
        quality: "Assessment"
    }
}
```

### Changing Colors
Edit `css/styles.css`:
- Primary color: `#667eea` (purple)
- Accent color: `#764ba2` (dark purple)
- Change to your preferred colors

---

## 💡 Tips for School Projects

✅ **Use Verified Sources** - Filter by "✓ Verified Only" for your bibliography
✅ **Cross-Reference** - Check information on multiple sources
✅ **Cite Your Sources** - Use the full URLs provided
✅ **Extended View** - Use for detailed research and citations
✅ **Fact-Check** - Always verify facts before including in your work
✅ **Document URLs** - Copy URLs from here directly for your bibliography

---

## 🌐 Browser Support

- ✅ Chrome/Chromium
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Mobile browsers

---

## 📝 Notes for Students

### When Using These Resources:
1. **Always check safety indicators** before using a source
2. **Wikipedia is helpful but not authoritative** - Use it for background, then cite original sources
3. **Verify quotes and data** from multiple sources
4. **Include full URLs** in your bibliography
5. **Ask your teacher** if you're unsure about a source

### Good Academic Practice:
- Never copy-paste without attribution
- Paraphrase and cite sources
- Use the extended view for detailed citations
- Keep a list of all sources you use
- Cross-reference important facts

---

## 🔧 Technical Details

- **HTML5** - Semantic markup
- **CSS3** - Modern responsive design with gradients and animations
- **Vanilla JavaScript** - No frameworks or dependencies
- **Mobile Responsive** - Works on all screen sizes
- **Accessible** - Keyboard navigation support

---

## 📞 Support & Questions

For questions about the tool or resources:
1. Check the README thoroughly
2. Try different search terms
3. Use filter options
4. Ask your teacher or librarian

---

## 📄 License & Attribution

This search tool was created for educational purposes. All resources linked are public and maintained by their respective organizations.

**Created by:** Cavona Searcher Team  
**Purpose:** Educational resource discovery for students  
**Last Updated:** 2026

---

## 🚀 Future Updates

Potential improvements:
- Add more resources to database
- User favorites/bookmarks
- Print-friendly citations
- Export search results
- Dark mode
- Multi-language support

---

**Happy Searching! 🎓**

*Remember: Good research starts with good sources.*