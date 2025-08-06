import { landingPagePrompt } from './landing-page';
import { dashboardPrompt } from './dashboard';
import { formPrompt } from './form';
import { productPagePrompt } from './product-page';
import { genericPrompt } from './generic';

// Simple keyword-based classification
export function classifyPrompt(userPrompt: string): string {
  const prompt = userPrompt.toLowerCase();
  
  // Landing page keywords
  if (prompt.includes('landing') || prompt.includes('homepage') || prompt.includes('marketing') || 
      prompt.includes('hero') || prompt.includes('cta') || prompt.includes('conversion')) {
    return 'landing-page';
  }
  
  // Dashboard keywords
  if (prompt.includes('dashboard') || prompt.includes('analytics') || prompt.includes('metrics') || 
      prompt.includes('chart') || prompt.includes('data') || prompt.includes('admin panel')) {
    return 'dashboard';
  }
  
  // Form keywords
  if (prompt.includes('form') || prompt.includes('contact') || prompt.includes('signup') || 
      prompt.includes('register') || prompt.includes('submit') || prompt.includes('input')) {
    return 'form';
  }
  
  // Product page keywords
  if (prompt.includes('product') || prompt.includes('item') || prompt.includes('buy') || 
      prompt.includes('purchase') || prompt.includes('ecommerce') || prompt.includes('shop')) {
    return 'product-page';
  }
  
  // Default to generic
  return 'generic';
}

export function getPrompt(type: string, userRequest: string, isInitial: boolean): string {
  switch (type) {
    case 'landing-page':
      return landingPagePrompt(userRequest, isInitial);
    case 'dashboard':
      return dashboardPrompt(userRequest, isInitial);
    case 'form':
      return formPrompt(userRequest, isInitial);
    case 'product-page':
      return productPagePrompt(userRequest, isInitial);
    default:
      return genericPrompt(userRequest, isInitial);
  }
}