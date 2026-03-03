import pdf from 'pdf-parse';

export const extractTextFromPDF = async (buffer) => {
  try {
    const data = await pdf(buffer);
    
    if (!data.text || data.text.trim().length === 0) {
      throw new Error('PDF appears to be empty or contains no readable text');
    }

    // Clean up the text while preserving structure for better AI comprehension
    const cleanText = data.text
      .replace(/\s+/g, ' ')  // Replace multiple spaces with single space
      .replace(/\n{3,}/g, '\n\n')  // Replace multiple newlines with double newline
      .replace(/[^\S\n]+/g, ' ')  // Normalize whitespace except newlines
      .trim();

    console.log(`📊 PDF Stats: ${data.numpages} pages, ${cleanText.length} characters extracted`);
    
    return cleanText;
  } catch (error) {
    console.error('❌ PDF extraction error:', error.message);
    throw new Error(`Failed to extract text from PDF: ${error.message}`);
  }
};
