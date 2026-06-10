/**
 * Extension: RTL Smart Aligner (Zhoobeen)
 * Developer: surezarsi@gmail.com
 * Description: Content script for automatic CSS injection with Arabic & Persian font support.
 */

const injectedStyles = `
  body, p, div, span, li, td, .model-response-text,
  h1, h2, h3, h4, h5, h6 {
    font-family: 'Cairo', 'Vazirmatn', 'Vazir', 'Tajawal', 'Tahoma', sans-serif !important;
  }

  p, .message-content, .query-content,
  h1, h2, h3, h4, h5, h6,
  ul, ol, li {
    direction: rtl !important;
    text-align: right !important;
  }

  ul, ol {
    margin-right: 20px !important; 
    padding-right: 20px !important;
    padding-left: 0 !important; 
  }

  pre, code, .code-block, .mat-mdc-chip,
  pre *, code * {
    direction: ltr !important;
    text-align: left !important;
    font-family: 'Consolas', 'Courier New', monospace !important;
  }
`;

const cssElement = document.createElement('style');
cssElement.textContent = injectedStyles;
document.head.appendChild(cssElement);