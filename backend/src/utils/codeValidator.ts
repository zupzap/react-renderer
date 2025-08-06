import { SandboxFile } from '../services/AIService';

/**
 * Basic syntax validation for generated code
 */
export function validateGeneratedCode(files: SandboxFile[]): { isValid: boolean; errors: string[] } {
    const errors: string[] = [];

    for (const file of files) {
        if (file.path.endsWith('.tsx') || file.path.endsWith('.ts')) {
            // Check for common syntax issues
            const content = file.content;

            // Check for unescaped quotes in strings
            const singleQuoteStrings = content.match(/'[^']*'/g) || [];
            for (const str of singleQuoteStrings) {
                if (str.includes("'") && str.split("'").length > 3) {
                    errors.push(`${file.path}: Potential unescaped quote in string: ${str.substring(0, 50)}...`);
                }
            }

            // Check for basic bracket matching
            const openBraces = (content.match(/\{/g) || []).length;
            const closeBraces = (content.match(/\}/g) || []).length;
            if (openBraces !== closeBraces) {
                errors.push(`${file.path}: Mismatched braces - ${openBraces} open, ${closeBraces} close`);
            }

            const openParens = (content.match(/\(/g) || []).length;
            const closeParens = (content.match(/\)/g) || []).length;
            if (openParens !== closeParens) {
                errors.push(`${file.path}: Mismatched parentheses - ${openParens} open, ${closeParens} close`);
            }

            // Check for missing imports
            if (content.includes('useState') && !content.includes('import') && !content.includes('React')) {
                errors.push(`${file.path}: Uses useState but missing React import`);
            }

            // Check for missing semicolons in variable declarations
            const varDeclarations = content.match(/const\s+\w+\s*=\s*[^;]+$/gm) || [];
            if (varDeclarations.length > 0) {
                errors.push(`${file.path}: Possible missing semicolons in variable declarations`);
            }
        }
    }

    return {
        isValid: errors.length === 0,
        errors
    };
}