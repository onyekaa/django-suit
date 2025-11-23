# Django Suit - Tailwind CSS Migration

This document describes the migration from Bootstrap 4 to Tailwind CSS with modern, shadcn-ui-inspired components.

## Overview

Django Suit has been completely rewritten to use:
- **Tailwind CSS 3.x** - Modern utility-first CSS framework
- **Alpine.js 3.x** - Lightweight JavaScript framework for interactivity
- **Modern Design System** - shadcn-ui inspired component library
- **PostCSS** - Modern CSS processing pipeline

## What Changed

### Dependencies
- ❌ Removed: Bootstrap 4, Bower, Sass
- ✅ Added: Tailwind CSS, Alpine.js, PostCSS, @tailwindcss/forms

### Build System
- **Old**: Gulp + Sass → CSS compilation
- **New**: Gulp + PostCSS + Tailwind → Optimized CSS

### Design System
- **Color Palette**: Preserved original Django Suit colors with extended Tailwind shades
  - Primary: `#4298de` (blue)
  - Success: `#4acb68` (green)
  - Danger: `#e04f3c` (red)
  - Warning: `#f3c544` (yellow)
  - Dark: `#252830` (charcoal)

- **Typography**: Roboto font family (preserved from original)
- **Components**: Modern, accessible, shadcn-ui-style components

## Installation

### 1. Install Dependencies

```bash
npm install
```

This installs:
- Tailwind CSS 3.3.5
- Alpine.js 3.13.3
- PostCSS 8.4.31
- Autoprefixer 10.4.16
- @tailwindcss/forms 0.5.7
- Gulp 4.0.2
- Browser-sync 2.29.3

### 2. Build CSS

```bash
# Development build with watch
npm run dev
# or
gulp

# Production build (optimized)
npm run build
```

### 3. Run Django Development Server

```bash
cd demo
python manage.py runserver
```

Visit `http://localhost:8001` for live-reload development (proxied through Browser-sync)

## New Component Library

### Buttons

```html
<button class="btn btn-primary btn-md">Primary Button</button>
<button class="btn btn-secondary btn-md">Secondary Button</button>
<button class="btn btn-success btn-md">Success Button</button>
<button class="btn btn-danger btn-md">Danger Button</button>
<button class="btn btn-outline btn-md">Outline Button</button>

<!-- Sizes -->
<button class="btn btn-primary btn-sm">Small</button>
<button class="btn btn-primary btn-md">Medium</button>
<button class="btn btn-primary btn-lg">Large</button>
```

### Cards

```html
<div class="card">
  <div class="card-header">
    <h3 class="card-title">Card Title</h3>
    <p class="card-description">Card description text</p>
  </div>
  <div class="card-content">
    <!-- Content here -->
  </div>
  <div class="card-footer">
    <!-- Footer content -->
  </div>
</div>
```

### Form Inputs

```html
<div class="form-group">
  <label class="label">Label Text</label>
  <input type="text" class="input" placeholder="Enter text">
  <p class="text-xs text-gray-500 mt-1">Helper text</p>
</div>

<div class="form-group">
  <label class="label">Textarea</label>
  <textarea class="textarea" rows="4"></textarea>
</div>

<div class="form-group">
  <label class="label">Select</label>
  <select class="select">
    <option>Option 1</option>
    <option>Option 2</option>
  </select>
</div>
```

### Alerts

```html
<div class="alert alert-info">
  <p class="alert-title">Information</p>
  <p class="alert-description">This is an info message</p>
</div>

<div class="alert alert-success">Success message</div>
<div class="alert alert-warning">Warning message</div>
<div class="alert alert-error">Error message</div>
```

### Tables

```html
<table class="table">
  <thead class="table-header">
    <tr>
      <th class="table-head">Header 1</th>
      <th class="table-head">Header 2</th>
    </tr>
  </thead>
  <tbody class="table-body">
    <tr class="table-row">
      <td class="table-cell">Cell 1</td>
      <td class="table-cell">Cell 2</td>
    </tr>
  </tbody>
</table>
```

### Badges

```html
<span class="badge badge-primary">Primary</span>
<span class="badge badge-secondary">Secondary</span>
<span class="badge badge-success">Success</span>
<span class="badge badge-danger">Danger</span>
<span class="badge badge-warning">Warning</span>
<span class="badge badge-outline">Outline</span>
```

### Dropdowns (with Alpine.js)

```html
<div x-data="{ open: false }">
  <button @click="open = !open" class="btn btn-primary">
    Open Dropdown
  </button>

  <div x-show="open"
       @click.away="open = false"
       class="dropdown-content">
    <a href="#" class="dropdown-item">Item 1</a>
    <a href="#" class="dropdown-item">Item 2</a>
    <div class="border-t border-gray-200 my-1"></div>
    <a href="#" class="dropdown-item">Item 3</a>
  </div>
</div>
```

### Tabs

```html
<div class="tabs-list">
  <button class="tabs-trigger data-[state=active]">Tab 1</button>
  <button class="tabs-trigger">Tab 2</button>
  <button class="tabs-trigger">Tab 3</button>
</div>

<div class="tabs-content">
  <!-- Tab content -->
</div>
```

## Alpine.js Integration

Alpine.js is included via CDN in the base template. It provides reactive interactivity for:

- Dropdown menus
- Auto-dismissing messages
- Modal dialogs
- Interactive forms
- Mobile navigation

### Example Usage

```html
<!-- Auto-dismissing message -->
<div x-data="{ show: true }"
     x-show="show"
     x-init="setTimeout(() => show = false, 5000)">
  This message will auto-dismiss in 5 seconds
</div>

<!-- Toggle visibility -->
<div x-data="{ open: false }">
  <button @click="open = !open">Toggle</button>
  <div x-show="open">Content</div>
</div>
```

## Template Updates

All Django admin templates have been updated with Tailwind classes:

### Base Templates
- `admin/base.html` - Main base template with header, navigation, footer
- `admin/base_site.html` - Site-specific customization

### Navigation
- `suit/menu.html` - Main navigation menu
- `suit/menu_item.html` - Individual menu items with dropdowns

### Forms
- `admin/change_form.html` - Model detail/edit view
- `admin/includes/fieldset.html` - Form fieldset component
- `admin/login.html` - Modern login page

### Lists
- `admin/change_list.html` - Model list view
- `admin/change_list_results.html` - Results table

## Customization

### Tailwind Configuration

Edit `tailwind.config.js` to customize:
- Colors and themes
- Spacing and sizing
- Typography
- Border radius
- Shadows
- Breakpoints

```javascript
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: {
          500: '#your-color',
          // ... other shades
        },
      },
    },
  },
}
```

### Custom CSS

Add custom styles in `suit/css/main.css`:

```css
@layer components {
  .my-custom-component {
    @apply bg-primary-500 text-white px-4 py-2 rounded-md;
  }
}
```

### PostCSS Configuration

Edit `postcss.config.js` to add plugins or modify processing:

```javascript
module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
    cssnano: {
      preset: 'default',
    },
  },
}
```

## File Structure

```
django-suit/
├── suit/
│   ├── css/
│   │   └── main.css           # Tailwind source (input)
│   ├── static/
│   │   └── suit/
│   │       ├── css/
│   │       │   └── main.css   # Compiled CSS (output)
│   │       └── js/
│   │           └── suit.js    # JavaScript utilities
│   └── templates/
│       ├── admin/             # Admin template overrides
│       └── suit/              # Suit-specific templates
├── tailwind.config.js         # Tailwind configuration
├── postcss.config.js          # PostCSS configuration
├── gulpfile.js                # Build tasks
└── package.json               # NPM dependencies
```

## Migration Notes

### Breaking Changes

1. **Bootstrap Classes Removed**: All Bootstrap-specific classes have been removed
2. **Grid System**: Changed from Bootstrap grid to Tailwind grid/flexbox
3. **Font Awesome**: Still supported but SVG icons recommended
4. **Bower Removed**: Use NPM for all dependencies
5. **SASS Removed**: Use Tailwind's @apply directives instead

### Compatibility

- Django 1.9+ (same as before)
- Python 3.6+ recommended
- Modern browsers (Chrome, Firefox, Safari, Edge)

### Performance

- **Smaller Bundle Size**: Tailwind's JIT mode generates only used classes
- **Faster Load Times**: Optimized CSS with cssnano
- **Better Caching**: Single CSS file vs. multiple SCSS imports

## Troubleshooting

### CSS Not Loading

```bash
# Rebuild CSS
gulp styles

# Check output
ls -la suit/static/suit/css/main.css
```

### Alpine.js Not Working

- Check browser console for errors
- Ensure `defer` attribute is on Alpine.js script tag
- Verify Alpine.js is loaded after DOM content

### Build Errors

```bash
# Clean and reinstall
rm -rf node_modules
npm install

# Check Node version (14+ recommended)
node --version
```

## Support

For issues and questions:
- GitHub: https://github.com/darklow/django-suit/issues
- Documentation: http://djangosuit.com

## License

Creative Commons Attribution-NonCommercial 3.0
Copyright &copy; 2013-2024 DjangoSuit.com
