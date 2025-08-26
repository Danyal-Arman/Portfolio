const categories = [
  {
    name: "Frontend",
    skills: [
    { name: "React.js", level: 71 },
      { name: "HTML/CSS", level: 87 },
      { name: "Tailwind CSS", level: 90 },
      { name: "JavaScript", level: 76 },
      { name: "Redux", level: 66 },
    ],
  },
  {
    name: "Backend",
    skills: [
      { name: "Node.js", level: 75 },
      { name: "Express.js", level: 78 },
      { name: "MongoDB", level: 87 },
      { name: "REST APIs", level: 90 },
      { name: "Socket.io", level: 67 },
    ],
  },
  {
    name: "Tools & Others",
    skills: [
      { name: "Git & GitHub", level: 70 },
      { name: "Postman", level: 95 },
      { name: "Chrome Dev Tools", level: 70 }
    ],
  }
];

const container = document.getElementById("skills-container");

// Generate skill sections dynamically
categories.forEach(category => {
  // Create category section
  const section = document.createElement("div");
  section.classList.add("flex", "flex-col", "bg-gray-500/10", "p-6" , "pb-12", "rounded-md", "hover:border", "hover:border-violet-800", "transition-all" , "duration-1000")
  section.innerHTML = `
    <h2 class="text-lg font-semibold mb-2 w-full text-center text-blue-300">${category.name}</h2>
    <div class="space-y-6">
      ${category.skills.map(skill => `
        <div >
          <div class="flex justify-between mb-2">
            <span class="text-sm font-medium">${skill.name}</span>
            <span class="text-sm text-gray-500">${skill.level}%</span>
          </div>
          <div class="h-2 bg-gray-300 rounded-full overflow-hidden">
            <div class="h-full bg-gradient-to-r from-purple-500 to-blue-400 rounded-full"
                 style="width:${skill.level}%"></div>
          </div>
        </div>
      `).join('')}
    </div>
  `;
  container.appendChild(section);
});