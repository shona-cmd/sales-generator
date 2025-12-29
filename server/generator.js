export function generateReadme(data) {
  const {
    projectName,
    description,
    features,
    price,
    demoLink,
    buyLink
  } = data;

  return `
# ${projectName}

> ${description}

## 🚀 Features
${features.map(f => `- ${f}`).join("\n")}

## 🧪 Live Demo
👉 ${demoLink}

## 💰 Pricing
**${price}**

## 🛒 Get It Now
👉 [Buy Now](${buyLink})

## 📦 Installation
\`\`\`bash
git clone https://github.com/yourusername/${projectName}
\`\`\`

## ⭐ Why Choose This?
- Built for developers
- Saves time
- Easy to integrate

---

Made with ❤️ by Naashon Kuteesa
`;
}
