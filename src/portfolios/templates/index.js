import DeveloperTemplate from "./DeveloperTemplate";
import MinimalTemplate from "./MinimalTemplate";
import CreativeTemplate from "./CreativeTemplate";

export const portfolioTemplates = [
  {
    id: "developer",
    name: "Developer",
    description: "Dark, modern portfolio designed for software engineers.",
    component: DeveloperTemplate,
  },
  {
    id: "minimal",
    name: "Minimal",
    description: "Simple, elegant and content-focused portfolio.",
    component: MinimalTemplate,
  },
  {
    id: "creative",
    name: "Creative",
    description: "Bold portfolio with vibrant colors and expressive layouts.",
    component: CreativeTemplate,
  },
];

export function getPortfolioTemplate(templateId) {
  return portfolioTemplates.find((template) => template.id === templateId);
}